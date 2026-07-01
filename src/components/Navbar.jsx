import { useEffect, useState } from 'react'
import Logo from './Logo'
import Button from './Button'
import { navLinks } from '../data/content'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Subtle elevation once the user scrolls past the hero top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`${styles.header}${scrolled ? ` ${styles.scrolled}` : ''}`}>
      <nav className={`container ${styles.nav}`} aria-label="Primary">
        <Logo />

        {/* Desktop links */}
        <div className={styles.desktop}>
          <ul className={styles.links}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a className={styles.link} href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button variant="solid" href="#contact">
            Let&apos;s talk
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className={`${styles.burger}${open ? ` ${styles.burgerOpen}` : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile panel */}
      <div
        id="mobile-menu"
        className={`${styles.mobile}${open ? ` ${styles.mobileOpen}` : ''}`}
        hidden={!open}
      >
        <ul className={styles.mobileLinks}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a className={styles.mobileLink} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <Button variant="primary" href="#contact" onClick={() => setOpen(false)}>
          Let&apos;s talk →
        </Button>
      </div>
    </header>
  )
}
