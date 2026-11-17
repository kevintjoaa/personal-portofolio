'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

interface NavbarProps {
  dark?: boolean;
}

export default function Navbar({ dark }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();

  // If dark prop is explicitly passed, respect it; otherwise use global theme state
  const effectiveDark = dark !== undefined ? dark : isDark;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const themeLabel = effectiveDark ? 'Light' : 'Dark';

  const navLinks = [
    { name: t('nav.home', 'Home'), href: effectiveDark ? '/home-dark' : '/' },
    { name: t('nav.services', 'Services'), href: '/service' },
    { name: t('nav.certificates', 'Certificates'), href: effectiveDark ? '/home-dark#certificates' : '/#certificates' },
    { name: t('nav.resume', 'Resume'), href: effectiveDark ? '/home-dark#resume' : '/#resume' },
    { name: t('nav.portfolio', 'Portfolio'), href: '/projects' },
    { name: t('nav.contact', 'Contact'), href: '/contact' },
  ];

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <Link href={effectiveDark ? '/home-dark' : '/'} className="navbar-logo">
          KevinTjoa
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar-nav">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right side actions */}
        <div className="navbar-actions">
          {/* Language Switcher */}
          <LanguageSwitcher />

          {/* Theme toggle button */}
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle-btn cursor-pointer"
            title={`Switch to ${themeLabel} mode`}
            aria-label={`Switch to ${themeLabel} mode`}
          >
            {effectiveDark ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41l-1.06-1.06zm1.06-12.37l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0zM7.05 18.36l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0z" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z" />
              </svg>
            )}
          </button>

          {/* Let's Talk button */}
          <Link href="/contact" className="navbar-cta-btn">
            {t('nav.lets_talk', "Let's Talk")}
          </Link>

          {/* Mobile hamburger button */}
          <button
            className="hamburger-btn"
            onClick={toggleMenu}
            aria-label={t('common.toggle_menu', 'Toggle menu')}
          >
            <span className={`hamburger-line ${menuOpen ? 'hamburger-line--top-open' : ''}`} />
            <span className={`hamburger-line ${menuOpen ? 'hamburger-line--mid-open' : ''}`} />
            <span className={`hamburger-line ${menuOpen ? 'hamburger-line--bot-open' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <div className="mobile-drawer">
          <ul className="mobile-nav-list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="mobile-nav-link"
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="btn-dark w-full h-12"
              >
                {t('nav.lets_talk', "Let's Talk")}
              </Link>
            </li>
            <li className="pt-3 border-t border-[var(--border-primary)] flex items-center justify-between">
              <span className="text-sm font-semibold text-[var(--text-secondary)]">Language</span>
              <LanguageSwitcher />
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
