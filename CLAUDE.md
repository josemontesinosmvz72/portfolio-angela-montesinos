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

- Hay páginas (secciones a pantalla completa) de un solo color: toda la sección es amarilla, blanca o negra.
- Al bajar con el scroll, el color de una sección se difumina en el de la siguiente. No debe haber cortes bruscos entre colores.
- El texto debe tener buen contraste sobre su fondo: negro sobre amarillo o blanco, y blanco o amarillo sobre negro. Nunca blanco sobre amarillo ni amarillo sobre blanco.
- Ten en cuenta el contraste también en las zonas de degradado: evita poner texto encima de la transición.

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
