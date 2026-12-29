import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import Sections from './components/layout/Sections'
import ProjectPage from './components/pages/ProjectPage'
import useRoute from './lib/useRoute'

function App() {
  const { page, project } = useRoute()

  return (
    <>
      {/* La página de cada proyecto cuenta como «Proyectos» en el menú */}
      <Navbar onProjectPage={page === 'proyecto'} />
      {page === 'portada' && <Sections />}
      {page === 'proyecto' && <ProjectPage project={project} />}
      <Footer />
    </>
  )
}

export default App
