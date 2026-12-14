import { useEffect, useRef } from 'react'
import styles from './Cursor.module.css'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reducedMotion) return

    document.documentElement.dataset.cursor = 'on'

    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ring = { ...pointer }
    let frame = 0

    const onMove = (event) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pointer.x}px, ${pointer.y}px)`
      }
    }

    const loop = () => {
      ring.x += (pointer.x - ring.x) * 0.2
      ring.y += (pointer.y - ring.y) * 0.2
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px)`
      }
      frame = requestAnimationFrame(loop)
    }

    const onOver = (event) => {
      const target = event.target.closest('a, button, [data-cursor]')
      if (ringRef.current) ringRef.current.dataset.hover = target ? 'true' : 'false'
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, { passive: true })
    frame = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(frame)
      delete document.documentElement.dataset.cursor
    }
  }, [])

  return (
    <div className={styles.cursor} aria-hidden="true">
      <div ref={dotRef} className={styles.dot} />
      <div ref={ringRef} className={styles.ring} data-hover="false" />
    </div>
  )
}
