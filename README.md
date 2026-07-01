# Talha Akhtar — Portfolio

A fast, fully responsive portfolio site for **Talha Akhtar (UI/UX Designer)**, rebuilt
from a static HTML skeleton into a modern React + Vite application.

## Tech stack

- **React 18** — component-driven UI
- **Vite 5** — instant dev server and optimized production builds
- **CSS Modules + design tokens** — scoped, themeable styling (no runtime CSS-in-JS)

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build locally
```

## Project structure

```
src/
├── main.jsx                 # app entry
├── App.jsx                  # page composition
├── data/
│   └── content.js           # all copy/content (single source of truth)
├── hooks/
│   └── useReveal.js         # IntersectionObserver scroll-reveal hook
├── components/
│   ├── Navbar.jsx           # sticky nav with responsive mobile menu
│   ├── Footer.jsx
│   ├── BackToTop.jsx
│   ├── Logo.jsx / Button.jsx / Reveal.jsx / SectionHeader.jsx   # shared primitives
│   └── sections/            # Hero, Stats, About, Expertise, Skills,
│                            #   Experience, Work, Credentials, Contact
└── styles/
    └── global.css           # design tokens, reset, layout & animation helpers
```

## Design & UX

- Dark, accent-driven theme controlled entirely by CSS custom properties in `global.css`.
- Fluid typography and spacing with `clamp()` — scales smoothly from mobile to desktop.
- Scroll-reveal animations via a single shared `IntersectionObserver`.
- Respects `prefers-reduced-motion`; includes a skip link, focus-visible styles, and
  semantic landmarks for accessibility.

## Editing content

All text, projects, skills, experience, and contact details live in
[`src/data/content.js`](src/data/content.js). Update that file to change the site — the
components simply render the data.
