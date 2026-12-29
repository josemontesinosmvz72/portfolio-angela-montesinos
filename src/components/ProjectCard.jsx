import ProjectImage from './ProjectImage'

function ProjectCard({ project: { slug, name, image }, onFocus }) {
  return (
    <a
      href={`#/proyectos/${slug}`}
      onFocus={onFocus}
      className="block size-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
    >
      
      <ProjectImage image={image} alt={name} className="shadow-xl shadow-black/30 md:shadow-2xl md:shadow-black/30" />
      
    </a>
  )
}

export default ProjectCard
