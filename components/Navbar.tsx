'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavbarProps {
  dark?: boolean;
}

export default function Navbar({ dark = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const themeLink = dark ? '/' : '/home-dark';
  const themeLabel = dark ? 'Light' : 'Dark';

  const navLinks = [
    { name: 'Home', href: dark ? '/home-dark' : '/' },
    { name: 'Services', href: '/service' },
    { name: 'Portfolio', href: '/projects' },
    { name: 'Resume', href: dark ? '/home-dark#resume' : '/#resume' },
    { name: 'Pricing', href: dark ? '/home-dark#pricing' : '/#pricing' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-[86px] flex items-center transition-all duration-300 ${
        dark ? 'bg-[#242424]/85 text-white' : 'bg-white/85 text-[#04000b]'
      } backdrop-blur-md ${scrolled ? 'shadow-[0_2px_20px_rgba(0,0,0,0.1)]' : ''}`}
    >
      <div className="max-w-[1296px] mx-auto px-5 w-full flex items-center justify-between gap-10">
        {/* Logo */}
        <Link href={dark ? '/home-dark' : '/'} className="shrink-0">
          <span className="text-[28px] font-bold tracking-tight">Antux</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-[15px] font-semibold uppercase tracking-wider transition-colors duration-200 hover:text-brand-accent ${
                  isActive ? 'text-brand-accent' : dark ? 'text-white' : 'text-brand-gray'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-4 shrink-0">
          {/* Theme toggle */}
          <Link
            href={themeLink}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:text-brand-accent ${
              dark ? 'text-white' : 'text-brand-gray'
            }`}
            title={`Switch to ${themeLabel} mode`}
          >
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
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center bg-brand-dark text-white text-[16px] font-semibold rounded-full px-7 h-[48px] hover:opacity-85 transition-opacity whitespace-nowrap"
          >
            Let's Talk
          </Link>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col justify-center gap-1.5 p-2 cursor-pointer"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-[2px] transition-all duration-300 ${
                dark ? 'bg-white' : 'bg-brand-main'
              } ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
            />
            <span
              className={`block w-6 h-[2px] transition-all duration-300 ${
                dark ? 'bg-white' : 'bg-brand-main'
              } ${menuOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`block w-6 h-[2px] transition-all duration-300 ${
                dark ? 'bg-white' : 'bg-brand-main'
              } ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          className={`lg:hidden fixed top-[86px] left-0 right-0 p-6 shadow-xl z-50 ${
            dark ? 'bg-[#1a1a1a] text-white' : 'bg-white text-brand-main'
          }`}
        >
          <ul className="flex flex-col gap-4 list-none p-0 m-0">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block text-base font-semibold uppercase py-2 border-b transition-colors ${
                    dark ? 'border-[#333] hover:text-brand-accent' : 'border-gray-100 hover:text-brand-accent'
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="w-full inline-flex items-center justify-center bg-brand-dark text-white text-[16px] font-semibold rounded-full h-[48px]"
              >
                Let's Talk
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
