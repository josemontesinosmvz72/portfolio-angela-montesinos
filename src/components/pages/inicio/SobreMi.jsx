import Section from '../../layout/Section'
import ScrollVideo from '../../ScrollVideo'

const BASE = import.meta.env.BASE_URL

function SobreMi() {
  return (
    <Section id="sobre-mi">
      <div className="mx-auto grid w-full max-w-screen-2xl items-center gap-12 py-12 lg:grid-cols-[auto_1fr]">
        <div>
          <p className="text-[clamp(1.125rem,5vw,1.875rem)] leading-snug tracking-tighter lg:text-2xl xl:text-3xl 2xl:text-4xl">
            Hola! Soy Ángela
            <br /> Te diría que estudio Publicidad y RRPP,
            <br /> pero detrás de eso hay mucho
            <br /> que se entiende mejor con un café
          </p>
          <a
            href={`${BASE}curriculum-portfolio.pdf`}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex min-h-8 min-w-32 items-center justify-center rounded-full bg-neutral-200 px-8 text-md text-black transition-[background-color,scale] duration-150 ease-salida hover:bg-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black active:scale-[0.97] lg:mt-12"
          >
            MI CV<span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </div>
        <ScrollVideo src={`${BASE}assets/about_me_video.mp4`} label="Vídeo sobre mí" />
      </div>
    </Section>
  )
}

export default SobreMi
