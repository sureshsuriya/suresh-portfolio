import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import OpenSource from './components/OpenSource'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PortfolioAssistant from './components/PortfolioAssistant'

function App() {
  const [assistantOpen, setAssistantOpen] = useState(false)

  return (
    <div className="page">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar onOpenAssistant={() => setAssistantOpen(true)} />
      <main id="main-content">
        <Hero onOpenAssistant={() => setAssistantOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <OpenSource />
        <Contact />
      </main>
      <Footer />
      <PortfolioAssistant
        open={assistantOpen}
        onOpen={() => setAssistantOpen(true)}
        onClose={() => setAssistantOpen(false)}
      />
    </div>
  )
}

export default App
