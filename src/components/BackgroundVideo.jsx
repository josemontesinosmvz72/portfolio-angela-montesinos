import { useEffect, useRef, useState } from 'react'

// Vídeo mudo en bucle que llena el elemento relative que lo contiene.
// Se puede pausar, y no arranca solo si la persona ha pedido menos movimiento
function BackgroundVideo({ src, poster, className = '' }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    videoRef.current.play().catch(() => {})
  }, [])

  const toggle = () => {
    const video = videoRef.current
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-hidden="true"
        tabIndex={-1}
        width="1920"
        height="1080"
        className={`absolute inset-0 size-full object-cover ${className}`}
        muted
        loop
        playsInline
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        aria-label={playing ? 'Pausar el vídeo de fondo' : 'Reproducir el vídeo de fondo'}
        onClick={toggle}
        className="absolute top-4 right-4 z-10 flex size-11 cursor-pointer touch-manipulation items-center justify-center rounded-full bg-black/60 text-white transition-[background-color,scale] duration-150 ease-salida hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.97] md:top-6 md:right-8"
      >
        <svg viewBox="0 0 12 12" aria-hidden="true" className="size-4 fill-current">
          <path d={playing ? 'M2 1h3v10H2zM7 1h3v10H7z' : 'M2.5 0.5l9 5.5-9 5.5z'} />
        </svg>
      </button>
    </>
  )
}

export default BackgroundVideo
