// Enlace para volver a la lista de proyectos; toma el color del texto que lo rodea
function BackLink() {
  return (
    <a
      href="#/proyectos"
      className="inline-block py-2 text-xl font-bold underline decoration-2 underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
    >
      <span aria-hidden="true">← </span>Volver a proyectos
    </a>
  )
}

export default BackLink
