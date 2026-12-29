import BackLink from '../../BackLink'
import Section from '../../layout/Section'
import Reveal from '../../Reveal'
import RiceShower from '../../RiceShower'
import SpotPlayer from '../../SpotPlayer'
import { RISE, ZOOM } from '../../../lib/reveal'

const ASSETS = `${import.meta.env.BASE_URL}assets/proyectos/dacsa`

// Los spots, en el orden en que se reproducen
const spots = ['almorzar', 'aguas', 'playa'].map((file, index) => ({
  name: `Spot ${index + 1}`,
  src: `${ASSETS}/spot-${file}.mp4`,
  poster: `${ASSETS}/spot-${file}-portada.webp`,
}))

const posters = [
  { file: 'cartel-verano', alt: 'Cartel de Arroz Dacsa: Lo nuestro no es solo un arroz de verano. Un campo verde bajo un cielo con nubes.' },
  { file: 'cartel-casa', alt: 'Cartel de Arroz Dacsa: Nada casa mejor que un arroz. Gaviotas volando en un cielo azul.' },
  { file: 'cartel-cocido', alt: 'Cartel de Arroz Dacsa: Un amor muy cocido. Espigas sobre una tierra seca y agrietada.' },
]

const CONTENT = 'w-full max-w-[112rem] py-10 md:py-16'
const TITLE = 'font-bold tracking-tighter text-balance'
const TEXT = 'text-xl leading-snug font-medium tracking-tight md:text-2xl md:leading-snug xl:text-3xl xl:leading-snug'
// Los óvalos repiten la forma del logo y de los retratos de boda antiguos
const OVAL = 'rounded-[50%] object-cover'

