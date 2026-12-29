import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import Sections from './components/layout/Sections'
import ProjectPage from './components/pages/ProjectPage'
import useProjectRoute from './lib/useProjectRoute'

function App() {
  const project = useProjectRoute()

  return (
    <>
      <Navbar onProjectPage={project !== null} />
      {project ? <ProjectPage project={project} /> : <Sections />}
      <Footer />
    </>
  )
}

export default App
