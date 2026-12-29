// Sección a pantalla completa de un color, con su degradado hacia la siguiente.
// Dentro de ColorFade el fondo lo pone él, y color solo lleva el del texto
function Section({ id, color, fade, children }) {
  return (
    <>
      <section id={id} className={`flex min-h-dvh items-center justify-center overflow-clip px-4 pt-16 md:px-8 ${color}`}>
        {children}
      </section>
      {fade && <div aria-hidden="true" className={`h-40 bg-linear-to-b md:h-64 ${fade}`} />}
    </>
  )
}

export default Section
