import BackgroundVideo from '../../BackgroundVideo'
import BackLink from '../../BackLink'
import SpotPlayer from '../../SpotPlayer'

const ASSETS = `${import.meta.env.BASE_URL}assets/proyectos/dacsa`

// Los spots, en el orden en que se reproducen; focus es lo que se ve de cada portada en su franja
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

// Cada ciudad entra por su lado y se juntan con el scroll
const cities = [
  { file: 'valencia', from: '-60%', alt: 'Valencia: un hombre mira el mar desde un muelle' },
  { file: 'madrid', from: '60%', alt: 'Madrid: coches de noche frente al Palacio de Cibeles' },
]

const posters = [
  { file: 'cartel-verano', alt: 'Cartel de Arroz Dacsa: Lo nuestro no es solo un arroz de verano. Un campo verde bajo un cielo con nubes.' },
  { file: 'cartel-casa', alt: 'Cartel de Arroz Dacsa: Nada casa mejor que un arroz. Gaviotas volando en un cielo azul.' },
  { file: 'cartel-cocido', alt: 'Cartel de Arroz Dacsa: Un amor muy cocido. Espigas sobre una tierra seca y agrietada.' },
]

const GUTTER = 'px-4 md:px-8'
const TITLE = 'text-[1.75rem] leading-[1.2] font-bold tracking-tight text-balance md:text-4xl md:leading-[1.15] 2xl:text-5xl 2xl:leading-[1.15]'
const TEXT = 'text-lg leading-relaxed text-pretty md:text-xl md:leading-relaxed 2xl:text-2xl 2xl:leading-relaxed'

function Fade({ className }) {
  return <div aria-hidden="true" className={`h-32 bg-linear-to-b md:h-48 ${className}`} />
}

// Contenido de la página #/proyectos/dacsa.
// Las imágenes y los vídeos llenan la pantalla de borde a borde; el texto acompaña
function Dacsa() {
  return (
    <>
      <section className="flex min-h-dvh flex-col bg-black pt-16 text-white">
        <div className="relative flex grow flex-col justify-between gap-40 overflow-clip">
          <BackgroundVideo src={`${ASSETS}/portada.mp4`} poster={`${ASSETS}/portada.webp`} />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-black via-black/70 to-transparent" />
          <h1 className={`relative pt-4 md:pt-6 ${GUTTER}`}>
            <img src={`${ASSETS}/logo.webp`} alt="Dacsa" width="428" height="259" className="h-auto w-28 md:w-36 2xl:w-44" />
          </h1>
          <div className={`relative flex flex-col gap-3 pb-8 md:flex-row md:items-end md:justify-between md:gap-10 md:pb-10 ${TITLE} ${GUTTER}`}>
            <h2>¿Cómo introducir Dacsa en Madrid?</h2>
            <p className="text-amarillo">- Pidiéndole matrimonio.</p>
          </div>
        </div>
      </section>

      <section className="bg-black text-white">
        <div className={`grid gap-8 pt-12 pb-20 md:grid-cols-2 md:gap-x-12 md:pt-20 md:pb-28 lg:grid-cols-3 xl:gap-x-20 ${GUTTER}`}>
          <h2 className={`md:col-span-2 lg:col-span-1 ${TITLE}`}>
            Madrid y Valencia llevan años viviendo un amor de verano.
          </h2>
          <p className={TEXT}>
            Cada verano, millones de madrileños vuelven a Valencia buscando playa, sol, arroz, sobremesas y esa forma
            mediterránea de vivir las cosas un poco más despacio. La conexión emocional ya existe mucho antes de que
            Dacsa diga nada.
          </p>
          <div className={`space-y-6 ${TEXT}`}>
            <p>
              Por eso, si Dacsa representa la esencia valenciana, entonces no llega a Madrid para presentarse. Llega
              para formalizar una relación que es de hace años.
            </p>
            <p>
              Así nace <strong className="font-bold">La Pedida.</strong>
            </p>
          </div>
        </div>

        <div className="relative flex h-[80dvh] overflow-clip lg:h-dvh">
          {cities.map(({ file, from, alt }) => (
            <img
              key={file}
              src={`${ASSETS}/${file}.webp`}
              alt={alt}
              width="1908"
              height="1080"
              loading="lazy"
              className="acercar-con-scroll h-full w-1/2 object-cover"
              style={{ '--desde': from }}
            />
          ))}
          <div className={`absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/45 text-center ${GUTTER}`}>
            <p className={TEXT}>Una campaña donde Dacsa le pregunta a Madrid:</p>
            <h2 className="text-4xl leading-tight font-bold tracking-tight text-balance italic md:text-6xl 2xl:text-7xl">
              ¿Quieres casarte conmigo?
            </h2>
          </div>
        </div>
      </section>

      <section className="grid bg-amarillo text-black md:grid-cols-2 lg:grid-cols-[3fr_2fr]">
        <img
          src={`${ASSETS}/arroz.webp`}
          alt="Unas manos con anillo pelan una gamba sobre un plato de arroz"
          width="1908"
          height="1080"
          loading="lazy"
          className="aspect-4/3 size-full object-cover object-[35%_50%] md:aspect-auto md:min-h-[32rem] lg:h-[85dvh]"
        />
        <div className={`flex flex-col justify-center gap-6 py-12 md:gap-8 lg:px-12 xl:px-16 ${GUTTER}`}>
          <h2 className={TITLE}>
            Y sí, quiere bodorrio, ya que ahí el arroz también es símbolo de unión y prosperidad.
          </h2>
          <p className={TEXT}>
            Igual que una boda, la campaña simboliza el paso de una relación de verano a una relación cotidiana, lo que
            refleja que Dacsa no quiere quedarse solo con los veranos madrileños en Valencia, sino que quiere formar
            parte de su día a día.
          </p>
        </div>
      </section>
      <Fade className="from-amarillo to-white" />

      <section className="bg-white text-black">
        <div className={`grid gap-5 pt-4 pb-10 md:grid-cols-2 md:items-end md:gap-12 md:pb-14 ${GUTTER}`}>
          <h2>
            <span className={`block ${TEXT}`}>Miniserie de spots:</span>
            <em className={`block ${TITLE}`}>Los que se pelean se desean.</em>
          </h2>
          <p className={TEXT}>
            Tres spots cortos que muestran esa relación amor-odio tan reconocible entre Madrid y Valencia. Pequeños
            diarios de verano de esos roces culturales que al final son los que enamoran.
          </p>
        </div>
        <SpotPlayer title="Los que se pelean se desean" spots={spots} />
      </section>
      <Fade className="from-white to-black" />

      <section className="bg-black text-white">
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
        <div className={`flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between md:py-20 ${GUTTER}`}>
          <p className={`max-w-[24em] text-amarillo ${TITLE}`}>
            Porque después de tantos veranos juntos, quizá lo raro es no formalizarlo…
          </p>
          <div className="shrink-0">
            <BackLink />
          </div>
        </div>
      </section>
    </>
  )
}

export default Dacsa
