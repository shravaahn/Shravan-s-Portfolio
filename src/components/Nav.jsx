import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { data } from '../data'
import styles from './Nav.module.css'

const links = [
  { id: 'projects', label: 'Selected work' },
  { id: 'work', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const triggerRef = useRef(null)
  const closeRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    const trigger = triggerRef.current
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
      trigger?.focus()
    }
  }, [open])

  return (
    <>
      <header className={styles.header} data-scrolled={scrolled}>
        <div className={styles.bar}>
          <a className={styles.logo} href="#top" aria-label="Shravan Kumar — back to top">
            <span className={styles.logoMark} aria-hidden="true">SK</span>
            <span className={styles.logoName}>{data.name}</span>
          </a>

          <nav className={styles.links} aria-label="Primary">
            {links.map((link, index) => (
              <a key={link.id} className={styles.link} href={`#${link.id}`}>
                <span className={styles.linkIndex} aria-hidden="true">0{index + 1}</span>
                {link.label}
              </a>
            ))}
          </nav>

          <a className={styles.hire} href={`mailto:${data.email}`}>
            Hire me <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <div className={styles.mobileBar}>
        <a className={styles.mobileWordmark} href="#top" aria-label="Shravan Kumar — back to top">
          <span className={styles.mobileMark} aria-hidden="true">SK</span>
          <span className={styles.mobileName}>{data.nameShort}</span>
        </a>
        <button
          ref={triggerRef}
          className={styles.menuBtn}
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="site-menu"
        >
          Menu
          <span className={styles.burger} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            className={styles.overlay}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduced ? { opacity: 0 } : { y: '100%' }}
            animate={reduced ? { opacity: 1 } : { y: 0 }}
            exit={reduced ? { opacity: 0 } : { y: '100%' }}
            transition={reduced ? { duration: 0.01 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.overlayTop}>
              <span className={styles.overlayWordmark}>SK — {data.location}</span>
              <button ref={closeRef} className={styles.closeBtn} type="button" onClick={() => setOpen(false)}>
                Close <span aria-hidden="true">✕</span>
              </button>
            </div>

            <nav className={styles.overlayNav} aria-label="Mobile">
              {links.map((link, index) => (
                <a
                  key={link.id}
                  className={styles.overlayLink}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                >
                  <span className={styles.overlayIndex} aria-hidden="true">0{index + 1}</span>
                  <span>{link.label}</span>
                  <span className={styles.overlayArrow} aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>

            <div className={styles.overlayFoot}>
              <a href={`mailto:${data.email}`}>{data.email}</a>
              <div className={styles.overlaySocials}>
                <a href={data.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
                <a href={data.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
