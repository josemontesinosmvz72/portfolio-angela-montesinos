import LiquidText from '../LiquidText'
import Section from '../layout/Section'

// La composición se mide en em: al cambiar el tamaño de letra base escala entera
const FONT_SIZE = 'text-[length:min((100vw-2rem)/10,(100dvh-4rem)/10,10rem)]'

const words = [
  { text: 'Simple', position: 'left-[1.75em] top-0' },
  { text: 'things', position: 'left-[4.32em] top-[0.75em]' },
  { text: 'usually', position: 'left-0 top-[2em]' },
  { text: 'aren’t', position: 'left-[1.09em] top-[2.89em]' },
  { text: 'that', position: 'left-[6.32em] top-[3.72em]' },
  { text: 'simple', position: 'left-[6.54em] top-[4.55em]' },
]

function Inicio() {
  return (
    <Section id="inicio" color="bg-amarillo text-black" fade="from-amarillo to-white">
      <div className={`relative h-[7.1em] w-[9.35em] shrink-0 ${FONT_SIZE}`}>
        <div className="absolute top-[1.73em] left-[2.93em] h-[4.25em] w-[3.74em] overflow-hidden bg-white">
          <img
            src="/assets/PORTADA.png"
            alt="Retrato de Ángela"
            width="3024"
            height="4032"
            className="absolute top-[-30.4%] left-[-19%] w-[155%] max-w-none"
          />
        </div>

        <h1 lang="en" className="font-bold tracking-[-0.045em]">
          <LiquidText className="h-[7.1em] w-[9.35em] leading-none">
            {words.map(({ text, position }) => (
              <span key={text + position} className={`absolute whitespace-nowrap ${position}`}>
                {text}{' '}
              </span>
            ))}
            <span className="absolute top-[6.1em] left-[4.79em] -translate-x-1/2 font-normal whitespace-nowrap">
              <span className="block text-center text-[max(0.354em,0.875rem)] leading-[1.1] tracking-tight">
                Grab a coffee
                <br />
                and see for yourself
              </span>
            </span>
          </LiquidText>
        </h1>

        <a
          href="#proyectos"
          className="group absolute top-[2.64em] left-[6.36em] flex -translate-y-1/2 items-center gap-[0.4em] rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          <span className="flex size-[0.66em] shrink-0 items-center justify-center rounded-full bg-black text-white transition-transform group-hover:scale-110 motion-reduce:transition-none">
            <svg viewBox="0 0 24 24" className="size-2/5" fill="none" stroke="currentColor" strokeWidth="3.5" aria-hidden="true">
              <path d="M6 18L18 6M8 6h10v10" />
            </svg>
          </span>
          <span className="mt-[-0.2em] text-[max(0.27em,0.875rem)] tracking-tight whitespace-nowrap underline underline-offset-2">
            Ver proyectos
          </span>
        </a>
      </div>
    </Section>
  )
}

export default Inicio
