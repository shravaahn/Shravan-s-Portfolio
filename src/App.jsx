import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingCta from './components/FloatingCta'

export default function App() {
  return (
    <>
      <a className="skipLink" href="#main">Skip to content</a>
      <Cursor />
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <FloatingCta />
    </>
  )
}
