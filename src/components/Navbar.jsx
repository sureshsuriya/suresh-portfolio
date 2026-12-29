import { useEffect, useState } from 'react'
import { Menu, Sparkles, X } from 'lucide-react'
import { navLinks, profile } from '../data'

function Navbar({ onOpenAssistant }) {
  const [navSolid, setNavSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.slice(1))
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!elements.length || !('IntersectionObserver' in window)) return

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveId(`#${visible[0].target.id}`)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    )

    elements.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header className="nav-wrap">
      <nav className={`nav ${navSolid ? 'nav--solid' : ''}`} aria-label="Primary navigation">
        <a href="#top" className="nav__mark" onClick={() => setMenuOpen(false)}>
          <span className="nav__mark-dot" aria-hidden="true" />
          <span>{profile.mark}</span>
        </a>

        <div id="primary-nav-links" className={`nav__links ${menuOpen ? 'nav__links--open' : ''}`}>
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={activeId === href ? 'nav__link--active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="nav__actions">
          <button
            type="button"
            className="nav__ai-btn mono"
            onClick={() => {
              setMenuOpen(false)
              onOpenAssistant()
            }}
          >
            <Sparkles size={14} strokeWidth={2.2} />
            <span>Ask AI</span>
          </button>

          <button
            type="button"
            className="nav__toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-nav-links"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={19} strokeWidth={2} /> : <Menu size={19} strokeWidth={2} />}
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
