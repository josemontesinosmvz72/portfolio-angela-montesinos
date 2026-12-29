import { useEffect, useRef } from 'react'
import { createLiquidText } from '../lib/liquidText'

function LiquidText({ className = '', children }) {
  const textRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    // Sin efecto para quien pide menos movimiento en su sistema
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let destroy = null
    const update = () => {
      destroy?.()
      destroy = reducedMotion.matches ? null : createLiquidText(textRef.current, canvasRef.current)
    }
    update()
    reducedMotion.addEventListener('change', update)
    return () => {
      reducedMotion.removeEventListener('change', update)
      destroy?.()
    }
  }, [])

  return (
    <span className="relative block">
      <span ref={textRef} className={`block ${className}`}>{children}</span>
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none invisible absolute max-w-none" />
    </span>
  )
}

export default LiquidText
