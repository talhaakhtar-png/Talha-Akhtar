import Reveal from '../Reveal'
import { stats } from '../../data/content'
import styles from './Stats.module.css'

export default function Stats() {
  return (
    <section className="container" aria-label="At a glance">
      <Reveal className={styles.grid}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.cell}>
            <div className={styles.value}>{stat.value}</div>
            <div className={styles.label}>{stat.label}</div>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
