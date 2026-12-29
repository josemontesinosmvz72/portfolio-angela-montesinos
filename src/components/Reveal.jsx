import { useEffect, useRef, useState } from 'react'

// Avisa a sus hijos cuando se llega a ellos con el scroll (una sola vez).
// Los hijos definen su estado oculto con group-data-[visible=false]/reveal:
function Reveal({ as: Tag = 'div', className = '', children }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // También cuenta si ya se ha pasado de largo
        if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -20% 0px' },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag ref={ref} data-visible={visible} className={`group/reveal ${className}`}>
      {children}
    </Tag>
  )
}

export default Reveal
