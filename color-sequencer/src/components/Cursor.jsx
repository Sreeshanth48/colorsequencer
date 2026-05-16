import { useEffect, useRef, useState } from 'react'
import styles from './Cursor.module.css'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [clicking, setClicking] = useState(false)

  useEffect(() => {
    let rafId
    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    let ring = { x: mouse.x, y: mouse.y }

    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    const onDown = () => setClicking(true)
    const onUp = () => setClicking(false)

    const tick = () => {
      ring.x += (mouse.x - ring.x) * 0.12
      ring.y += (mouse.y - ring.y) * 0.12

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouse.x}px, ${mouse.y}px) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className={`${styles.dot} ${clicking ? styles.clicking : ''}`} />
      <div ref={ringRef} className={`${styles.ring} ${clicking ? styles.clicking : ''}`} />
    </>
  )
}
