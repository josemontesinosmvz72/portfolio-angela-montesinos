# Portfolio Angela

## Qué es

Un portfolio web hecho con React y Vite (JavaScript, sin TypeScript).

## Comandos

- `npm run dev`: servidor de desarrollo
- `npm run build`: build de producción
- `npm run lint`: ESLint
- `npm run preview`: vista previa del build

## Colores

Los colores principales son **amarillo, blanco y negro**.

- Hay páginas (secciones a pantalla completa) de un solo color: toda la sección es amarilla o blanca.
- El negro es para el texto y los detalles: **ningún fondo de sección ni del pie es negro**, para que al hacer scroll la pantalla nunca se ponga negra.
- Al cambiar de sección con el scroll, toda la pantalla se desvanece a la vez al color de la siguiente, y al revés al subir. No se usan franjas en degradado ni cortes bruscos entre colores. Se aplica a todas las páginas y componentes, también a los nuevos.
- Para ello, envuelve las secciones en `ColorFade` (`src/components/layout/ColorFade.jsx`), con un color por sección y uno más para el pie, que es amarillo (la última sección también). Las secciones van sin color de fondo propio.
- El texto debe tener buen contraste sobre su fondo: negro sobre amarillo o blanco, y blanco o amarillo sobre fotos y vídeos oscuros. Nunca blanco sobre amarillo ni amarillo sobre blanco.
- Con el desvanecido, el texto hereda el color del fondo actual: no le pongas un color fijo a un texto que esté sobre el fondo de la sección. Sobre fotos y vídeos, en cambio, el color sí va fijo.

## Tipografía

- Todo el texto lleva el mismo interletrado: `tracking-[-0.095em]`. Se aplica a todas las páginas y componentes, también a los nuevos.
- No uses `tracking-tight`, `tracking-tighter` ni otros valores.

## Diseño responsive

El proyecto debe verse bien en móvil y en PC, incluidos todos los tamaños de monitor.

- Usa Tailwind CSS con sus prefijos de breakpoint (`sm:`, `md:`, `lg:`, `xl:`, `2xl:`).
- Enfoque mobile first: las clases sin prefijo son para móvil y los prefijos amplían para pantallas mayores.

| Prefijo | Ancho mínimo | Pensado para |
|---|---|---|
| (sin prefijo) | 0 px | Móvil |
| `sm:` | 640 px | Móvil en horizontal |
| `md:` | 768 px | Tablet |
| `lg:` | 1024 px | Portátil |
| `xl:` | 1280 px | Monitor de escritorio |
| `2xl:` | 1536 px | Monitor grande |

- En monitores muy grandes (1920 px, 2560 px y ultrawide), limita el ancho del contenido (por ejemplo, `max-w-screen-2xl mx-auto`) para que no se estire. El color de fondo sí ocupa todo el ancho.
- En secciones a pantalla completa, usa `min-h-dvh` en lugar de una altura fija, para que el contenido no se corte en móviles ni en pantallas bajas.
- Antes de dar un cambio por terminado, compruébalo en móvil (375 px), tablet (768 px), portátil (1024 px) y monitor grande (1920 px o más).
