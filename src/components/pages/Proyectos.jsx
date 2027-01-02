import { projects } from '../../data/projects'
import Section from '../layout/Section'
import ProjectScroller from '../ProjectScroller'

function Proyectos() {
  return (
    <main>
        <Section id="proyectos">
          <div className="w-full self-start pb-[40svh]">
            <h1 className="sr-only">Proyectos</h1>
            <ProjectScroller projects={projects} />
          </div>
        </Section>
    </main>
  )
}

export default Proyectos
