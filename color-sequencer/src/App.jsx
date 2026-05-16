import { useState, useCallback } from 'react'
import { COLORS } from './colors'
import ColorButton from './components/ColorButton'
import PaletteStrip from './components/PaletteStrip'
import Background from './components/Background'
import Cursor from './components/Cursor'
import styles from './App.module.css'

export default function App() {
  const [colorIndex, setColorIndex] = useState(0)
  const [buttons, setButtons] = useState(Array(9).fill(null))
  const [lastColor, setLastColor] = useState(null)

  const handleClick = useCallback((index) => {
    if (colorIndex >= COLORS.length) return
    const color = COLORS[colorIndex]
    setButtons(prev => {
      const next = [...prev]
      next[index] = color
      return next
    })
    setLastColor(color)
    setColorIndex(ci => ci + 1)
  }, [colorIndex])

  const handleReset = useCallback(() => {
    setButtons(Array(9).fill(null))
    setColorIndex(0)
    setLastColor(null)
  }, [])

  const clicked = buttons.filter(Boolean).length
  const allDone = clicked === 9

  return (
    <>
      <Cursor />
      <Background activeColor={lastColor} />

      <main className={styles.main}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.eyebrow}>
            <span className={styles.dot} />
            <span>React Color Sequencer</span>
          </div>
          <h1 className={styles.title}>
            Pick a button.<br />
            <span className={styles.titleAccent}>Watch it bloom.</span>
          </h1>
          <p className={styles.desc}>
            9 buttons · 9 colors · 1 sequence. Each click assigns the next color and locks the button.
          </p>
        </header>

        {/* Counter bar */}
        <div className={styles.counterBar}>
          <div className={styles.counterTrack}>
            <div
              className={styles.counterFill}
              style={{ width: `${(clicked / 9) * 100}%` }}
            />
          </div>
          <span className={styles.counterText}>
            {clicked}<span className={styles.counterOf}>/9</span>
          </span>
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {buttons.map((color, i) => (
            <ColorButton
              key={i}
              index={i}
              color={color}
              disabled={!!color}
              onClick={handleClick}
            />
          ))}
        </div>

        {/* Palette strip */}
        <PaletteStrip colors={COLORS} colorIndex={colorIndex} />

        {/* Done banner */}
        <div className={`${styles.doneBanner} ${allDone ? styles.visible : ''}`}>
          <span className={styles.doneIcon}>✦</span>
          All 9 colors assigned — beautifully!
        </div>

        {/* Reset */}
        <button className={styles.resetBtn} onClick={handleReset}>
          ↺ &nbsp; reset sequence
        </button>
      </main>
    </>
  )
}
