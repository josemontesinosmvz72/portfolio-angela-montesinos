import BackLink from '../../BackLink'
import ColorFade from '../../layout/ColorFade'
import Section from '../../layout/Section'
import ProjectVideo from '../../ProjectVideo'
import Reveal from '../../Reveal'
import { DROP, RISE, ZOOM } from '../../../lib/reveal'

const ASSETS = `${import.meta.env.BASE_URL}assets/proyectos/bicentury`

const graphics = [
  {
    file: 'grafica-2',
    tilt: '-rotate-2',
    delay: '',
    alt: 'Un zapato negro pisa una tarta de cumpleaños rosa. Titular: ¿por qué celebrarte solo un día al año?',
  },
  {
    file: 'grafica-1',
    tilt: 'rotate-1',
    delay: 'md:delay-100',
    alt: 'Una mujer con un vestido de gala fucsia abre la nevera de un supermercado. Titular: el hambre de vivir no espera al momento perfecto.',
  },
  {
    file: 'grafica-3',
    tilt: '-rotate-1',
    delay: 'md:delay-200',
    alt: 'Una mujer corre de noche por el césped con un ramo de flores en llamas al hombro. Titular: hay flores que no llegan a la ocasión especial.',
  },
]

const TITLE = 'text-4xl font-bold tracking-[-0.095em] text-balance md:text-6xl'
const TEXT = 'max-w-prose space-y-6 text-xl md:text-2xl'

// El color de cada sección, en orden; el último es el del pie de página
const COLORS = [
  'bg-amarillo text-black',
  'bg-white text-black',
  'bg-amarillo text-black',
  'bg-white text-black',
  'bg-amarillo text-black',
  'bg-amarillo text-black',
]

// Contenido de la página #/proyectos/bicentury
function Bicentury() {
  return (
    <ColorFade colors={COLORS}>
      <Section id="bicentury">
        <div className="flex min-h-[calc(100dvh-4rem)] w-full max-w-screen-2xl flex-col py-12">
          <h1 className="mt-8">
            <img
              src={`${ASSETS}/logo.svg`}
              alt="Bicentury"
              width="1447"
              height="395"
              className="h-auto w-44 md:w-64"
            />
          </h1>
          <div className="flex grow items-center justify-center py-12">
            <div className="relative w-full max-w-6xl">
              <img
                src={`${ASSETS}/presente.svg`}
                alt="Presente imperfecto"
                width="443"
                height="150"
                className="h-auto w-full brightness-0 motion-safe:animate-aparecer"
              />
              <img
                src={`${ASSETS}/imperfecto.svg`}
                alt=""
                width="443"
                height="150"
                className="absolute inset-0 h-auto w-full [filter:brightness(0)_drop-shadow(0_0_2px_white)_drop-shadow(0_0_2px_white)_drop-shadow(0_0_2px_white)] motion-safe:animate-escribir"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section id="bicentury-reto">
        <div className="grid w-full max-w-screen-2xl gap-10 py-12 lg:grid-cols-2 lg:gap-16">
          <h2 className={TITLE}>
            ¿Cómo conseguir que una nueva generación conecte con Bicentury?
            <Reveal as="span" className="mt-6 block leading-[1.35]">
              <span className="bg-linear-to-r from-current to-current bg-[length:100%_4px] bg-bottom-left bg-no-repeat box-decoration-clone pb-1 transition-[background-size] delay-200 duration-1000 ease-salida motion-safe:group-data-[visible=false]/reveal:bg-[length:0%_4px]">
                Reivindicando lo imperfecto.
              </span>
            </Reveal>
          </h2>
          <div className={`${TEXT} lg:self-end`}>
            <p>
              Vivimos esperando el momento perfecto para disfrutar las cosas. El día especial, la ocasión ideal, nuestra
              mejor versión... Y mientras tanto, se nos escapa lo más importante, que es todo lo que ya está pasando.
            </p>
            <p>
              Por eso, para rejuvenecer Bicentury, decidimos alejarnos de la idea de la perfección y defender todo lo
              contrario:
            </p>
          </div>
        </div>
      </Section>

      <Section id="bicentury-concepto">
        <div className="w-full max-w-screen-2xl space-y-16 py-12 md:space-y-24">
          <Reveal>
            <div className={ZOOM}>
              <ProjectVideo
                src={`${ASSETS}/videoconcept.mp4`}
                poster={`${ASSETS}/videoconcept-portada.jpg`}
                label="Videoconcept Bicentury"
              />
            </div>
          </Reveal>
          <Reveal className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <h2 className={`${TITLE} ${RISE}`}>Vive en presente imperfecto.</h2>
            <div className={`${TEXT} ${RISE} delay-100`}>
              <p>
                Un concepto que convierte un tiempo verbal en una actitud. La actitud de quien ha dejado de esperar para
                disfrutar. De quien entiende que la vida realmente ocurre mucho antes de que todo encaje.
              </p>
              <p>Porque los momentos que más se disfrutan no son los perfectos, sino los que ya están pasando.</p>
              <p>
                Esta actitud se refleja en el manifiesto. Es una invitación a dejar de posponer y empezar a vivir las
                cosas tal y como llegan, imperfectas, cotidianas y reales.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className={ZOOM}>
              <ProjectVideo
                src={`${ASSETS}/manifiesto.mp4`}
                poster={`${ASSETS}/manifiesto-portada.jpg`}
                label="Manifiesto Bicentury"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="bicentury-graficas">
        <div className="w-full max-w-screen-2xl py-12">
          <p className={TEXT}>
            Las gráficas llevan esa actitud a la calle de forma directa y exagerada, rompiendo las reglas absurdas que
            nos imponemos para disfrutar solo cuando llegue el momento perfecto.
          </p>
          <ul className="mt-10 grid gap-6 md:mt-16 md:grid-cols-3 lg:gap-8">
            {graphics.map(({ file, alt, tilt, delay }) => (
              <Reveal as="li" key={file}>
                <div className={`${DROP} ${delay}`}>
                  <img
                    src={`${ASSETS}/${file}-800.webp`}
                    srcSet={`${ASSETS}/${file}-800.webp 800w, ${ASSETS}/${file}-1600.webp 1600w`}
                    sizes="(min-width: 1536px) 500px, (min-width: 768px) 33vw, 100vw"
                    alt={alt}
                    width="2550"
                    height="3300"
                    loading="lazy"
                    className={`h-auto w-full rounded-2xl transition-transform duration-300 ease-salida hover:scale-[1.02] hover:rotate-0 md:rounded-3xl ${tilt}`}
                  />
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="bicentury-mundo-real">
        <div className="w-full max-w-screen-2xl space-y-16 py-12 md:space-y-24">
          <div className={TEXT}>
            <p>Y llevamos esa idea al mundo real.</p>
            <p>
              Como hay objetos que compramos para una ocasión especial que casi nunca llega, Bicentury los busca,
              contacta con sus dueños, y convierte un día cualquiera en el momento perfecto para por fin usarlos.
            </p>
          </div>
          <Reveal>
            <p className={TITLE}>
              <span className={`block ${RISE}`}>Porque la vida no ocurre cuando todo encaja. </span>
              {/* Se hace esperar, como dice la frase */}
              <span className={`block ${RISE} delay-1000`}>Ocurre mientras esperamos a que lo haga.</span>
            </p>
          </Reveal>
          <BackLink />
        </div>
      </Section>
    </ColorFade>
  )
}

export default Bicentury
