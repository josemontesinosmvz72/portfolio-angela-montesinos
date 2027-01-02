import Inicio from '../pages/inicio/Inicio'
import SobreMi from '../pages/inicio/SobreMi'
import ColorFade from './ColorFade'

// El color de cada sección, en orden; el último es el del pie de página
const COLORS = [
  'bg-amarillo text-black',
  'bg-white text-black',
]

function Sections() {
  return (
    <main>
      <ColorFade colors={COLORS}>
        <Inicio />
        <SobreMi />
      </ColorFade>
    </main>
  )
}

export default Sections
