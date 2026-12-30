import ColorFade from '../layout/ColorFade'
import Section from '../layout/Section'

// Página propia de «Personal»: en blanco, y amarillo al llegar al pie
function Personal() {
  return (
    <main>
      <ColorFade colors={['bg-white text-black', 'bg-amarillo text-black']}>
        <Section id="personal">
          <div className="text-center">
            <h1 className="text-4xl font-bold md:text-6xl">Personal</h1>
            <p className="mt-4 text-xl md:text-2xl">Muy pronto</p>
          </div>
        </Section>
      </ColorFade>
    </main>
  )
}

export default Personal
