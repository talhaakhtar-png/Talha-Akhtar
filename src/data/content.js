// ============================================================
// Single source of truth for all portfolio content.
// Edit copy here — components map over these structures.
// ============================================================

export const profile = {
  name: 'Talha Akhtar',
  initials: 'TA',
  role: 'UI/UX Designer',
  location: 'Lahore, Pakistan',
  availability: 'Available for freelance · Lahore, PK',
  photo: '/talha-akhtar.png',
  email: 'akhtartalha13@gmail.com',
  phone: '+92 300 1080235',
  phoneHref: '+923001080235',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
]

export const socials = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: '✉️',
  },
  {
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
    icon: '📞',
  },
  {
    label: 'LinkedIn',
    value: '/talhaakhtar4',
    href: 'https://www.linkedin.com/in/talhaakhtar4',
    icon: 'in',
    external: true,
  },
  {
    label: 'Behance',
    value: '/talhaakhtar5',
    href: 'https://www.behance.net/talhaakhtar5',
    icon: 'Bē',
    external: true,
  },
]

export const behanceUrl = 'https://www.behance.net/talhaakhtar5'

export const stats = [
  { value: '2+', label: 'Years designing' },
  { value: '3', label: 'Featured products' },
  { value: 'End‑to‑end', label: 'Research to handoff' },
  { value: 'Figma', label: 'Scalable design systems' },
]

export const aboutFacts = [
  { label: 'Based in', value: 'Lahore, Pakistan' },
  { label: 'Languages', value: 'English — Fluent · Urdu — Native' },
  { label: 'Working style', value: 'Collaborative, research-led, dev-friendly' },
]

export const services = [
  {
    icon: '🔍',
    title: 'UX Research & Strategy',
    description:
      'User research, usability testing, and information architecture that ground every design decision in real user behaviour.',
  },
  {
    icon: '✏️',
    title: 'Product & Interaction Design',
    description:
      'Wireframes, prototypes, and polished interaction design that simplify complex workflows and reduce clicks.',
  },
  {
    icon: '🧩',
    title: 'Design Systems',
    description:
      'Scalable, reusable component libraries in Figma that keep products consistent and teams fast.',
  },
  {
    icon: '⚡',
    title: 'Responsive Design & Hand-off',
    description:
      'Responsive layouts and developer-ready specs — backed by working knowledge of HTML, CSS & JavaScript.',
  },
]

export const skillGroups = [
  {
    title: 'UI/UX Design',
    skills: [
      'Wireframing',
      'Prototyping',
      'User Flows',
      'Information Architecture',
      'Visual Design',
      'Interaction Design',
      'Responsive Design',
    ],
  },
  {
    title: 'Research & Process',
    skills: [
      'UX Research',
      'Usability Testing',
      'Design Systems',
      'Website Optimization',
      'Version Control (Git)',
    ],
  },
  {
    title: 'Front-End & Tools',
    skills: [
      { label: 'HTML' },
      { label: 'CSS' },
      { label: 'JavaScript' },
      { label: 'Figma', highlight: true },
      { label: 'Adobe XD', highlight: true },
      { label: 'FigJam', highlight: true },
      { label: 'Canva', highlight: true },
    ],
  },
]

export const experience = [
  {
    period: 'Sep 2025 — Present',
    role: 'UI/UX Designer',
    company: 'Symufolk',
    description:
      'Leading end-to-end product design — translating user research into clean, scalable interfaces and collaborating with developers to ship efficient, intuitive user flows.',
  },
  {
    period: 'Jul 2025 — Sep 2025',
    role: 'UI/UX Designer',
    company: 'Tecjaunt',
    description:
      'Designed and prototyped web interfaces, building wireframes and reusable components while refining user flows for clarity and speed.',
  },
]

export const projects = [
  {
    abbr: '911',
    title: '911 Limo',
    description:
      'A premium limo & ride-booking experience — streamlined booking flow, fleet browsing, and a frictionless checkout.',
    gradient: 'linear-gradient(135deg, #312E81, #6366F1)',
    href: behanceUrl,
  },
  {
    abbr: 'BV',
    title: 'Barakah Vault',
    description:
      'A finance & savings platform — turning complex money management into a clear, trustworthy, easy-to-navigate dashboard.',
    gradient: 'linear-gradient(135deg, #0F766E, #14B8A6)',
    href: behanceUrl,
  },
  {
    abbr: 'Li',
    title: 'Liborra',
    description:
      'A web product designed around a clean information architecture and a polished, responsive interface from the ground up.',
    gradient: 'linear-gradient(135deg, #7C2D12, #F97316)',
    href: behanceUrl,
  },
]

export const credentials = [
  {
    kind: 'Education',
    title: 'BS, Computer Science',
    subtitle: 'University of Central Punjab, Lahore',
    meta: 'Oct 2021 — Jul 2025',
  },
  {
    kind: 'Certification',
    title: 'UI/UX Designer',
    subtitle: 'Coursera',
    meta: 'Professional certification',
  },
  {
    kind: 'Achievement',
    title: '1st Position — Matric Board',
    subtitle: 'Top rank in board examinations, Pakistan',
    icon: '🏆',
    highlight: true,
  },
]
