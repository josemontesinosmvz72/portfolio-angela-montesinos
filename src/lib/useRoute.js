import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { projects } from '../data/projects'

const TITLE = 'Portfolio Angela'
const HOME = { page: 'portada', title: TITLE }
const PAGES = new Map([
  ['#/personal', { page: 'personal', title: `Personal · ${TITLE}` }],
  ['#/proyectos', { page: 'proyectos', title: `Proyectos · ${TITLE}` }],
  ...projects.map((project) => [
    `#/proyectos/${project.slug}`,
    { page: 'proyecto', project, title: `${project.name} · ${TITLE}` },
  ]),
])

// #/personal, #/proyectos y #/proyectos/<slug> tienen página propia; lo demás es la portada
function getRoute() {
  return PAGES.get(window.location.hash) ?? HOME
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
    // Al abrir la web con una sección en la dirección hay que ir a ella: aún no existía al cargar
    if (from === route && !(route === HOME && window.location.hash)) return

    // En la portada, ir a la sección pedida; al volver a la lista, al proyecto que se estaba viendo
    let target = null
    if (route === HOME) target = window.location.hash.slice(1)
    else if (route.page === 'proyectos' && from.project) target = `proyecto-${from.project.slug}`

    const element = target && document.getElementById(target)
    if (element) element.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [route])

  return route
}

export default useRoute
