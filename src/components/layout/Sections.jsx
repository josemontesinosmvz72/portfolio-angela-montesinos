import Inicio from '../pages/inicio/Inicio'
import Proyectos from '../pages/inicio/Proyectos'
import SobreMi from '../pages/inicio/SobreMi'
import ColorFade from './ColorFade'

// El color de cada sección, en orden; el último es el del pie de página
const COLORS = [
  'bg-amarillo text-black',
  'bg-white text-black',
  'bg-[#C1C6CC] text-black',
  'bg-white text-black',
  'bg-amarillo text-black',
]

function Sections() {
  return (
    <main>
      <ColorFade colors={COLORS}>
        <Inicio />
        <SobreMi />
        <Proyectos />
      </ColorFade>
    </main>
  )
}

export default Sections
