import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { scrollToSection } from '../lib/marketing'

const NAV_LINKS = [
  { id: 'info-section', label: 'Lessons' },
  { id: 'about-section', label: 'About Mark' },
  { id: 'media-section', label: 'Watch' },
  { id: 'pricing-section', label: 'Pricing' },
  { id: 'contact-section', label: 'Contact' },
] as const

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  const goTo = (sectionId: string) => {
    scrollToSection(sectionId)
    closeMenu()
  }

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuOpen) closeMenu()
    }

    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
      document.addEventListener('keydown', handleEscape)
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isMenuOpen])

  return (
    <header className={`mkt-nav${isScrolled ? ' is-scrolled' : ''}${isMenuOpen ? ' is-open' : ''}`}>
      <div className="mkt-nav__inner">
        <a
          className="mkt-nav__brand"
          href="#hero"
          onClick={(e) => {
            e.preventDefault()
            goTo('hero')
          }}
        >
          <img src="/logoMP.svg" alt="" className="mkt-nav__logo" />
          <span>
            <strong>Drum Lessons by Mark</strong>
            <em>Claremore & Tulsa</em>
          </span>
        </a>

        <nav className="mkt-nav__links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault()
                goTo(link.id)
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mkt-nav__actions">
          <Link to="/login" className="mkt-nav__login" onClick={closeMenu}>
            Student login
          </Link>
          <button type="button" className="mkt-btn mkt-btn--gold mkt-nav__cta" onClick={() => goTo('contact-section')}>
            Book a lesson
          </button>
          <button
            type="button"
            className="mkt-nav__menu"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mkt-mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        id="mkt-mobile-menu"
        className={`mkt-nav__drawer${isMenuOpen ? ' is-open' : ''}`}
        hidden={!isMenuOpen}
      >
        <nav aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault()
                goTo(link.id)
              }}
            >
              {link.label}
            </a>
          ))}
          <Link to="/login" onClick={closeMenu}>
            Student login
          </Link>
          <button type="button" className="mkt-btn mkt-btn--gold" onClick={() => goTo('contact-section')}>
            Book a lesson
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
