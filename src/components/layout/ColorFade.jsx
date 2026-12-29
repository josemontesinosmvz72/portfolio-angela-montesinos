import { useLayoutEffect, useRef, useState } from 'react'

const ARRIVAL = 0.4 // una sección manda cuando su borde sube del 40 % de la pantalla
const END_MARGIN = 24 // píxeles que asoma lo que va detrás de la última sección

// Fondo común de varias secciones seguidas: al llegar a cada una, toda la pantalla
// se desvanece a la vez hacia su color, y al revés al subir.
// colors lleva un color por sección y uno más para lo que va detrás de la última.
// Las secciones van sin color de fondo, para que se vea este
function ColorFade({ colors, children }) {
  const ref = useRef(null)
  const [current, setCurrent] = useState(0)

  useLayoutEffect(() => {
    const update = () => {
      const sections = [...ref.current.children]
      const line = window.innerHeight * ARRIVAL
      const ended = ref.current.getBoundingClientRect().bottom < window.innerHeight - END_MARGIN
      const index = sections.findLastIndex((section) => section.getBoundingClientRect().top < line)
      setCurrent(ended ? sections.length : Math.max(index, 0))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div ref={ref} className={`transition-colors duration-700 ease-out ${colors[current]}`}>
      {children}
    </div>
  )
}

export default ColorFade
