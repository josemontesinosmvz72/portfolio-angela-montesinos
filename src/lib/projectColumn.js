// Tamaño de un proyecto según lo lejos que esté del centro: 0, 1, 2 o más puestos
const SIZES = [1, 0.66, 0.32]

function getSize(distance) {
  const step = Math.min(Math.floor(distance), SIZES.length - 1)
  const next = Math.min(step + 1, SIZES.length - 1)
  const t = distance % 1
  // Suavizado: cada proyecto se detiene un poco al llegar al centro
  const eased = t * t * (3 - 2 * t)
  return SIZES[step] + (SIZES[next] - SIZES[step]) * eased
}

// Coloca la columna para un avance de 0 (primer proyecto en el centro) a count - 1 (el último).
// De cada proyecto devuelve su tamaño y la distancia de su centro al de la pantalla:
// `y` en alturas del proyecto grande y `gaps` en número de separaciones
export function getColumn(count, progress) {
  const sizes = Array.from({ length: count }, (_, index) => getSize(Math.abs(index - progress)))

  let top = 0
  const centers = sizes.map((size) => {
    const center = top + size / 2
    top += size
    return center
  })

  const from = Math.floor(progress)
  const to = Math.min(from + 1, count - 1)
  const focus = centers[from] + (centers[to] - centers[from]) * (progress - from)

  return sizes.map((size, index) => ({ size, y: centers[index] - focus, gaps: index - progress }))
}
