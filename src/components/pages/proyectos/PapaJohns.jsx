import FitLines from '../../FitLines'
import ColorFade from '../../layout/ColorFade'
import Section from '../../layout/Section'
import ProjectVideo from '../../ProjectVideo'
import Reveal from '../../Reveal'
import { RISE, ZOOM } from '../../../lib/reveal'

const ASSETS = `${import.meta.env.BASE_URL}assets/proyectos/papa-jhons`

// "Cumpleaños feliz" con cada sílaba a la altura de su nota en la canción (en em)
const MELODY = [
  ['cum', 0],
  ['ple', 0],
  ['a', 0.22],
  ['ños', 0],
  ['\u00a0fe', 0.66],
  ['liz.', 0.5],
]
const CONCEPT = ['Pizza de cumple.', 'Pizza que cumple.']
const BLACKOUT = ['El Apagón.']
const ENDING = ['Después de 10 años,', 'solo hacía falta', 'apagar las luces,', 'ya que todos sabemos', 'lo que pasa después...']

// Los diez segundos del apagón: cada número tiene menos luz que el anterior
const COUNTDOWN = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]

const CONTENT = '@container w-full max-w-[112rem] py-8 md:py-12'
const TITLE = 'font-bold tracking-[-0.095em]'
const INTRO = 'text-[clamp(1.75rem,8.5vw,2.25rem)] leading-[1.15] font-bold tracking-[-0.095em] md:text-5xl md:leading-[1.15] xl:text-6xl xl:leading-[1.15]'
const TEXT = 'text-2xl leading-snug font-medium tracking-[-0.095em] md:text-3xl xl:text-4xl xl:leading-snug'

// El color de cada sección, en orden; el último es el del pie de página
const COLORS = [
  'bg-amarillo text-black',
  'bg-white text-black',
  'bg-amarillo text-black',
  'bg-white text-black',
  'bg-amarillo text-black',
  'bg-amarillo text-black',
]

// Contenido de la página #/proyectos/papa-johns
function PapaJohns() {
  return (
    <ColorFade colors={COLORS}>
      <Section id="papa-johns">
        <div className="-mx-4 flex w-[calc(100%+2rem)] shrink-0 flex-col self-stretch md:-mx-8 md:w-[calc(100%+4rem)]">
          <div className="mx-auto flex w-full max-w-screen-2xl grow flex-col justify-between gap-12 px-4 py-8 md:px-8 md:py-12">
            <h1>
              <img
                src={`${ASSETS}/logo.svg`}
                alt="Papa John's"
                width="189"
                height="50"
                className="h-auto w-48 md:w-64 xl:w-72"
              />
            </h1>
            <h2 className={INTRO}>
              ¿Cómo celebrar
              <br />
              los 10 años de
              <br />
              Papa Johns?
            </h2>
          </div>

          {/* Dos mitades iguales: al avanzar una entera, el bucle vuelve a empezar sin salto */}
          <div aria-hidden="true" className="overflow-hidden bg-white py-2 text-base font-bold text-black md:py-3 md:text-xl">
            <div className="flex w-max min-w-[200%] motion-safe:animate-desfilar hover:[animation-play-state:paused]">
              {[0, 1].map((half) => (
                <div key={half} className="flex grow basis-1/2 justify-around">
                  {COUNTDOWN.map((number) => (
                    <span key={number} className="shrink-0 px-4">
                      Papa John's
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-screen-2xl grow px-4 py-10 md:px-8 md:py-12">
            <Reveal as="p" className={`md:ml-[38%] lg:ml-[50%] ${INTRO}`}>
              Cantando
              <span className="sr-only"> cumpleaños feliz. </span>
              <span aria-hidden="true" className="block pt-[0.5em] whitespace-nowrap">
                {/* Las sílabas suben a su nota una tras otra, al ritmo de la canción */}
                {MELODY.map(([syllable, height], index) => (
                  <span
                    key={syllable}
                    className="inline-block translate-y-(--nota) transition-transform duration-500 ease-rebote motion-safe:group-data-[visible=false]/reveal:translate-y-0 motion-reduce:transition-none"
                    style={{ '--nota': `${-height}em`, transitionDelay: `${500 + index * 220}ms` }}
                  >
                    {syllable}
                  </span>
                ))}
              </span>
              Como siempre.
            </Reveal>
          </div>
        </div>
      </Section>

      <Section id="papa-johns-idea">
        <div className={`${CONTENT} space-y-12 md:space-y-16`}>
          <Reveal className={`grid gap-8 md:grid-cols-2 md:gap-12 ${TEXT}`}>
            <p className={RISE}>
              Cuando se apagan las luces de un local, aunque no sea el cumpleaños de nadie, siempre está esa persona
              ("iluminao") que empieza a cantar, y lo mejor es que no canta solo.
            </p>
            <p className={`delay-150 md:self-end ${RISE}`}>
              Papa John's cumple 10 años y por eso vamos a celebrarlo como se celebra siempre un cumpleaños:
            </p>
          </Reveal>
          <Reveal>
            <div className={ZOOM}>
              <ProjectVideo
                src={`${ASSETS}/videocase.mp4`}
                poster={`${ASSETS}/videocase-portada.jpg`}
                label="Videocase Papa John's"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="papa-johns-concepto">
        <div className={`${CONTENT} space-y-10 md:space-y-14`}>
          <Reveal>
            <h2 className={`${TITLE} ${RISE}`}>
              <FitLines lines={CONCEPT} />
            </h2>
          </Reveal>
          <p className={`gap-12 md:columns-2 ${TEXT}`}>
            Cumplir no es solo celebrar años, también es cumplir con lo prometido. Por eso aprovechamos el décimo
            aniversario para comunicar que llevan 10 años haciendo pizza, pero también 10 años cumpliendo con sus
            clientes. Así llevamos más allá el posicionamiento que siempre busca mantener Papa John's:{' '}
            <em>mejores ingredientes, mejor pizza</em>.
          </p>
        </div>
      </Section>

      <Section id="papa-johns-apagon">
        <div className={`${CONTENT} space-y-8 md:space-y-10`}>
          <h2 className={TITLE}>
            <FitLines lines={BLACKOUT} />
          </h2>
          {/* Empiezan todos encendidos y se van apagando en orden */}
          <Reveal>
            <div aria-hidden="true" className="flex justify-between text-[8cqw] leading-none font-bold tracking-[-0.095em]">
              {COUNTDOWN.map((number, index) => (
                <span
                  key={number}
                  className="opacity-(--luz) transition-opacity duration-500 ease-salida group-data-[visible=false]/reveal:opacity-100"
                  style={{ '--luz': number / 10, transitionDelay: `${300 + index * 200}ms` }}
                >
                  {number}
                </span>
              ))}
            </div>
          </Reveal>
          <p className={`gap-12 md:columns-2 ${TEXT}`}>
            Durante diez días seguidos, Papa John's provoca un apagón sorpresa en sus locales y activa una cuenta atrás
            de diez segundos. Quien se anima a cantar cumpleaños feliz, gana pizza gratis para toda la mesa.
          </p>
        </div>
      </Section>

      <Section id="papa-johns-final">
        <div className={CONTENT}>
          <Reveal>
            <p className={`${TITLE} ${RISE}`}>
              <FitLines lines={ENDING} />
            </p>
          </Reveal>
        </div>
      </Section>
    </ColorFade>
  )
}

export default PapaJohns
