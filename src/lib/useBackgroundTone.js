import { useEffect } from 'react'

const ROW_CENTER = 32 // mitad de la barra (h-16), en píxeles
const FADE_TIME = 1000 // algo más de lo que dura un cambio de fondo, en milisegundos

const isDark = (color) => Number(color.match(/\d+/)[0]) < 128

// ¿Es oscuro lo que hay en ese punto de la pantalla, por debajo de header?
function isDarkAt(x, y, header) {
  for (const element of document.elementsFromPoint(x, y)) {
    if (header.contains(element)) continue
    const style = getComputedStyle(element)
    // Degradado entre secciones: cuenta el color que domina en ese punto
    if (style.backgroundImage.includes('gradient')) {
      const { top, height } = element.getBoundingClientRect()
      const end = (y - top) / height < 0.5 ? 'from' : 'to'
      const color = style.getPropertyValue(`--tw-gradient-${end}`)
      if (color.startsWith('rgb(')) return isDark(color)
    }
    // Los fondos transparentes (rgba) no cuentan: se mira lo que tienen debajo
    if (style.backgroundColor.startsWith('rgb(')) return isDark(style.backgroundColor)
  }
  return false
}

// Marca con data-oscuro cada elemento [data-tono] de un header fijo y sin fondo
// cuando pasa por encima de un color oscuro, para que su texto siga leyéndose
function useBackgroundTone(ref) {
  useEffect(() => {
    const header = ref.current
    let frame = 0
    let fadingUntil = 0
    const update = () => {
      frame = 0
      const tones = [...header.querySelectorAll('[data-tono]')].map((element) => {
        const { left, width } = element.getBoundingClientRect()
        return [element, width > 0 && isDarkAt(left + width / 2, ROW_CENTER, header)]
      })
      for (const [element, dark] of tones) element.toggleAttribute('data-oscuro', dark)
      if (performance.now() < fadingUntil) schedule()
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }

    // Mientras un fondo se desvanece, el color cambia aunque no haya scroll
    const onFade = ({ propertyName }) => {
      if (propertyName !== 'background-color') return
      fadingUntil = performance.now() + FADE_TIME
      schedule()
    }

    schedule()
    document.addEventListener('transitionrun', onFade)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    // Al cambiar de página cambia el contenido aunque no haya scroll
    const observer = new MutationObserver(schedule)
    observer.observe(header.parentElement, { childList: true, subtree: true })
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('transitionrun', onFade)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      observer.disconnect()
    }
  }, [ref])
}

export default useBackgroundTone
