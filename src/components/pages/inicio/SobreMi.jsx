import ScrollVideo from "../../ScrollVideo";

const BASE = import.meta.env.BASE_URL;

function SobreMi() {
  return (
    <section id="sobre-mi" className="recorrido min-h-dvh">
      <div className="escena flex min-h-dvh flex-col justify-center gap-12 px-4 pt-16 pb-4 md:px-8">
        <div className="text-center has-focus-visible:relative has-focus-visible:z-10">
          <p className="text-[clamp(1.125rem,5vw,1.875rem)] leading-snug tracking-[-0.095em] lg:text-2xl xl:text-2xl 2xl:text-4xl">
            Hola! Soy Ángela
            <br /> Te diría que estudio Publicidad y RRPP,
            <br /> pero detrás de eso hay mucho
            <br /> que se entiende mejor con un café
          </p>
          <a
            href={`${BASE}curriculum-portfolio.pdf`}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex min-h-8 min-w-24 items-center justify-center rounded-full px-8 text-md text-black transition-[background-color,scale] duration-150 ease-salida hover:bg-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black active:scale-[0.97] lg:mt-12 shadow-[0_0_15px_rgb(0_0_0/0.2)] tracking-[-0.095em]"
          >
            MI CV
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </div>
        <ScrollVideo
          src={`${BASE}assets/about_me_video.mp4`}
          label="Vídeo sobre mí"
        />
      </div>
    </section>
  );
}

export default SobreMi;
