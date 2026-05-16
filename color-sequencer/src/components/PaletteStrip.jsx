import styles from './PaletteStrip.module.css'

export default function PaletteStrip({ colors, colorIndex }) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.label}>color queue</span>
      <div className={styles.swatches}>
        {colors.map((c, i) => {
          const isUsed = i < colorIndex
          const isNext = i === colorIndex
          return (
            <div
              key={c.hex}
              className={`${styles.swatch} ${isUsed ? styles.used : ''} ${isNext ? styles.next : ''}`}
              style={{ '--sw-color': c.hex, '--sw-rgb': c.rgb }}
              title={c.name}
            />
          )
        })}
      </div>
    </div>
  )
}
