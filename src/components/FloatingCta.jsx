import styles from './FloatingCta.module.css'

export default function FloatingCta() {
  return (
    <a className={styles.cta} href="#projects">
      <span className={styles.label}>View selected works</span>
      <span className={styles.icon} aria-hidden="true">
        <span className={styles.ring} />
        <span className={styles.arrow}>↗</span>
      </span>
    </a>
  )
}
