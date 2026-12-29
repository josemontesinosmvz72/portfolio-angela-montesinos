// Imagen de un proyecto, o un hueco marcado mientras no la tenga. Ocupa todo su contenedor
function ProjectImage({ image, alt = '', className = '' }) {
  const box = `size-full rounded-3xl ${className}`

  if (!image) {
    return (
      <div className={`flex items-center justify-center border-4 border-dashed border-current text-xl ${box}`}>
        {alt || 'Imagen'}
      </div>
    )
  }

  return <img src={`${import.meta.env.BASE_URL}${image}`} alt={alt} className={`object-cover ${box}`} />
}

export default ProjectImage
