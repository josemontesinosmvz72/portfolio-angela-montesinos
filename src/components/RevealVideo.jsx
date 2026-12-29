import { useEffect, useRef, useState } from 'react'

// Vídeo que aparece animado al llegar a él y solo se reproduce mientras se ve
function RevealVideo({ src, label }) {
  const videoRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    // Solo reanuda lo que se paró solo, no lo que pausó la persona
    let resume = true

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.4) {
          setVisible(true)
          if (resume && !reducedMotion.matches) video.play().catch(() => {})
          resume = false
        } else if (!video.paused) {
          video.pause()
          resume = true
        }
      },
      { threshold: [0, 0.4] },
    )
    observer.observe(video.parentElement)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="w-full overflow-x-clip">
      <div
        className={`transition duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          visible ? 'opacity-100' : 'opacity-0 motion-safe:translate-x-1/2 motion-safe:scale-90'
        }`}
      >
        <video
          ref={videoRef}
          src={src}
          aria-label={label}
          className="aspect-2272/1080 w-full rounded-2xl bg-black md:rounded-3xl"
          controls
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>
    </div>
  )
}

export default RevealVideo
