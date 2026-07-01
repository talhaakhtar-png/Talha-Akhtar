import SectionHeader from '../SectionHeader'
import Reveal from '../Reveal'
import { aboutFacts } from '../../data/content'
import styles from './About.module.css'

export default function About() {
  return (
    <section className="container section" id="about">
      <SectionHeader number="01" eyebrow="About me" withLine />

      <div className={styles.grid}>
        <Reveal>
          <h2 className={styles.heading}>I design for clarity — not decoration.</h2>
          <p className={styles.lead}>
            I&apos;m a UI/UX Designer focused on creating intuitive, user-centered experiences by
            blending research, strategy, and clean visual design. My work lives at the intersection
            of what users need and what businesses are trying to achieve.
          </p>
          <p className={styles.body}>
            I&apos;m skilled at simplifying complex workflows, reducing clicks, and designing clear,
            efficient user flows. I own the design process end-to-end — collaborating closely with
            developers and building scalable systems in Figma. Above all, I&apos;m driven by solving
            real user problems.
          </p>
        </Reveal>

        <Reveal className={styles.facts} delay={120}>
          {aboutFacts.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <div className={styles.factLabel}>{fact.label}</div>
              <div className={styles.factValue}>{fact.value}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
