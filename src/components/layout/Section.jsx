// Sección a pantalla completa. No lleva color: se lo pone el ColorFade que la envuelve
function Section({ id, children }) {
  return (
    <section id={id} className="flex min-h-dvh items-center justify-center overflow-clip px-4 pt-16 md:px-8">
      {children}
    </section>
  )
}

export default Section
