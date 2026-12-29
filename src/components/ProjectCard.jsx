import ProjectImage from './ProjectImage'

function ProjectCard({ project: { slug, name, image }, onFocus }) {
  return (
    <a
      href={`#/proyectos/${slug}`}
      onFocus={onFocus}
      className="block size-full rounded-3xl hover:text-amarillo focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amarillo"
    >
      <ProjectImage image={image} alt={name} />
    </a>
  )
}

export default ProjectCard