// Contenido de la página #/proyectos/dacsa
function Dacsa() {
  return (
    <>
      <Section id="dacsa" color="bg-white text-black" fade="from-white to-amarillo">
        <div className="grid w-full max-w-[112rem] gap-10 py-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:py-10 lg:min-h-[calc(100dvh-4rem)]">
          <div className="flex flex-col gap-10 lg:justify-between">
            <h1>
              <img src={`${ASSETS}/logo.webp`} alt="Dacsa" width="428" height="259" className="h-auto w-36 md:w-44 xl:w-52" />
            </h1>
            <div className={`${TITLE} text-[clamp(2.75rem,13vw,5rem)] leading-[1.05] lg:text-[clamp(3rem,6.4vw,8.5rem)] lg:leading-none`}>
              <h2>¿Cómo introducir Dacsa en Madrid?</h2>
              <p className="mt-6 text-[0.62em] leading-[1.4] motion-safe:animate-aparecer motion-safe:[animation-delay:700ms]">
                <span className="bg-amarillo box-decoration-clone px-[0.25em] py-[0.05em]">- Pidiéndole matrimonio.</span>
              </p>
            </div>
          </div>
          <img
            src={`${ASSETS}/mar.webp`}
            alt="Una pareja entra en el mar al atardecer"
            width="864"
            height="1080"
            className={`mx-auto aspect-4/5 h-auto w-full max-w-md self-center lg:max-w-[calc((100dvh-9rem)*0.8)] ${OVAL}`}
          />
        </div>
      </Section>

      <Section id="dacsa-verano" color="bg-amarillo text-black" fade="from-amarillo to-black">
        <div className={`${CONTENT} space-y-12 md:space-y-20`}>
          <Reveal>
            <h2 className={`${TITLE} ${RISE} text-[clamp(2.5rem,11.5vw,4.5rem)] leading-[1.05] md:text-[clamp(4.5rem,8.6vw,10.5rem)] md:leading-none`}>
              Madrid y Valencia llevan años viviendo un amor de verano.
            </h2>
          </Reveal>
          <div className={`grid gap-8 md:grid-cols-2 md:gap-12 xl:gap-20 ${TEXT}`}>
            <p>
              Cada verano, millones de madrileños vuelven a Valencia buscando playa, sol, arroz, sobremesas y esa forma
              mediterránea de vivir las cosas un poco más despacio. La conexión emocional ya existe mucho antes de que
              Dacsa diga nada.
            </p>
            <div className="space-y-8">
              <p>
                Por eso, si Dacsa representa la esencia valenciana, entonces no llega a Madrid para presentarse. Llega
                para formalizar una relación que es de hace años.
              </p>
              <p>
                Así nace <strong className="font-extrabold">La Pedida.</strong>
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="dacsa-pedida" color="bg-black text-white" fade="from-black to-white">
        {/* Ocupa toda la sección para que el arroz caiga hasta el borde de abajo */}
        <div className="relative -mx-4 flex min-h-[calc(100dvh-4rem)] w-[calc(100%+2rem)] shrink-0 flex-col items-center justify-center gap-8 px-4 pt-10 pb-28 text-center md:-mx-8 md:w-[calc(100%+4rem)] md:gap-12 md:px-8">
          <p className={TEXT}>Una campaña donde Dacsa le pregunta a Madrid:</p>
          <Reveal>
            <h2 className={`${TITLE} ${RISE} text-[clamp(3.5rem,18vw,8rem)] leading-none text-amarillo italic md:text-[clamp(6rem,14vw,20rem)] md:leading-[0.95]`}>
              ¿Quieres casarte conmigo?
            </h2>
            <RiceShower />
          </Reveal>
        </div>
      </Section>

      <Section id="dacsa-miniserie" color="bg-white text-black" fade="from-white to-amarillo">
        <div className={`${CONTENT} space-y-16 md:space-y-28`}>
          <Reveal className={`grid gap-8 md:grid-cols-2 md:gap-12 xl:gap-20 ${TEXT}`}>
            <p className={`${RISE} ${TITLE} text-4xl leading-[1.1] md:text-[clamp(2.5rem,4vw,5rem)] md:leading-[1.1]`}>
              Y sí, quiere bodorrio, ya que ahí el arroz también es símbolo de unión y prosperidad.
            </p>
            <p className={`${RISE} delay-150 md:self-end`}>
              Igual que una boda, la campaña simboliza el paso de una relación de verano a una relación cotidiana, lo que
              refleja que Dacsa no quiere quedarse solo con los veranos madrileños en Valencia, sino que quiere formar
              parte de su día a día.
            </p>
          </Reveal>
          <div className="space-y-10 md:space-y-14">
            <div className="grid gap-8 md:grid-cols-2 md:items-end md:gap-12 xl:gap-20">
              <h2>
                <span className={`block ${TEXT}`}>Miniserie de spots:</span>
                <em className={`mt-3 block text-[clamp(2.5rem,11.5vw,4.5rem)] leading-none md:text-[clamp(3rem,5.6vw,7rem)] ${TITLE}`}>
                  Los que se pelean se desean.
                </em>
              </h2>
              <p className={TEXT}>
                Tres spots cortos que muestran esa relación amor-odio tan reconocible entre Madrid y Valencia. Pequeños
                diarios de verano de esos roces culturales que al final son los que enamoran.
              </p>
            </div>
            <SpotPlayer title="Los que se pelean se desean" spots={spots} />
          </div>
        </div>
      </Section>

      <Section id="dacsa-carteles" color="bg-amarillo text-black" fade="from-amarillo to-black">
        <div className={CONTENT}>
          <Reveal>
            {/* Los tres carteles van pegados, como un solo tríptico */}
            <ul className={`grid overflow-hidden rounded-2xl md:grid-cols-3 md:rounded-3xl ${ZOOM}`}>
              {posters.map(({ file, alt }) => (
                <li key={file}>
                  <img
                    src={`${ASSETS}/${file}-800.webp`}
                    srcSet={`${ASSETS}/${file}-800.webp 800w, ${ASSETS}/${file}-1587.webp 1587w`}
                    sizes="(min-width: 1792px) 600px, (min-width: 768px) 33vw, 100vw"
                    alt={alt}
                    width="1587"
                    height="2245"
                    loading="lazy"
                    className="h-auto w-full"
                  />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section id="dacsa-final" color="bg-black text-white">
        <div className={`${CONTENT} space-y-12 md:space-y-16`}>
          <div className="grid items-center gap-10 md:grid-cols-[1fr_1.25fr] md:gap-12 xl:gap-20">
            <Reveal>
              <img
                src={`${ASSETS}/manos.webp`}
                alt="Dos manos con anillo se rozan bajo el agua"
                width="1282"
                height="896"
                loading="lazy"
                className={`aspect-[1.43] h-auto w-full ${OVAL} ${ZOOM}`}
              />
            </Reveal>
            <Reveal>
              <p className={`${TITLE} ${RISE} text-[clamp(2.5rem,11.5vw,4.5rem)] leading-[1.05] text-amarillo md:text-[clamp(2.75rem,5.6vw,7rem)]`}>
                Porque después de tantos veranos juntos, quizá lo raro es no formalizarlo...
              </p>
            </Reveal>
          </div>
          <BackLink />
        </div>
      </Section>
    </>
  )
}

export default Dacsa
