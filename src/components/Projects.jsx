import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { data } from '../data'
import { Reveal } from '../hooks/useReveal'
import SectionLabel from './SectionLabel'
import ProjectCard from './ProjectCard'
import styles from './Projects.module.css'

const featured = data.projects.find((project) => project.highlight) ?? data.projects[0]
const rest = data.projects.filter((project) => project.id !== featured.id)
const processNotes = [
  data.experience[0].bullets[0],
  data.experience[0].bullets[2],
  data.experience[0].bullets[4],
]

export default function Projects() {
  const mediaRef = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ['start end', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])

  return (
    <section id="projects" className={styles.section}>
      <div className="shell">
        <SectionLabel
          index={2}
          title="Selected work"
          sub="From enterprise integrations to production apps."
        />

        <article className={styles.featured} aria-labelledby="featured-title">
          <aside className={styles.meta}>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Project</span>
              <span className={styles.metaValue}>{featured.id} / Featured</span>
            </div>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Role</span>
              <span className={styles.metaValue}>{data.title}</span>
            </div>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Year</span>
              <span className={styles.metaValue}>2025</span>
            </div>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Stack</span>
              <span className={styles.metaValue}>Workday · Zendesk</span>
            </div>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Status</span>
              <span className={styles.metaValue}>Delivered</span>
            </div>
          </aside>

          <div className={styles.case}>
            <div className={styles.media} ref={mediaRef}>
              <motion.img
                src={featured.image}
                alt={`${featured.name} — abstract chrome and cobalt studio still`}
                style={reduced ? undefined : { y: imageY }}
              />
              <span className={styles.mediaTag}>Case study</span>
            </div>

            <h3 id="featured-title" className={styles.caseTitle}>{featured.name}</h3>
            <p className={styles.caseDesc}>{featured.desc}</p>

            <ul className={styles.tags} aria-label="Project tags">
              {featured.tags.map((tag) => (
                <li key={tag} className={styles.tag}>{tag}</li>
              ))}
            </ul>

            <div className={styles.process}>
              <h4 className={styles.processTitle}>What the work involved</h4>
              <ul className={styles.processList}>
                {processNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        <div className={styles.moreHead}>
          <h3 className={styles.moreTitle}>More work</h3>
          <span className="meta">{rest.length} projects</span>
        </div>

        <div className={styles.grid}>
          {rest.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06} className={styles.cardWrap}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
