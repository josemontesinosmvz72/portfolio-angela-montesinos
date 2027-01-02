import { useEffect, useRef } from 'react'

// Vídeo que sube con el scroll, tapa un rato el texto de su .escena y se va. Solo se reproduce mientras se ve
function ScrollVideo({ src, label }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    // Solo reanuda lo que se paró solo, no lo que pausó la persona
    let resume = true

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.4) {
          if (resume && !reducedMotion.matches) video.play().catch(() => {})
          resume = false
        } else if (!video.paused) {
          video.pause()
          resume = true
        }
      },
      { threshold: [0, 0.4] },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    // El tramo deja un margen al principio para leer y otro al final con el texto otra vez a la vista.
    // El ancho se limita también por el alto, para que quepa en pantallas bajas
    <div
      className="tapar relative mx-auto w-full max-w-[min(72rem,calc((100dvh-6rem)*2272/1080))]"
      style={{ animationRange: 'contain 5% contain 90%' }}
    >
      <video
        ref={videoRef}
        src={src}
        aria-label={label}
        className="aspect-2272/1080 w-full"
        controls
        muted
        loop
        playsInline
        preload="metadata"
      />
    </div>
  )
}

export default ScrollVideo
