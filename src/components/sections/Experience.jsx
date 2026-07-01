import SectionHeader from '../SectionHeader'
import Reveal from '../Reveal'
import { experience } from '../../data/content'
import styles from './Experience.module.css'

export default function Experience() {
  return (
    <section className="section section--band" id="experience">
      <div className="container">
        <SectionHeader number="04" eyebrow="Experience" title="Where I've been designing" />

        <ol className={styles.timeline}>
          {experience.map((item, i) => (
            <Reveal as="li" key={`${item.company}-${i}`} className={styles.row} delay={i * 80}>
              <div className={styles.period}>{item.period}</div>
              <div>
                <h3 className={styles.role}>
                  {item.role} <span className={styles.company}>· {item.company}</span>
                </h3>
                <p className={styles.desc}>{item.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
