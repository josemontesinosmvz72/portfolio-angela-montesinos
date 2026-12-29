import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { projects } from '../data/projects'

// Cada proyecto tiene su propia dirección: #/proyectos/<slug>
function getProject() {
  return projects.find(({ slug }) => window.location.hash === `#/proyectos/${slug}`) ?? null
}

// Devuelve el proyecto de la dirección actual (null en la portada)
// y coloca el scroll al cambiar de página
function useProjectRoute() {
  const [project, setProject] = useState(getProject)
  const previous = useRef(project)

  useEffect(() => {
    const onHashChange = () => setProject(getProject())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useLayoutEffect(() => {
    const from = previous.current
    previous.current = project
    document.title = project ? `${project.name} · Portfolio Angela` : 'Portfolio Angela'

    if (project) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    } else if (from) {
      // Al volver de un proyecto, ir a la sección pedida; en proyectos, al que se estaba viendo
      const id = window.location.hash.slice(1) || 'proyectos'
      const target = id === 'proyectos' ? `proyecto-${from.slug}` : id
      document.getElementById(target)?.scrollIntoView({ behavior: 'instant' })
    }
  }, [project])

  return project
}

export default useProjectRoute
