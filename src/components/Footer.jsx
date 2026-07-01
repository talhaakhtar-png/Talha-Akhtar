import Logo from './Logo'
import { profile } from '../data/content'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Logo size={32} showName={false} />
          <span className={styles.tag}>
            {profile.name} — {profile.role}
          </span>
        </div>
        <div className={styles.copy}>© 2026 · Designed &amp; built in {profile.location}</div>
      </div>
    </footer>
  )
}
