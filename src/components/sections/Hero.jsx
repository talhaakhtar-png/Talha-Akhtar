import Reveal from '../Reveal'
import Button from '../Button'
import { profile } from '../../data/content'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={`container ${styles.hero}`} id="top">
      <span className={styles.glow} aria-hidden="true" />

      <Reveal className={styles.copy}>
        <div className={styles.badge}>
          <span className={styles.dot} aria-hidden="true" />
          {profile.availability}
        </div>

        <h1 className={styles.title}>
          Designing <span className={styles.accent}>intuitive</span> products people actually
          understand.
        </h1>

        <p className={styles.lead}>
          I&apos;m Talha — a UI/UX Designer who blends research, strategy, and clean visual design to
          simplify complex workflows and ship user flows that just work.
        </p>

        <div className={styles.actions}>
          <Button variant="primary" href="#work">
            View my work →
          </Button>
          <Button variant="ghost" href="#contact">
            Start a project
          </Button>
        </div>
      </Reveal>

      <Reveal className={styles.portrait} delay={120}>
        <div className={styles.float}>
          <span className={styles.portraitGlow} aria-hidden="true" />
          <div className={styles.frame}>
            <img
              src={profile.photo}
              alt={`${profile.name}, ${profile.role}`}
              width="300"
              height="360"
              loading="eager"
              fetchPriority="high"
            />
            <span className={styles.frameShade} aria-hidden="true" />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
