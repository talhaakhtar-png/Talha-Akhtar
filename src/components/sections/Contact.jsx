import Reveal from '../Reveal'
import { socials } from '../../data/content'
import styles from './Contact.module.css'

export default function Contact() {
  return (
    <section className="container section" id="contact">
      <Reveal className={styles.intro}>
        <span className={styles.eyebrow}>Get in touch</span>
        <h2 className={styles.title}>Have a product worth designing well?</h2>
        <p className={styles.lead}>
          I&apos;m currently available for freelance projects. Tell me what you&apos;re building —
          I&apos;ll help you make it intuitive.
        </p>
      </Reveal>

      <Reveal className={styles.grid} delay={120}>
        {socials.map((item) => (
          <a
            key={item.label}
            className={styles.card}
            href={item.href}
            {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <span className={styles.icon} aria-hidden="true">
              {item.icon}
            </span>
            <span className={styles.text}>
              <span className={styles.label}>{item.label}</span>
              <span className={styles.value}>{item.value}</span>
            </span>
          </a>
        ))}
      </Reveal>
    </section>
  )
}
