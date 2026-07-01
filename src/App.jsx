import Navbar from './components/Navbar'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import Hero from './components/sections/Hero'
import Stats from './components/sections/Stats'
import About from './components/sections/About'
import Expertise from './components/sections/Expertise'
import Skills from './components/sections/Skills'
import Experience from './components/sections/Experience'
import Work from './components/sections/Work'
import Credentials from './components/sections/Credentials'
import Contact from './components/sections/Contact'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Expertise />
        <Skills />
        <Experience />
        <Work />
        <Credentials />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  )
}
