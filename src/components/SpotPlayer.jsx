import { useEffect, useRef, useState } from 'react'

// Miniserie a todo el ancho: los spots se reparten la pantalla y, al elegir uno,
// su vídeo se abre desde su franja hasta ocuparla entera. Al acabar, sigue el siguiente.
// spots: [{ name, src, poster, focus }]; focus es la parte de la portada que se ve en la franja
function SpotPlayer({ title, spots }) {
  const videoRef = useRef(null)
  const [current, setCurrent] = useState(null)
  // Franja desde la que se abre el vídeo la primera vez
  const [origin, setOrigin] = useState(0)

  // Al cambiar de src no se desmonta el vídeo, así no se sale de la pantalla completa
  useEffect(() => {
    if (current !== null) videoRef.current.play().catch(() => {})
  }, [current])

  const play = (index) => {
    if (index === current) {
      videoRef.current.play().catch(() => {})
      return
    }
    if (current === null) setOrigin(index)
    setCurrent(index)
  }

  const slice = 100 / spots.length

  return (
    <div className="@container relative w-full">
      <ul className="flex">
        {spots.map(({ name, src, poster, focus }, index) => (
          <li key={src} className="min-w-0 flex-1">
            <button
              type="button"
              aria-pressed={index === current}
              onClick={() => play(index)}
              className="group block w-full cursor-pointer touch-manipulation focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-black"
            >
              <span className="block h-[56.25cqw] overflow-hidden bg-black">
                <img
                  src={poster}
                  alt=""
                  width="1920"
                  height="1080"
                  loading="lazy"
                  style={{ objectPosition: focus }}
                  className="size-full object-cover transition-transform duration-300 ease-salida motion-safe:group-hover:scale-[1.03]"
                />
              </span>
              <span className="flex items-center justify-center gap-[0.4em] bg-white py-3 font-cartel text-2xl text-black uppercase transition-colors duration-150 group-hover:bg-amarillo group-aria-pressed:bg-black group-aria-pressed:text-amarillo md:py-5 md:text-[clamp(2rem,3.4vw,5rem)] md:leading-none">
                <svg viewBox="0 0 10 12" aria-hidden="true" className="h-[0.6em] w-auto fill-current">
                  <path d="M0 0l10 6-10 6z" />
                </svg>
                <span>
                  <span className="sr-only">Ver </span>
                  {name}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current !== null && (
        <video
          ref={videoRef}
          src={spots[current].src}
          poster={spots[current].poster}
          aria-label={`${title}: ${spots[current].name}`}
          width="1920"
          height="1080"
          className="absolute inset-x-0 top-0 h-[56.25cqw] w-full bg-black [clip-path:inset(0)] motion-safe:transition-[clip-path] motion-safe:duration-500 motion-safe:ease-salida motion-safe:starting:[clip-path:var(--franja)]"
          style={{ '--franja': `inset(0 ${100 - slice * (origin + 1)}% 0 ${slice * origin}%)` }}
          controls
          playsInline
          preload="none"
          onEnded={() => current < spots.length - 1 && play(current + 1)}
        />
      )}
    </div>
  )
}

export default SpotPlayer
