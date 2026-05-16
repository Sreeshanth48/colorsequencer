import styles from './Background.module.css'

export default function Background({ activeColor }) {
  return (
    <div className={styles.bg}>
      <div
        className={styles.orb1}
        style={activeColor ? { background: activeColor.hex, opacity: 0.07 } : {}}
      />
      <div className={styles.orb2} />
      <div className={styles.grid} />
    </div>
  )
}
