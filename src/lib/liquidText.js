// Deforma un texto como si fuera goma al pasar el ratón.
// El texto real sigue en el DOM; mientras dura el movimiento se oculta y se
// dibuja en un canvas WebGL sobre una malla de puntos que el ratón arrastra.

// Ajustes del efecto
const RADIUS = 1.1 // alcance del ratón, en múltiplos del tamaño de letra
const STRENGTH = 0.9 // cuánto sigue el texto al ratón
const MAX_STRETCH = 1.1 // desplazamiento máximo, en múltiplos del alcance
const FOLLOW_TIME = 0.12 // segundos que tarda en alcanzar al ratón
const RETURN_TIME = 0.4 // segundos: más alto, vuelve más despacio

const VERTEX_SHADER = `#version 300 es
in vec2 position;
in vec2 uv;
uniform vec2 size;
out vec2 vUv;
void main() {
  vec2 clip = position / size * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  vUv = uv;
}`

const FRAGMENT_SHADER = `#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D image;
out vec4 color;
void main() {
  color = texture(image, vUv);
}`

function createProgram(gl) {
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, FRAGMENT_SHADER],
  ]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

// Posición y estilo de cada palabra, tal como la ha colocado el navegador
function getWords(textElement) {
  const walker = document.createTreeWalker(textElement, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  const words = []
  while (walker.nextNode()) {
    const node = walker.currentNode
    const style = getComputedStyle(node.parentElement)
    for (const { index, 0: text } of node.data.matchAll(/\S+/g)) {
      range.setStart(node, index)
      range.setEnd(node, index + text.length)
      const { left, top } = range.getBoundingClientRect()
      words.push({ text, left, top, style })
    }
  }
  return words
}

function drawText(textElement, box, pad, width, height, ratio) {
  const image = document.createElement('canvas')
  image.width = Math.round(width * ratio)
  image.height = Math.round(height * ratio)
  const context = image.getContext('2d')
  context.scale(ratio, ratio)
  for (const { text, left, top, style } of getWords(textElement)) {
    context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
    context.letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing
    context.fillStyle = style.color
    const ascent = context.measureText('x').fontBoundingBoxAscent
    context.fillText(text, left - box.left + pad, top - box.top + pad + ascent)
  }
  return image
}

// textElement puede tener texto de varios tamaños; debe compartir contenedor con canvas
export function createLiquidText(textElement, canvas) {
  const gl = canvas.getContext('webgl2', { antialias: true })
  const program = gl && !gl.isContextLost() && createProgram(gl)
  if (!program) return () => {} // sin WebGL queda el texto normal

  const positionBuffer = gl.createBuffer()
  const uvBuffer = gl.createBuffer()
  const indexBuffer = gl.createBuffer()
  const texture = gl.createTexture()

  let mesh = null
  let pointer = null
  let frame = 0
  let lastTime = 0

  function build() {
    const box = textElement.getBoundingClientRect()
    const fontSize = parseFloat(getComputedStyle(textElement).fontSize)
    const radius = fontSize * RADIUS
    const pad = Math.ceil(radius * MAX_STRETCH)
    const width = Math.ceil(box.width) + pad * 2
    const height = Math.ceil(box.height) + pad * 2
    const ratio = Math.min(
      window.devicePixelRatio,
      2,
      gl.getParameter(gl.MAX_TEXTURE_SIZE) / Math.max(width, height),
    )

    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    Object.assign(canvas.style, {
      width: `${width}px`,
      height: `${height}px`,
      left: `${textElement.offsetLeft - pad}px`,
      top: `${textElement.offsetTop - pad}px`,
    })

    const cell = Math.max(6, fontSize / 6)
    const columns = Math.ceil(width / cell)
    const rows = Math.ceil(height / cell)
    const count = (columns + 1) * (rows + 1)
    const rest = new Float32Array(count * 2)
    const uvs = new Float32Array(count * 2)
    for (let i = 0; i < count; i++) {
      const u = (i % (columns + 1)) / columns
      const v = Math.floor(i / (columns + 1)) / rows
      uvs.set([u, v], i * 2)
      rest.set([u * width, v * height], i * 2)
    }
    const indices = new Uint32Array(columns * rows * 6)
    let offset = 0
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const a = row * (columns + 1) + column
        const b = a + columns + 1
        indices.set([a, b, a + 1, a + 1, b, b + 1], offset)
        offset += 6
      }
    }

    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.useProgram(program)
    gl.uniform2f(gl.getUniformLocation(program, 'size'), width, height)

    for (const [name, buffer, data, usage] of [
      ['position', positionBuffer, rest, gl.DYNAMIC_DRAW],
      ['uv', uvBuffer, uvs, gl.STATIC_DRAW],
    ]) {
      const location = gl.getAttribLocation(program, name)
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.bufferData(gl.ARRAY_BUFFER, data, usage)
      gl.enableVertexAttribArray(location)
      gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0)
    }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW)

    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
    gl.texImage2D(
      gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE,
      drawText(textElement, box, pad, width, height, ratio),
    )
    gl.generateMipmap(gl.TEXTURE_2D)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)

    mesh = {
      radius,
      pad,
      rest,
      positions: rest.slice(),
      offsets: new Float32Array(count * 2),
      velocities: new Float32Array(count * 2),
      indexCount: indices.length,
    }
  }

  function stop() {
    cancelAnimationFrame(frame)
    frame = 0
    canvas.style.visibility = 'hidden'
    textElement.style.opacity = ''
  }

  function reset() {
    stop()
    mesh = null // se reconstruye en el siguiente movimiento
  }

  function tick(time) {
    const dt = Math.min((time - lastTime) / 1000, 1 / 30)
    lastTime = time
    const { rest, positions, offsets, velocities, radius, indexCount } = mesh
    const slowdown = Math.exp(-dt / FOLLOW_TIME)
    const recovery = Math.exp(-dt / RETURN_TIME)
    const limit = radius * MAX_STRETCH
    let movement = 0

    for (let i = 0; i < offsets.length; i += 2) {
      const x = (offsets[i] = (offsets[i] + velocities[i] * dt) * recovery)
      const y = (offsets[i + 1] = (offsets[i + 1] + velocities[i + 1] * dt) * recovery)
      velocities[i] *= slowdown
      velocities[i + 1] *= slowdown
      // Límite suave: cuanto más se estira, más resistencia opone
      const softness = 1 / Math.sqrt(1 + (x * x + y * y) / (limit * limit))
      positions[i] = rest[i] + x * softness
      positions[i + 1] = rest[i + 1] + y * softness
      movement = Math.max(
        movement,
        Math.abs(x),
        Math.abs(y),
        Math.abs(velocities[i]) * FOLLOW_TIME,
        Math.abs(velocities[i + 1]) * FOLLOW_TIME,
      )
    }

    if (movement < 0.1) {
      offsets.fill(0)
      velocities.fill(0)
      stop()
      return
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer)
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, positions)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawElements(gl.TRIANGLES, indexCount, gl.UNSIGNED_INT, 0)
    canvas.style.visibility = 'visible'
    textElement.style.opacity = '0'
    frame = requestAnimationFrame(tick)
  }

  function push(x, y, dx, dy) {
    const { rest, velocities, radius } = mesh
    const spread = 2 * radius * radius
    const impulse = STRENGTH / FOLLOW_TIME
    for (let i = 0; i < rest.length; i += 2) {
      const distanceX = rest[i] - x
      const distanceY = rest[i + 1] - y
      const weight = Math.exp(-(distanceX * distanceX + distanceY * distanceY) / spread) * impulse
      velocities[i] += dx * weight
      velocities[i + 1] += dy * weight
    }
  }

  function onPointerMove(event) {
    if (event.pointerType === 'touch') return
    const previous = pointer
    pointer = { x: event.clientX, y: event.clientY }
    if (!previous || gl.isContextLost()) return

    const dx = pointer.x - previous.x
    const dy = pointer.y - previous.y
    const box = textElement.getBoundingClientRect()
    // Solo reacciona si el recorrido del ratón toca el texto
    if (
      Math.max(pointer.x, previous.x) < box.left ||
      Math.min(pointer.x, previous.x) > box.right ||
      Math.max(pointer.y, previous.y) < box.top ||
      Math.min(pointer.y, previous.y) > box.bottom
    ) return

    if (!mesh) build()
    // Reparte los movimientos rápidos a lo largo de su recorrido
    const steps = Math.min(12, Math.ceil(Math.hypot(dx, dy) / (mesh.radius / 2)))
    for (let step = 1; step <= steps; step++) {
      push(
        previous.x + (dx * step) / steps - box.left + mesh.pad,
        previous.y + (dy * step) / steps - box.top + mesh.pad,
        dx / steps,
        dy / steps,
      )
    }
    if (!frame) {
      lastTime = performance.now()
      frame = requestAnimationFrame(tick)
    }
  }

  function onPointerLeave() {
    pointer = null
  }

  const resizeObserver = new ResizeObserver(reset)
  resizeObserver.observe(textElement)
  document.fonts.addEventListener('loadingdone', reset)
  window.addEventListener('resize', reset)
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', onPointerLeave)
  canvas.addEventListener('webglcontextlost', stop)

  return () => {
    reset()
    resizeObserver.disconnect()
    document.fonts.removeEventListener('loadingdone', reset)
    window.removeEventListener('resize', reset)
    window.removeEventListener('pointermove', onPointerMove)
    document.documentElement.removeEventListener('pointerleave', onPointerLeave)
    canvas.removeEventListener('webglcontextlost', stop)
    for (const buffer of [positionBuffer, uvBuffer, indexBuffer]) gl.deleteBuffer(buffer)
    gl.deleteTexture(texture)
    gl.deleteProgram(program)
  }
}
