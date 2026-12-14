import { data } from '../data'
import { Reveal } from '../hooks/useReveal'
import styles from './Contact.module.css'

const channels = [
  { label: 'Email', value: data.email, href: `mailto:${data.email}`, external: false },
  { label: 'Phone', value: data.phone, href: `tel:${data.phone}`, external: false },
  { label: 'LinkedIn', value: 'in/sahukara-shravan-kumar', href: data.linkedin, external: true },
  { label: 'GitHub', value: 'github.com/shravahn', href: data.github, external: true },
]

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className="shell">
        <Reveal>
          <div className={styles.eyebrow}>
            <span aria-hidden="true">04</span> / Contact
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className={styles.heading}>
            Let&rsquo;s build<br />
            <em>something.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className={styles.sub}>
            Open to Business Analyst, Technical Consultant, and dev-adjacent roles.<br />
            Hyderabad — remote friendly.
          </p>
        </Reveal>

        <div className={styles.channels}>
          {channels.map((channel, index) => (
            <Reveal key={channel.label} delay={0.12 + index * 0.04}>
              <a
                className={styles.row}
                href={channel.href}
                {...(channel.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <span className={styles.rowLabel}>{channel.label}</span>
                <span className={styles.rowValue}>{channel.value}</span>
                <span className={styles.rowArrow} aria-hidden="true">↗</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
