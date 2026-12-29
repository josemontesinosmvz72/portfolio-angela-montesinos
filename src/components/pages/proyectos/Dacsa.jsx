import BackLink from '../../BackLink'
import FitLines from '../../FitLines'
import SpotPlayer from '../../SpotPlayer'

const ASSETS = `${import.meta.env.BASE_URL}assets/proyectos/dacsa`

// Titulares compuestos como los carteles de la campaña: cada línea llena el ancho
const QUESTION = ['¿Cómo introducir', 'Dacsa en', 'Madrid?']
const ANSWER = ['- Pidiéndole matrimonio.']
const SUMMER = ['Madrid y Valencia', 'llevan años viviendo', 'un amor de verano.']
const PROPOSAL = ['¿Quieres casarte', 'conmigo?']
const SERIES = ['Los que se pelean', 'se desean.']
const ENDING = ['Porque después de', 'tantos veranos juntos,', 'quizá lo raro es', 'no formalizarlo…']

// Los spots, en el orden en que se reproducen
const spots = [
  { file: 'almorzar', focus: '26% 50%' },
  { file: 'aguas', focus: '50% 50%' },
  { file: 'playa', focus: '74% 50%' },
].map(({ file, focus }, index) => ({
  name: `Spot ${index + 1}`,
  src: `${ASSETS}/spot-${file}.mp4`,
  poster: `${ASSETS}/spot-${file}-portada.webp`,
  focus,
}))

const posters = [
  { file: 'cartel-verano', alt: 'Cartel de Arroz Dacsa: Lo nuestro no es solo un arroz de verano. Un campo verde bajo un cielo con nubes.' },
  { file: 'cartel-casa', alt: 'Cartel de Arroz Dacsa: Nada casa mejor que un arroz. Gaviotas volando en un cielo azul.' },
  { file: 'cartel-cocido', alt: 'Cartel de Arroz Dacsa: Un amor muy cocido. Espigas sobre una tierra seca y agrietada.' },
]

const GUTTER = 'px-4 md:px-6 2xl:px-8'
const CARTEL = 'font-cartel font-normal uppercase'
const TEXT = 'text-xl leading-snug font-medium tracking-tight text-pretty md:text-[clamp(1.375rem,1.9vw,3rem)] md:leading-[1.3]'

// Titular que llena de lado a lado el hueco en el que está
function Headline({ as: Tag = 'h2', lines, className = '' }) {
  return (
    <Tag className={`@container ${CARTEL} ${className}`}>
      <FitLines lines={lines} leading="leading-[1.12]" />
    </Tag>
  )
}

function Fade({ className }) {
  return <div aria-hidden="true" className={`h-32 bg-linear-to-b md:h-48 ${className}`} />
}

