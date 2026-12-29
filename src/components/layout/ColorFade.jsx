import { useEffect, useRef, useState } from 'react'

// Fondo común de dos secciones seguidas: al llegar a la segunda, toda la pantalla
// se desvanece a la vez de un color al otro, y al revés al subir.
// Las secciones de dentro van sin color de fondo, para que se vea este
function ColorFade({ from, to, children }) {
  const ref = useRef(null)
  const [arrived, setArrived] = useState(false)

  useEffect(() => {
    // Cambia cuando la segunda sección ocupa ya más de la mitad de la pantalla
    const observer = new IntersectionObserver(
      ([entry]) => setArrived(entry.isIntersecting || entry.boundingClientRect.top < 0),
      { rootMargin: '0px 0px -60% 0px' },
    )
    observer.observe(ref.current.querySelectorAll('section')[1])
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`transition-colors duration-700 ease-out ${arrived ? to : from}`}>
      {children}
    </div>
  )
}

export default ColorFade
