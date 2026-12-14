import { data } from '../data'
import { Reveal } from '../hooks/useReveal'
import SectionLabel from './SectionLabel'
import styles from './Skills.module.css'

const keySkills = ['Workday HCM', 'Zendesk', 'ClickUp', 'Requirement Gathering', 'Business Process Analysis']

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className="shell">
        <SectionLabel
          index={3}
          title="Skills"
          sub="Functional consulting meets technical depth."
        />

        <div className={styles.grid}>
          {data.skills.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.05} className={styles.blockWrap}>
              <section className={styles.block} aria-labelledby={`skill-group-${index}`}>
                <div className={styles.blockHead}>
                  <span className={styles.blockIndex} aria-hidden="true">0{index + 1}</span>
                  <h3 id={`skill-group-${index}`} className={styles.label}>{group.category}</h3>
                </div>
                <ul className={styles.pills}>
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className={`${styles.pill} ${keySkills.includes(item) ? styles.key : ''}`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className={styles.certStrip}>
            <span className={styles.certTitle}>Certifications</span>
            {data.certs.map((cert) => (
              <div key={cert.name} className={styles.certCard}>
                <span className={styles.certBadge} aria-hidden="true">{cert.abbr}</span>
                <div>
                  <div className={styles.certName}>{cert.name}</div>
                  <div className={styles.certIssuer}>{cert.issuer}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
