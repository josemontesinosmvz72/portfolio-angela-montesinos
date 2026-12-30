import { useEffect, useRef } from 'react'

// Vídeo que entra desde la derecha al ritmo del scroll y solo se reproduce mientras se ve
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
    // El tramo termina antes de que el vídeo llegue al centro, para que ya esté colocado
    <div className="acercar-con-scroll w-full [--desde:100vw]" style={{ animationRange: 'entry 0% cover 30%' }}>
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
