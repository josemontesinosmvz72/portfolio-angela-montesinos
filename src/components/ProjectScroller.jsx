import { useLayoutEffect, useRef, useState } from 'react'
import { getColumn } from '../lib/projectColumn'
import ProjectCard from './ProjectCard'

// Medida del proyecto del centro; los demás son este mismo reducido
const CARD = 'aspect-[1.9] w-[min(100cqw-5rem,86cqh)] sm:w-[min(42cqw,86cqh)] lg:w-[min(48cqw,86cqh)]'
// --y, --gaps y --size los pone el scroll en cada elemento
const PLACE =
  'absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-[calc(-50%+var(--y)*100%+var(--gaps)*0.75rem)]'

const goTo = (slug) => document.getElementById(`proyecto-${slug}`)?.scrollIntoView()

// Columna de proyectos fija en la pantalla: al hacer scroll pasan de uno en uno
// por el centro, donde se ven en grande
function ProjectScroller({ projects }) {
  const [active, setActive] = useState(0)
  const track = useRef(null)
  const stage = useRef(null)
  const title = useRef(null)
  const list = useRef(null)

  useLayoutEffect(() => {
    const last = projects.length - 1
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const place = (element, { size, y, gaps }) => {
      element.style.setProperty('--size', size)
      element.style.setProperty('--y', y)
      element.style.setProperty('--gaps', gaps)
    }

    const update = () => {
      const trackBox = track.current.getBoundingClientRect()
      const stageBox = stage.current.getBoundingClientRect()
      const ratio = (stageBox.top - trackBox.top) / (trackBox.height - stageBox.height)
      const scrolled = Math.min(Math.max(ratio, 0), 1) * last
      const nearest = Math.round(scrolled)
      // Con menos movimiento, los proyectos cambian de puesto sin animarse
      const column = getColumn(projects.length, reducedMotion.matches ? nearest : scrolled)

      column.forEach((position, index) => place(list.current.children[index], position))
      // El título va encima del primer proyecto y se marcha con él
      const [first] = column
      place(title.current, { size: 1, y: first.y - first.size / 2 - 0.5, gaps: first.gaps - 2 })
      setActive(nearest)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    reducedMotion.addEventListener('change', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      reducedMotion.removeEventListener('change', update)
    }
  }, [projects])

  return (
    <div
      ref={track}
      style={{ '--steps': projects.length - 1 }}
      className="relative h-[calc(100svh-4rem+var(--steps)*70svh)] w-full max-w-[120rem] self-start"
    >
      {/* Punto de la página en el que cada proyecto queda en el centro */}
      {projects.map(({ slug }, index) => (
        <div
          key={slug}
          id={`proyecto-${slug}`}
          aria-hidden="true"
          style={{ '--index': index }}
          className="absolute top-[calc(var(--index)*70svh)] scroll-mt-16"
        />
      ))}

      <div ref={stage} className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col">
        <div className="@container-size relative -mx-4 min-h-0 flex-1 overflow-clip md:-mx-8">
          <h2 ref={title} className={`flex items-end justify-center text-4xl font-bold md:text-6xl ${CARD} ${PLACE}`}>
            Proyectos
          </h2>
          <ol ref={list}>
            {projects.map((project, index) => (
              <li key={project.slug} className={`scale-(--size) ${CARD} ${PLACE}`}>
                <ProjectCard
                  project={project}
                  onFocus={(event) => {
                    // Al llegar con el teclado, llevar el proyecto al centro
                    if (event.target.matches(':focus-visible')) goTo(project.slug)
                  }}
                />
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 scale-[calc(1/var(--size))] px-2.5 text-xs leading-none tabular-nums ${
                    index % 2 === 0 ? 'right-full origin-bottom-right' : 'left-full origin-bottom-left'
                  }`}
                >
                  ({index + 1})
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Nombres: debajo en el móvil y a la izquierda en pantallas mayores */}
        <ul className="relative shrink-0 py-3 [--grow:1.4] sm:absolute sm:top-1/2 sm:left-0 sm:-translate-y-1/2 sm:py-0 sm:[--grow:1.2] md:[--grow:1.05] lg:[--grow:1.3] xl:[--grow:1.75]">
          {projects.map(({ slug, name }, index) => (
            <li key={slug}>
              <button
                type="button"
                aria-current={active === index ? 'true' : undefined}
                onClick={() => goTo(slug)}
                className="block h-6 origin-left cursor-pointer text-sm font-medium tracking-tight whitespace-nowrap text-neutral-400 transition duration-300 ease-salida hover:text-white focus-visible:outline-2 focus-visible:outline-amarillo aria-[current]:scale-(--grow) aria-[current]:font-extrabold aria-[current]:text-amarillo motion-reduce:transition-none sm:text-xs md:text-sm 2xl:text-base"
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default ProjectScroller
