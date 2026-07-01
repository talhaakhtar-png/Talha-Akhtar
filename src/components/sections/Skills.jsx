import SectionHeader from '../SectionHeader'
import Reveal from '../Reveal'
import { skillGroups } from '../../data/content'
import styles from './Skills.module.css'

// Skills can be plain strings or { label, highlight } objects.
const normalize = (skill) => (typeof skill === 'string' ? { label: skill } : skill)

export default function Skills() {
  return (
    <section className="container section" id="skills">
      <SectionHeader
        number="03"
        eyebrow="Skills & tools"
        title="A toolkit built for end-to-end design"
      />

      <div className={styles.grid}>
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} className={styles.card} delay={i * 80}>
            <h3 className={styles.title}>{group.title}</h3>
            <ul className={styles.tags}>
              {group.skills.map(normalize).map((skill) => (
                <li
                  key={skill.label}
                  className={`${styles.tag}${skill.highlight ? ` ${styles.highlight}` : ''}`}
                >
                  {skill.label}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
