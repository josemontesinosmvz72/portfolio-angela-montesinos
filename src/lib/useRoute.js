import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { projects } from '../data/projects'

const TITLE = 'Portfolio Angela'
const HOME = { page: 'portada', title: TITLE }
const LIST = { page: 'proyectos', title: `Proyectos · ${TITLE}` }
const PROJECTS = new Map(
  projects.map((project) => [
    `#/proyectos/${project.slug}`,
    { page: 'proyecto', project, title: `${project.name} · ${TITLE}` },
  ]),
)

// #proyectos es la lista, #/proyectos/<slug> un proyecto y lo demás, la portada
function getRoute() {
  const { hash } = window.location
  return hash === '#proyectos' ? LIST : (PROJECTS.get(hash) ?? HOME)
}

// Devuelve la página de la dirección actual y coloca el scroll al cambiar de una a otra
function useRoute() {
  const [route, setRoute] = useState(getRoute)
  const previous = useRef(route)

  useEffect(() => {
    const onHashChange = () => setRoute(getRoute())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useLayoutEffect(() => {
    const from = previous.current
    previous.current = route
    document.title = route.title
    if (from === route) return

    // En la portada, ir a la sección pedida; en la lista, al proyecto que se estaba viendo
    let target = null
    if (route === HOME) target = window.location.hash.slice(1)
    else if (route === LIST && from.project) target = `proyecto-${from.project.slug}`

    const element = target && document.getElementById(target)
    if (element) element.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [route])

  return route
}

export default useRoute
