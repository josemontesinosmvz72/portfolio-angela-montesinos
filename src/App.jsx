import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import Sections from './components/layout/Sections'
import ProjectPage from './components/pages/ProjectPage'
import Proyectos from './components/pages/Proyectos'
import useRoute from './lib/useRoute'

function App() {
  const { page, project } = useRoute()

  return (
    <>
      {/* La lista y cada proyecto cuentan como «Proyectos» en el menú */}
      <Navbar onProjectPage={page !== 'portada'} />
      {page === 'portada' && <Sections />}
      {page === 'proyectos' && <Proyectos />}
      {page === 'proyecto' && <ProjectPage project={project} />}
      <Footer />
    </>
  )
}

export default App
