import SectionHeader from '../SectionHeader'
import Reveal from '../Reveal'
import { projects, behanceUrl } from '../../data/content'
import styles from './Work.module.css'

export default function Work() {
  return (
    <section className="container section" id="work">
      <SectionHeader number="05" eyebrow="Selected work" title="Projects I've shaped" />

      <div className={styles.grid}>
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 80}>
            <a
              className={styles.card}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className={styles.cover} style={{ background: project.gradient }}>
                <span className={styles.abbr}>{project.abbr}</span>
              </div>
              <div className={styles.body}>
                <div className={styles.head}>
                  <h3 className={styles.title}>{project.title}</h3>
                  <span className={styles.arrow} aria-hidden="true">
                    ↗
                  </span>
                </div>
                <p className={styles.desc}>{project.description}</p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal className={styles.more}>
        <a
          className={styles.moreLink}
          href={behanceUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          See full case studies on Behance ↗
        </a>
      </Reveal>
    </section>
  )
}
