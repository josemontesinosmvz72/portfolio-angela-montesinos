import Contacto from '../sections/Contacto'
import Inicio from '../sections/Inicio'
import Personal from '../sections/Personal'
import SobreMi from '../sections/SobreMi'
import ColorFade from './ColorFade'

// El color de cada sección, en orden; el último es el del pie de página
const COLORS = [
  'bg-amarillo text-black',
  'bg-white text-black',
  'bg-amarillo text-black',
  'bg-white text-black',
  'bg-black text-white',
]

function Sections() {
  return (
    <main>
      <ColorFade colors={COLORS}>
        <Inicio />
        <SobreMi />
        <Personal />
        <Contacto />
      </ColorFade>
    </main>
  )
}

export default Sections
