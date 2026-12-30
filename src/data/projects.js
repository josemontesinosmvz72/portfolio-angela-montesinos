import Bicentury from '../components/pages/proyectos/Bicentury'
import PapaJohns from '../components/pages/proyectos/PapaJohns'
import Dacsa from '../components/pages/proyectos/Dacsa'
import LaFedeExterior from '../components/pages/proyectos/LaFedeExterior'
import Brambas from '../components/pages/proyectos/Brambas'
import MovistarXHumansdid from '../components/pages/proyectos/MovistarXHumansdid'

// Datos de los proyectos: cambia aquí los nombres e imágenes.
// - slug: parte final de la dirección de la página (sin espacios ni acentos)
// - Content: lo que se ve en su página; se escribe en src/components/pages/proyectos/
// - fullPage: true si el proyecto tiene un diseño propio a pantalla completa
// - image: null mientras no haya imagen. Para ponerla, guárdala en
//   public/assets/proyectos/ y escribe, por ejemplo, 'assets/proyectos/uno.jpg'
export const projects = [
  {
    slug: 'bicentury',
    name: 'Bicentury',
    Content: Bicentury,
    fullPage: true,
    image: 'assets/proyectos/bicentury/bicentury.gif',
  },
  {
    slug: 'papa-johns',
    name: "Papa John's",
    Content: PapaJohns,
    fullPage: true,
    image: 'assets/proyectos/papa-jhons/papajhons-project-logo.gif',
  },
  {
    slug: 'dacsa',
    name: 'Dacsa',
    Content: Dacsa,
    fullPage: true,
    image: 'assets/proyectos/dacsa/dacsa-project-logo.gif',
  },
  {
    slug: 'la-fede-exterior',
    name: 'La fede exterior',
    Content: LaFedeExterior,
    image: 'assets/proyectos/fede-exterior/publi-la-fede-exterior.gif',
  },
  {
    slug: 'brambas',
    name: 'Brambas',
    Content: Brambas,
    image: 'assets/proyectos/brambas/brambas-project-logo.gif',
  },
  {
    slug: 'movistar-x-humansdid',
    name: 'Movistar x Humansdid',
    Content: MovistarXHumansdid,
    image: 'assets/proyectos/movistar-x-humansdad/movistar-x-humansdid-project-logo.gif'
  },
]
