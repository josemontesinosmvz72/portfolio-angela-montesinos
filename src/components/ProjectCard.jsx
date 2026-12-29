import ProjectImage from './ProjectImage'

function ProjectCard({ project: { slug, name, image } }) {
  return (
    <a
      href={`#/proyectos/${slug}`}
      className="group block rounded-3xl hover:text-amarillo focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amarillo"
    >
      <ProjectImage image={image} className="transition-transform group-hover:scale-105 motion-reduce:transition-none" />
      <h3 className="mt-4 text-center text-2xl font-bold wrap-break-word md:text-3xl">{name}</h3>
    </a>
  )
}

export default ProjectCard
