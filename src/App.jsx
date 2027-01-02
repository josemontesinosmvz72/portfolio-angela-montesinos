import CursorTrail from './components/CursorTrail'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import Sections from './components/layout/Sections'
import Personal from './components/pages/Personal'
import ProjectPage from './components/pages/ProjectPage'
import Proyectos from './components/pages/Proyectos'
import useRoute from './lib/useRoute'

// Apartado del menú que marca cada página aparte de la portada
const MENU_SECTION = { proyectos: 'proyectos', proyecto: 'proyectos', personal: 'personal' }

function App() {
  const { page, project } = useRoute()

  return (
    <>
      <Navbar pageSection={MENU_SECTION[page]} />
      {page === 'portada' && <Sections />}
      {page === 'personal' && <Personal />}
      {page === 'proyectos' && <Proyectos />}
      {page === 'proyecto' &&<ProjectPage project={project} />}
      <Footer fullScreen={page === 'portada'} />
      <CursorTrail />
    </>
  )
}

export default App
