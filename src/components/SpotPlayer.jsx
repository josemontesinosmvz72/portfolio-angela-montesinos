import { useEffect, useRef, useState } from 'react'

// Miniserie: un vídeo grande y una miniatura por spot. Al acabar uno, empieza el siguiente.
// spots: [{ name, src, poster }]
function SpotPlayer({ title, spots }) {
  const videoRef = useRef(null)
  const playNext = useRef(false)
  const [current, setCurrent] = useState(0)
  const { name, src, poster } = spots[current]

  // El vídeo cambia de src sin desmontarse, así no se sale de la pantalla completa
  useEffect(() => {
    if (!playNext.current) return
    playNext.current = false
    videoRef.current.play().catch(() => {})
  }, [current])

  const play = (index) => {
    if (index === current) {
      videoRef.current.play().catch(() => {})
      return
    }
    playNext.current = true
    setCurrent(index)
  }

  return (
    <div>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={`${title}: ${name}`}
        width="1920"
        height="1080"
        className="aspect-video h-auto w-full rounded-2xl bg-black md:rounded-3xl"
        controls
        playsInline
        preload="none"
        onEnded={() => current < spots.length - 1 && play(current + 1)}
      />
      <ul className="mt-6 grid grid-cols-3 gap-3 md:mt-10 md:gap-8">
        {spots.map((spot, index) => (
          <li key={spot.src}>
            <button
              type="button"
              aria-current={index === current ? 'true' : undefined}
              onClick={() => play(index)}
              className="group block w-full cursor-pointer rounded-2xl text-center text-lg font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current md:text-2xl"
            >
              <span className="block rounded-[50%] border-3 border-transparent p-1 transition-colors duration-300 group-hover:border-current group-aria-[current]:border-current md:border-4 md:p-2">
                <img
                  src={spot.poster}
                  alt=""
                  width="1920"
                  height="1080"
                  loading="lazy"
                  className="aspect-[1.65] h-auto w-full rounded-[50%] object-cover"
                />
              </span>
              <span className="mt-2 block md:mt-3">{spot.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SpotPlayer
