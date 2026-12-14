import { useRef } from 'react'
import styles from './ProjectCard.module.css'

export default function ProjectCard({ project }) {
  const cardRef = useRef(null)

  const onMove = (event) => {
    const card = cardRef.current
    if (!card) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = card.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 14
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10
    card.style.setProperty('--mx', `${x}px`)
    card.style.setProperty('--my', `${y}px`)
  }

  const onLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.setProperty('--mx', '0px')
    card.style.setProperty('--my', '0px')
  }

  const content = (
    <>
      <div className={styles.media}>
        <img
          src={project.image}
          alt={`${project.name} — abstract high-key studio still`}
          loading="lazy"
        />
      </div>
      <div className={styles.body}>
        <div className={styles.top}>
          <span className={styles.num}>Project_{project.id}</span>
          {project.link && <span className={styles.arrow} aria-hidden="true">↗</span>}
        </div>
        <h4 className={styles.title}>{project.name}</h4>
        <p className={styles.desc}>{project.desc}</p>
        <ul className={styles.tags} aria-label="Project tags">
          {project.tags.map((tag) => (
            <li key={tag} className={styles.tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </>
  )

  const handlers = {
    className: styles.card,
    onMouseMove: onMove,
    onMouseLeave: onLeave,
  }

  if (project.link) {
    return (
      <a
        {...handlers}
        ref={cardRef}
        href={project.link}
        target="_blank"
        rel="noreferrer"
        aria-label={`${project.name} — opens on GitHub`}
      >
        {content}
      </a>
    )
  }

  return (
    <article {...handlers} ref={cardRef}>
      {content}
    </article>
  )
}
