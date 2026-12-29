const CV_URL = '/curriculum-portfolio.pdf'

function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto flex max-w-screen-2xl justify-center px-4 py-12 md:justify-end md:px-8 md:py-16">
        <a
          href={CV_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-block py-2 text-2xl font-bold text-amarillo underline decoration-2 underline-offset-8 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amarillo md:text-4xl"
        >
          Ver CV<span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
      </div>
    </footer>
  )
}

export default Footer
