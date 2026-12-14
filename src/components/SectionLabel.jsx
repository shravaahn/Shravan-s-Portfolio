import styles from './SectionLabel.module.css'

export default function SectionLabel({ index, title, sub }) {
  return (
    <header className={styles.head}>
      <div>
        <div className={styles.eyebrow}>
          <span className={styles.index}>{String(index).padStart(2, '0')}</span>
          <span aria-hidden="true">/</span>
          <span>{title}</span>
        </div>
        <h2 className={styles.title}>{title}</h2>
      </div>
      {sub && <p className={styles.sub}>{sub}</p>}
    </header>
  )
}
