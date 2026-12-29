import { useEffect, useState } from 'react'
import { Link } from 'react-scroll'
import './Nav.css'

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setIsScrolled(scrollTop > 16)
      setScrollProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0)
    }

    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [isOpen])

  const closeMenu = () => {
    setIsOpen(false)
    document.body.style.overflow = ''
  }

  const renderLinks = () =>
    navItems.map((item) => (
      <li key={item.id}>
        <Link
          to={item.id}
          href={`#${item.id}`}
          activeClass="active"
          spy={true}
          smooth="easeOutCubic"
          duration={240}
          offset={-78}
          onClick={closeMenu}
        >
          {item.label}
        </Link>
      </li>
    ))

  return (
    <nav className={`site-nav ${isScrolled ? 'site-nav-scrolled' : ''}`} aria-label="Main navigation">
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }}></div>
      </div>

      <div className="nav-inner">
        <Link
          className="brand"
          to="home"
          href="#home"
          smooth="easeOutCubic"
          duration={240}
          offset={-80}
          onClick={closeMenu}
        >
          <span className="brand-dot" aria-hidden="true"></span>
          Abhishek Gupta
        </Link>

        <ul className="desktopmenu">{renderLinks()}</ul>

        <div className="nav-right">
          <a
            className="nav-resume-btn"
            href="/Abhishek_Gupta_Resume.pdf"
            download="Abhishek_Gupta_Resume.pdf"
          >
            Resume
          </a>

          <button
            className={`hamburger ${isOpen ? 'activeham' : ''}`}
            type="button"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((open) => !open)}
          >
            <span className="ham"></span>
            <span className="ham"></span>
            <span className="ham"></span>
          </button>
        </div>
      </div>

      <ul
        id="mobile-navigation"
        className={`mobilemenu ${isOpen ? 'activemobile' : ''}`}
        aria-hidden={!isOpen}
      >
        {renderLinks()}
        <li>
          <a
            className="mobile-resume-link"
            href="/Abhishek_Gupta_Resume.pdf"
            download="Abhishek_Gupta_Resume.pdf"
            onClick={closeMenu}
          >
            Download Resume
          </a>
        </li>
      </ul>
    </nav>
  )
}

export default Nav
