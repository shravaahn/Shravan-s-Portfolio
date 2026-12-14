import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { data } from '../data'
import { Reveal } from '../hooks/useReveal'
import SectionLabel from './SectionLabel'
import styles from './Experience.module.css'

export default function Experience() {
  const [open, setOpen] = useState(0)
  const reduced = useReducedMotion()

  return (
    <section id="work" className={styles.section}>
      <div className="shell">
        <SectionLabel
          index={1}
          title="Experience"
          sub="Consulting, implementation, and enterprise tech."
        />

        <div className={styles.list}>
          {data.experience.map((job, index) => (
            <Reveal key={job.company} delay={index * 0.06}>
              <div className={styles.item} data-open={open === index}>
                <h3 className={styles.heading}>
                  <button
                    className={styles.header}
                    type="button"
                    onClick={() => setOpen(open === index ? -1 : index)}
                    aria-expanded={open === index}
                    aria-controls={`experience-${index}`}
                  >
                    <span className={styles.index} aria-hidden="true">0{index + 1}</span>
                    <span className={styles.headerLeft}>
                      <span className={styles.role}>{job.role}</span>
                      <span className={styles.company}>{job.company}</span>
                    </span>
                    <span className={styles.headerRight}>
                      {job.current && <span className={styles.badge}>Current</span>}
                      <span className={styles.date}>{job.period}</span>
                      <span className={styles.chevron} data-open={open === index} aria-hidden="true">+</span>
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {open === index && (
                    <motion.div
                      id={`experience-${index}`}
                      className={styles.body}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={reduced ? { duration: 0.01 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <ul className={styles.bullets}>
                        {job.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
