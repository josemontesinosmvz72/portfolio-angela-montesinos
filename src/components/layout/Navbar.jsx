import { useEffect, useState } from 'react'
import LiquidText from '../LiquidText'

const sections = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'personal', label: 'Personal' },
  { id: 'contacto', label: 'Contacto' },
]

function useActiveSection(onProjectPage) {
  const [active, setActive] = useState(sections[0].id)

  useEffect(() => {
    // En la página de un proyecto no hay secciones que observar
    if (onProjectPage) return
    // Activa la sección que cruza el centro de la pantalla
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const { id } of sections) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [onProjectPage])

  return onProjectPage ? 'proyectos' : active
}

function Navbar({ onProjectPage }) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(onProjectPage)
  const activeLabel = sections.find(({ id }) => id === active).label

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-black text-white">
      <nav aria-label="Principal" className="px-4 md:pr-2 md:pl-8">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Nombre en escalón, como el titular de la portada; se estira con el ratón */}
          <a
            href="#inicio"
            className="shrink-0 rounded-sm text-[1.375rem] leading-none font-extrabold tracking-[-0.045em] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amarillo lg:text-2xl lg:leading-none"
            onClick={() => setOpen(false)}
          >
            <LiquidText>
              <span className="block text-amarillo">Ángela{' '}</span>
              <span className="block pl-[1.1em]">Montesinos</span>
            </LiquidText>
          </a>

          <span aria-hidden="true" className="ml-auto text-base font-medium tracking-tight text-amarillo md:hidden">
            {activeLabel}
          </span>

          <button
            type="button"
            className="-mr-2 flex size-11 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-amarillo md:hidden"
            aria-expanded={open}
            aria-controls="menu-principal"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" className="size-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>

          <ul className="hidden gap-2 md:flex lg:gap-6">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className="relative block rounded-full px-4 py-2 font-medium tracking-tight transition-colors hover:text-amarillo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amarillo aria-[current]:text-amarillo after:absolute after:inset-x-4 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-600 after:ease-out hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none lg:px-5 lg:after:inset-x-5"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <ul
          id="menu-principal"
          className={`max-h-[calc(100dvh-4rem)] overflow-y-auto pb-4 md:hidden ${open ? 'block' : 'hidden'}`}
        >
          {sections.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                className="block rounded-2xl px-4 py-3 text-2xl font-medium tracking-tight focus-visible:outline-2 focus-visible:outline-amarillo aria-[current]:text-amarillo"
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
