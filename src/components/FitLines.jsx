import { useLayoutEffect, useRef } from 'react'

// Titular en el que cada línea crece hasta ocupar todo el ancho.
// Necesita estar dentro de un elemento con la clase @container
function FitLines({ lines, leading = 'leading-[1.05]' }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    let active = true
    const fit = () => {
      if (!active) return
      for (const line of ref.current.children) {
        // Mide la línea a 100px y pasa el tamaño a cqw, que ya sigue solo al ancho
        line.style.fontSize = '100px'
        line.style.fontSize = `${9900 / line.getBoundingClientRect().width}cqw`
      }
    }
    fit()
    document.fonts.ready.then(fit)
    return () => {
      active = false
    }
  }, [lines])

  return (
    <span ref={ref} className="block">
      {lines.map((line) => (
        <span key={line} className={`block w-fit whitespace-nowrap ${leading}`}>
          {line}{' '}
        </span>
      ))}
    </span>
  )
}

export default FitLines
