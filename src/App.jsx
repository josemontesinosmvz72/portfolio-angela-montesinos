import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import Sections from './components/layout/Sections'
import Personal from './components/pages/Personal'
import ProjectPage from './components/pages/ProjectPage'
import useRoute from './lib/useRoute'

// Apartado del menú que marca cada página aparte de la portada
const MENU_SECTION = { proyecto: 'proyectos', personal: 'personal' }

function App() {
  const { page, project } = useRoute()

  return (
    <>
      <Navbar pageSection={MENU_SECTION[page]} />
      {page === 'portada' && <Sections />}
      {page === 'personal' && <Personal />}
      {page === 'proyecto' && <ProjectPage project={project} />}
      <Footer />
    </>
  )
}

export default App
