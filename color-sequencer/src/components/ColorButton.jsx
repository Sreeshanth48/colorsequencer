import { useState, useCallback } from 'react'
import styles from './ColorButton.module.css'

export default function ColorButton({ index, color, disabled, onClick }) {
  const [ripples, setRipples] = useState([])
  const [popping, setPopping] = useState(false)

  const handleClick = useCallback((e) => {
    if (disabled) return

    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const id = Date.now()

    setRipples(prev => [...prev, { id, x, y }])
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 700)

    setPopping(true)
    setTimeout(() => setPopping(false), 400)

    onClick(index)
  }, [disabled, index, onClick])

  const isColored = !!color

  return (
    <button
      className={`${styles.btn} ${isColored ? styles.colored : ''} ${popping ? styles.pop : ''} ${disabled ? styles.disabled : ''}`}
      style={isColored ? {
        '--btn-color': color.hex,
        '--btn-rgb': color.rgb,
      } : {}}
      onClick={handleClick}
      disabled={disabled}
      aria-label={isColored ? `Button ${index + 1}: ${color.name}` : `Button ${index + 1}: click to assign color`}
    >
      <span className={styles.indexBadge}>{String(index + 1).padStart(2, '0')}</span>

      {isColored ? (
        <span className={styles.colorInfo}>
          <span className={styles.colorDot} />
          <span className={styles.colorName}>{color.name}</span>
        </span>
      ) : (
        <span className={styles.idle}>click</span>
      )}

      {ripples.map(r => (
        <span
          key={r.id}
          className={styles.ripple}
          style={{ left: r.x, top: r.y }}
        />
      ))}

      {isColored && <span className={styles.glow} />}
    </button>
  )
}
