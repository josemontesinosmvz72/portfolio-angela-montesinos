// Números "al azar" pero siempre iguales, para que el arroz no salte al volver a pintar
function createRandom(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}

const random = createRandom(2024)
const GRAINS = Array.from({ length: 180 }, (_, id) => ({
  id,
  left: `${random() * 100}%`,
  // Casi todos caen al suelo y unos pocos quedan encima
  bottom: `${0.4 + random() ** 3 * 4.5}rem`,
  rotate: `${Math.round(random() * 180)}deg`,
  transitionDelay: `${Math.round(random() * 1600)}ms`,
  transitionDuration: `${Math.round(900 + random() * 900)}ms`,
}))

// Arroz de boda: cae y se queda en el suelo del elemento relative más cercano.
// Necesita estar dentro de un <Reveal>, que es quien lo suelta
function RiceShower() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {GRAINS.map(({ id, ...style }) => (
        <span
          key={id}
          className="absolute h-1 w-3 rounded-[50%] bg-white transition-[translate,rotate] ease-in motion-safe:group-data-[visible=false]/reveal:-translate-y-[120dvh] motion-safe:group-data-[visible=false]/reveal:rotate-0! motion-reduce:transition-none md:h-1.5 md:w-4 2xl:h-2 2xl:w-5.5"
          style={style}
        />
      ))}
    </div>
  )
}

export default RiceShower
