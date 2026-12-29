import BackLink from '../BackLink'
import ColorFade from '../layout/ColorFade'
import Section from '../layout/Section'

function ProjectPage({ project }) {
  const { Content, fullPage } = project

  // Los proyectos con diseño propio montan ellos mismos sus secciones
  if (fullPage) {
    return (
      <main>
        <Content />
      </main>
    )
  }

  return (
    <main>
      <ColorFade key={project.slug} colors={['bg-amarillo text-black', 'bg-amarillo text-black']}>
        <Section id="proyecto">
          <article className="w-full max-w-screen-2xl self-start py-12">
            <BackLink />
            <h1 className="mt-8 text-4xl font-bold wrap-break-word md:text-6xl">{project.name}</h1>
            <div className="mt-6 max-w-prose space-y-6 text-xl md:text-2xl">
              <Content />
            </div>
          </article>
        </Section>
      </ColorFade>
    </main>
  )
}

export default ProjectPage
