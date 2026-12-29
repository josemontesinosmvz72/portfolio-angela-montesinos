import { projects } from '../../data/projects'
import Section from '../layout/Section'
import ProjectScroller from '../ProjectScroller'

// Página #proyectos: la lista de proyectos, aparte de la portada
function Proyectos() {
  return (
    <main>
      <Section id="proyectos" color="bg-black text-white">
        <ProjectScroller projects={projects} />
      </Section>
    </main>
  )
}

export default Proyectos
