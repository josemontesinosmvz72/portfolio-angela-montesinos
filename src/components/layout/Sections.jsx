import Contacto from '../sections/Contacto'
import Inicio from '../sections/Inicio'
import Personal from '../sections/Personal'
import Proyectos from '../sections/Proyectos'
import SobreMi from '../sections/SobreMi'
import ColorFade from './ColorFade'

function Sections() {
  return (
    <main>
      <ColorFade from="bg-amarillo" to="bg-white">
        <Inicio />
        <SobreMi />
      </ColorFade>
      <Proyectos />
      <ColorFade from="bg-amarillo" to="bg-white">
        <Personal />
        <Contacto />
      </ColorFade>
    </main>
  )
}

export default Sections
