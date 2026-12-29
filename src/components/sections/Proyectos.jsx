import { projects } from '../../data/projects'
import Section from '../layout/Section'
import ProjectCard from '../ProjectCard'

function Proyectos() {
  return (
    <Section id="proyectos" color="bg-black text-white" fade="from-black to-amarillo">
      <div className="w-full max-w-screen-2xl py-12">
        <h2 className="text-center text-4xl font-bold md:text-6xl">Proyectos</h2>
        <ul className="mx-auto mt-10 flex max-w-sm flex-col gap-10 md:max-w-xl md:gap-14 2xl:max-w-2xl">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export default Proyectos
