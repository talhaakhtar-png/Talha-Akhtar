import Reveal from './Reveal'
import styles from './SectionHeader.module.css'

/**
 * The numbered eyebrow + heading pattern shared by most sections.
 */
export default function SectionHeader({ number, eyebrow, title, withLine = false }) {
  return (
    <header className={styles.header}>
      <Reveal className={styles.eyebrow}>
        {number && <span className={styles.number}>{number}</span>}
        <span className={styles.label}>{eyebrow}</span>
        {withLine && <span className={styles.line} aria-hidden="true" />}
      </Reveal>
      {title && (
        <Reveal as="h2" className={styles.title}>
          {title}
        </Reveal>
      )}
    </header>
  )
}