// Contenido de la página #/proyectos/dacsa. Todo va de borde a borde de la pantalla
function Dacsa() {
  return (
    <>
      <section className="flex min-h-dvh flex-col bg-amarillo pt-16 text-black">
        <div className="flex grow flex-col lg:flex-row">
          {/* El ancho también depende del alto, para que quepa entero en pantallas bajas o ultrawide */}
          <div className={`flex flex-col justify-between gap-6 py-5 lg:w-[min(54vw,calc((100dvh-12vw-14rem)*1.3))] lg:min-w-96 lg:shrink-0 lg:py-6 ${GUTTER}`}>
            <h1>
              <img src={`${ASSETS}/logo.webp`} alt="Dacsa" width="428" height="259" className="h-auto w-32 md:w-36 2xl:w-44" />
            </h1>
            <Headline lines={QUESTION} />
          </div>
          <div className="relative min-h-72 grow">
            <img
              src={`${ASSETS}/pareja-mar.webp`}
              alt="Una pareja entra en el mar al atardecer"
              width="1908"
              height="1080"
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover object-[32%_50%]"
            />
          </div>
        </div>
        <div className={`bg-black pt-3 pb-1 text-amarillo md:pt-[1.5vw] md:pb-0 ${GUTTER}`}>
          <Headline as="p" lines={ANSWER} />
        </div>
      </section>
      <Fade className="from-black to-white" />

      <section className={`flex flex-col justify-between gap-10 bg-white py-8 text-black md:gap-12 lg:min-h-dvh ${GUTTER}`}>
        <Headline lines={SUMMER} />
        <div className={`grid gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-[1.15fr_1fr_auto] ${TEXT}`}>
          <p>
            Cada verano, millones de madrileños vuelven a Valencia buscando playa, sol, arroz, sobremesas y esa forma
            mediterránea de vivir las cosas un poco más despacio. La conexión emocional ya existe mucho antes de que
            Dacsa diga nada.
          </p>
          <p>
            Por eso, si Dacsa representa la esencia valenciana, entonces no llega a Madrid para presentarse. Llega para
            formalizar una relación que es de hace años.
          </p>
          <p className={`self-end text-[clamp(4rem,20vw,7rem)] leading-[1.12] tracking-normal md:col-span-2 md:text-[11vw] lg:col-span-1 lg:text-[6.4vw] ${CARTEL}`}>
            Así nace <br className="md:max-lg:hidden" />
            La Pedida.
          </p>
        </div>
      </section>
      <Fade className="from-white to-black" />

      <section className="bg-black text-white">
        <div className={`flex flex-col justify-center gap-4 pt-16 pb-20 lg:min-h-[calc(100dvh-4rem)] lg:py-8 ${GUTTER}`}>
          <p className={TEXT}>Una campaña donde Dacsa le pregunta a Madrid:</p>
          <Headline lines={PROPOSAL} className="text-amarillo" />
        </div>
        {/* Valencia y Madrid llegan cada una por su lado y se juntan con el scroll */}
        <div className="flex h-[70dvh] overflow-clip lg:h-dvh">
          {[
            { file: 'valencia', from: '-60%', alt: 'Valencia: un hombre mira el mar desde un muelle al amanecer' },
            { file: 'madrid', from: '60%', alt: 'Madrid: coches de noche frente al Palacio de Cibeles' },
          ].map(({ file, from, alt }) => (
            <img
              key={file}
              src={`${ASSETS}/${file}.webp`}
              alt={alt}
              width="1908"
              height="1080"
              loading="lazy"
              className="h-full w-1/2 object-cover acercar-con-scroll"
              style={{ '--desde': from }}
            />
          ))}
        </div>
      </section>

      <section className="flex flex-col bg-amarillo text-black md:flex-row lg:min-h-dvh">
        <div className={`flex flex-col justify-between gap-10 py-10 md:w-1/2 md:py-12 ${GUTTER}`}>
          <p className="text-[clamp(2rem,9vw,3.5rem)] leading-[1.1] font-bold tracking-tighter text-pretty md:text-[clamp(2.25rem,4.3vw,8rem)] md:leading-[1.08]">
            Y sí, quiere bodorrio, ya que ahí el arroz también es símbolo de unión y prosperidad.
          </p>
          <p className={TEXT}>
            Igual que una boda, la campaña simboliza el paso de una relación de verano a una relación cotidiana, lo que
            refleja que Dacsa no quiere quedarse solo con los veranos madrileños en Valencia, sino que quiere formar
            parte de su día a día.
          </p>
        </div>
        <div className="relative min-h-80 grow md:w-1/2">
          <img
            src={`${ASSETS}/arroz.webp`}
            alt="Unas manos con anillo pelan una gamba sobre un plato de arroz"
            width="1908"
            height="1080"
            loading="lazy"
            className="absolute inset-0 size-full object-cover object-[30%_50%]"
          />
        </div>
      </section>
      <Fade className="from-amarillo to-white" />

      <section className="bg-white text-black">
        <div className={`grid gap-6 pb-8 md:grid-cols-[2fr_1fr] md:items-end md:gap-10 md:pb-12 ${GUTTER}`}>
          <h2>
            <span className={`block ${TEXT}`}>Miniserie de spots:</span>
            <Headline as="span" lines={SERIES} className="block" />
          </h2>
          <p className={`md:pb-4 ${TEXT}`}>
            Tres spots cortos que muestran esa relación amor-odio tan reconocible entre Madrid y Valencia. Pequeños
            diarios de verano de esos roces culturales que al final son los que enamoran.
          </p>
        </div>
        <SpotPlayer title="Los que se pelean se desean" spots={spots} />
      </section>
      <Fade className="from-white to-black" />

      <section className="bg-black text-amarillo">
        <ul className="grid md:grid-cols-3">
          {posters.map(({ file, alt }) => (
            <li key={file}>
              <img
                src={`${ASSETS}/${file}-800.webp`}
                srcSet={`${ASSETS}/${file}-800.webp 800w, ${ASSETS}/${file}-1587.webp 1587w`}
                sizes="(min-width: 768px) 33vw, 100vw"
                alt={alt}
                width="1587"
                height="2245"
                loading="lazy"
                className="h-auto w-full"
              />
            </li>
          ))}
        </ul>
        <div className={`flex flex-col justify-between gap-16 pt-20 pb-6 lg:min-h-dvh lg:gap-10 ${GUTTER}`}>
          <Headline as="p" lines={ENDING} />
          <div className="text-white">
            <BackLink />
          </div>
        </div>
      </section>
    </>
  )
}

export default Dacsa
