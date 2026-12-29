import { projects } from '../../data/projects'
import Section from '../layout/Section'
import ProjectScroller from '../ProjectScroller'

function Proyectos() {
  return (
    <Section id="proyectos" color="bg-black text-white" fade="from-black to-amarillo">
      <ProjectScroller projects={projects} />
    </Section>
  )
}

export default Proyectos
