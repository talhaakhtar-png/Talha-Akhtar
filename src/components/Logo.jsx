import { profile } from '../data/content'
import styles from './Logo.module.css'

/**
 * Brand mark: gradient badge + optional wordmark.
 * `size` controls the badge dimensions; pass showName={false} for badge only.
 */
export default function Logo({ size = 38, showName = true, href = '#top' }) {
  return (
    <a className={styles.logo} href={href} aria-label={`${profile.name} — home`}>
      <span
        className={styles.badge}
        style={{ width: size, height: size, fontSize: size * 0.4 }}
        aria-hidden="true"
      >
        {profile.initials}
      </span>
      {showName && <span className={styles.name}>{profile.name}</span>}
    </a>
  )
}
