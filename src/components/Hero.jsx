import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { data } from '../data'
import styles from './Hero.module.css'

const words = data.name.split(' ')
const stats = [
  { value: '1+', label: 'Years experience' },
  { value: '2', label: 'Workday Pro certifications' },
  { value: '4+', label: 'Live projects' },
  { value: '3', label: 'Enterprise platforms' },
]

export default function Hero() {
  const nameRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const element = nameRef.current
    if (!element) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    const letters = Array.from(element.querySelectorAll('[data-letter]'))
    const pointer = { x: 0, y: 0 }
    let frame = 0
    let active = false

    const apply = () => {
      frame = 0
      if (!active) return
      for (const letter of letters) {
        const rect = letter.getBoundingClientRect()
        const dx = pointer.x - (rect.left + rect.width / 2)
        const dy = pointer.y - (rect.top + rect.height / 2)
        const distance = Math.hypot(dx, dy) || 1
        const pull = Math.max(0, 1 - distance / 520) * 18
        letter.style.transform = `translate(${(dx / distance) * pull}px, ${(dy / distance) * pull}px)`
      }
    }

    const onMove = (event) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      active = true
      if (!frame) frame = requestAnimationFrame(apply)
    }

    const reset = () => {
      active = false
      for (const letter of letters) letter.style.transform = ''
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', reset)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', reset)
      cancelAnimationFrame(frame)
    }
  }, [])

  const fade = (delay = 0) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: 18 },
    animate: reduced ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0.01 : 0.7, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <section id="top" className={styles.hero}>
      <div className="shell">
        <motion.div className={styles.topline} {...fade(0)}>
          <span className="meta">Portfolio / 2025</span>
          <span className="meta">{data.location} — {data.coords}</span>
          <span className={styles.availability}>
            <span className={styles.pulse} aria-hidden="true" />
            Open to roles
          </span>
        </motion.div>

        <motion.div className={styles.nameWrap} {...fade(0.08)}>
          <h1 ref={nameRef} className={styles.name} aria-label={data.name}>
            {words.map((word, wordIndex) => (
              <span key={`${word}-${wordIndex}`} className={styles.word} aria-hidden="true">
                {[...word].map((letter, letterIndex) => (
                  <span key={letterIndex} className={styles.letter} data-letter>
                    {letter}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <div className={styles.nameMeta}>
            <span className="meta">{data.title}</span>
            <span className={styles.slash} aria-hidden="true">/</span>
            <span className="meta">{data.subtitle}</span>
          </div>
        </motion.div>

        <motion.div className={styles.lower} {...fade(0.16)}>
          <p className={styles.bio}>{data.bio}</p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#projects">
              View selected works <span aria-hidden="true">↓</span>
            </a>
            <a className={styles.secondary} href={`mailto:${data.email}`}>
              Get in touch <span aria-hidden="true">↗</span>
            </a>
            <div className={styles.socials}>
              <a href={data.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href={data.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
          </div>
        </motion.div>

        <motion.div className={styles.figure} {...fade(0.24)}>
          <img
            src="/work/hero.jpg"
            alt="Polished chrome form lit in a bright studio with a cobalt reflection"
            width="1600"
            height="700"
          />
          <div className={styles.figureTag}>
            <span className={styles.figureDot} aria-hidden="true" />
            <span className={`meta ${styles.figureText}`}>{data.title} — {data.location}</span>
          </div>
        </motion.div>

        <motion.dl className={styles.stats} {...fade(0.32)}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <dt className={styles.statLabel}>{stat.label}</dt>
              <dd className={styles.statValue}>{stat.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
