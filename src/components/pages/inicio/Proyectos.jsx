import { projects } from '../../../data/projects'
import Section from '../../layout/Section'
import ProjectScroller from '../../ProjectScroller'

function Proyectos() {
  return (
    <Section id="proyectos">
      <div className="w-full self-start pb-[40svh]">
        <ProjectScroller projects={projects} />
      </div>
    </Section>
  )
}

export default Proyectos
