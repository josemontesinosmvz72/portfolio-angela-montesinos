import { useEffect, useRef } from 'react'

// Milisegundos que tarda en borrarse cada copia
const DURATION = 500
// Píxeles que hay que mover el ratón para dejar otra copia
const SPACING = 18
// El tamaño de cursor.svg. Su punta está en la esquina de arriba a la izquierda
const WIDTH = 16
const HEIGHT = 26
// Lo mismo para cursor-mano.svg, con la punta del índice. Como en index.css
const HAND = { width: 24, height: 28, x: 10, y: 1 }
const CLICKABLE = 'a[href], button, summary, label, [role="button"]'

// Copias del puntero que se quedan detrás al moverlo, como a cámara lenta.
// Solo con ratón y si no se pide menos movimiento
function CursorTrail() {
  const canvas = useRef(null)

  useEffect(() => {
    const element = canvas.current
    const context = element.getContext('2d')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const cursor = new Image()
    cursor.src = '/assets/cursor.svg'
    const hand = new Image()
    hand.src = '/assets/cursor-mano.svg'
    let clones = []
    let last = null
    let frame = 0

    const resize = () => {
      const ratio = window.devicePixelRatio
      element.width = element.clientWidth * ratio
      element.height = element.clientHeight * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const draw = () => {
      const now = performance.now()
      clones = clones.filter((clone) => now - clone.time < DURATION)
      context.clearRect(0, 0, element.clientWidth, element.clientHeight)

      for (const { x, y, time, clickable } of clones) {
        // Cuanto más vieja la copia, más transparente
        context.globalAlpha = Math.max(0, 1 - (now - time) / DURATION) * 0.7
        if (clickable) context.drawImage(hand, x - HAND.x, y - HAND.y, HAND.width, HAND.height)
        else context.drawImage(cursor, x, y, WIDTH, HEIGHT)
      }

      // Sin copias que pintar se para, hasta que se vuelva a mover
      frame = clones.length ? requestAnimationFrame(draw) : 0
    }

    const move = (event) => {
      if (event.pointerType !== 'mouse' || reducedMotion.matches) return
      const clickable = Boolean(event.target.closest(CLICKABLE))
      const point = { x: event.clientX, y: event.clientY, clickable }
      if (last && Math.hypot(point.x - last.x, point.y - last.y) < SPACING) return
      // La copia se deja donde estaba el puntero, no debajo de donde está ahora
      if (last) clones.push({ ...last, time: performance.now() })
      last = point
      if (!frame) frame = requestAnimationFrame(draw)
    }

    // Al salir de la ventana se olvida la posición, para no dejar una copia suelta al volver
    const leave = () => {
      last = null
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-100 h-full w-full"
    />
  )
}

export default CursorTrail
