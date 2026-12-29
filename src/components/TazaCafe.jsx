// Las tres volutas salen desfasadas para que el vapor no suba a la vez
const STEAM = [
  { path: 'M92 88c-14-16 14-28 0-46s2-26 2-26', delay: '0s' },
  { path: 'M124 82c-16-18 16-32 0-52s2-24 2-24', delay: '-1.2s' },
  { path: 'M156 88c-14-16 14-28 0-46s2-26 2-26', delay: '-2.3s' },
]

// Taza de café dibujada, con vapor. Las líneas heredan el color del texto
function TazaCafe({ className = '' }) {
  return (
    <svg
      viewBox="0 0 280 280"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {STEAM.map(({ path, delay }) => (
        <path key={path} d={path} style={{ animationDelay: delay }} className="motion-safe:animate-vapor" />
      ))}
      <ellipse cx="124" cy="236" rx="112" ry="26" className="fill-white" />
      <path d="M200 134h14c48 0 40 74-24 74" />
      <path d="M44 118c0 80 30 120 80 120s80-40 80-120" className="fill-amarillo" />
      <ellipse cx="124" cy="118" rx="80" ry="20" className="fill-white" />
      <ellipse cx="124" cy="120" rx="62" ry="11" className="fill-black" stroke="none" />
    </svg>
  )
}

export default TazaCafe
