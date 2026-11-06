import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import './Navbar.css'

interface NavbarProps {
  dark?: boolean;
}

export default function Navbar({ dark = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  const toggleMenu = () => setMenuOpen(prev => !prev)

  const themeLink = dark ? '/' : '/home-dark'
  const themeLabel = dark ? 'Light' : 'Dark'

  return (
    <header className={`navbar ${dark ? 'navbar--dark' : 'navbar--light'} ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__container">
        {/* Logo */}
        <Link to={dark ? '/home-dark' : '/'} className="navbar__logo">
          <span className="navbar__logo-text">Antux</span>
        </Link>

        {/* Desktop Nav */}
        <nav className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`}>
          <ul className="navbar__menu">
            <li>
              <NavLink to="/" end className={({ isActive }) => isActive && !dark ? 'active' : ''}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/service">Services</NavLink>
            </li>
            <li>
              <NavLink to="/projects">Portfolio</NavLink>
            </li>
            <li>
              <a href={dark ? '/home-dark#resume' : '/#resume'}>Resume</a>
            </li>
            <li>
              <a href={dark ? '/home-dark#pricing' : '/#pricing'}>Pricing</a>
            </li>
            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>
          </ul>
        </nav>

        {/* Right side */}
        <div className="navbar__right">
          {/* Theme toggle */}
          <Link to={themeLink} className="navbar__theme-toggle" title={`Switch to ${themeLabel} mode`}>
            {dark ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41l-1.06-1.06zm1.06-12.37l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0zM7.05 18.36l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0z"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z"/>
              </svg>
            )}
          </Link>

          {/* Let's Talk button */}
          <Link to="/contact" className="navbar__cta">
            Let's Talk
          </Link>

          {/* Mobile hamburger */}
          <button className="navbar__hamburger" onClick={toggleMenu} aria-label="Toggle menu">
            <span className={menuOpen ? 'bar bar--open' : 'bar'}></span>
            <span className={menuOpen ? 'bar bar--open' : 'bar'}></span>
            <span className={menuOpen ? 'bar bar--open' : 'bar'}></span>
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="navbar__mobile-menu">
          <ul className="navbar__mobile-list">
            <li><NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink></li>
            <li><NavLink to="/service" onClick={() => setMenuOpen(false)}>Services</NavLink></li>
            <li><NavLink to="/projects" onClick={() => setMenuOpen(false)}>Portfolio</NavLink></li>
            <li><a href="/#resume" onClick={() => setMenuOpen(false)}>Resume</a></li>
            <li><a href="/#pricing" onClick={() => setMenuOpen(false)}>Pricing</a></li>
            <li><NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink></li>
          </ul>
        </div>
      )}
    </header>
  )
}

