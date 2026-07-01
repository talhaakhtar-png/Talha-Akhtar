import SectionHeader from '../SectionHeader'
import Reveal from '../Reveal'
import { services } from '../../data/content'
import styles from './Expertise.module.css'

export default function Expertise() {
  return (
    <section className="section section--band" id="expertise">
      <div className="container">
        <SectionHeader
          number="02"
          eyebrow="What I do"
          title="Services I offer to clients & teams"
        />

        <div className={styles.grid}>
          {services.map((service, i) => (
            <Reveal key={service.title} className={styles.card} delay={i * 80}>
              <div className={styles.icon} aria-hidden="true">
                {service.icon}
              </div>
              <h3 className={styles.title}>{service.title}</h3>
              <p className={styles.desc}>{service.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
