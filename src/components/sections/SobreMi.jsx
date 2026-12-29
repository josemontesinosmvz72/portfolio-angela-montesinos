import Section from '../layout/Section'
import RevealVideo from '../RevealVideo'

// "working" marca lo que falta por sustituir: el texto y la foto
function SobreMi() {
  return (
    <Section id="sobre-mi" color="bg-white text-black" fade="from-white to-amarillo">
      <div className="w-full max-w-screen-2xl">
        <div className="grid min-h-[calc(100dvh-4rem)] content-center items-center justify-items-center gap-8 py-8 md:grid-cols-2 md:gap-12">
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-bold md:text-6xl">Sobre mí</h2>
            <p className="mt-6 text-2xl md:text-3xl">working</p>
          </div>
          <div className="flex aspect-[4/5] w-full max-w-60 items-center justify-center rounded-3xl border-4 border-dashed border-black text-2xl md:max-w-sm md:text-3xl">
            working
          </div>
        </div>
        <div className="flex min-h-dvh items-center">
          <RevealVideo src={`${import.meta.env.BASE_URL}assets/about_me_video.mp4`} label="Vídeo sobre mí" />
        </div>
      </div>
    </Section>
  )
}

export default SobreMi
