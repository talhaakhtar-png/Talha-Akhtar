import Reveal from '../Reveal'
import { credentials } from '../../data/content'
import styles from './Credentials.module.css'

export default function Credentials() {
  return (
    <section className="section section--band" aria-label="Education, certification & achievements">
      <div className="container">
        <div className={styles.grid}>
          {credentials.map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <div className={styles.kind}>{item.kind}</div>
              <div className={`${styles.card}${item.highlight ? ` ${styles.highlight}` : ''}`}>
                {item.icon && (
                  <div className={styles.icon} aria-hidden="true">
                    {item.icon}
                  </div>
                )}
                <h3 className={styles.title}>{item.title}</h3>
                <div className={styles.subtitle}>{item.subtitle}</div>
                {item.meta && <div className={styles.meta}>{item.meta}</div>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
