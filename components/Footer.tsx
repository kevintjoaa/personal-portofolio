'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

interface FooterProps {
  dark?: boolean;
}

export default function Footer({ dark = false }: FooterProps) {
  const { language, t } = useLanguage();

  return (
    <footer className="footer-section">
      <div className="container-custom">
        <div className="footer-grid">
          {/* Col 1 - About */}
          <div>
            <div className="footer-logo">Kevin Tjoa</div>
            <p className="footer-desc">
              {t(
                'footer.desc',
                'HR & IT Professional based in Madiun, East Java, Indonesia. Combining technology, people management, and digital solutions.'
              )}
            </p>
            <div className="footer-socials">
              <a
                href="https://www.linkedin.com/in/kevin-tjoa-setiawan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="footer-social-btn"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2 - Quick Links */}
          <div>
            <h3 className="footer-heading">
              {t('footer.quick_links', 'Quick Links')}
            </h3>
            <ul className="footer-links-list">
              <li>
                <Link href="/" className="footer-link">
                  {t('nav.home', 'Home')}
                </Link>
              </li>
              <li>
                <Link href="/service" className="footer-link">
                  {t('nav.services', 'Services')}
                </Link>
              </li>
              <li>
                <Link href="/projects" className="footer-link">
                  {t('nav.portfolio', 'Portfolio')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="footer-link">
                  {t('nav.contact', 'Contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 - Services */}
          <div>
            <h3 className="footer-heading">
              {t('footer.services', 'Services')}
            </h3>
            <ul className="footer-links-list">
              <li>
                <Link href="/service" className="footer-link">
                  {language === 'id'
                    ? 'Human Resources & Manajemen Talenta'
                    : 'Human Resources & Talent Management'}
                </Link>
              </li>
              <li>
                <Link href="/service" className="footer-link">
                  {language === 'id'
                    ? 'Pengembangan Web Full Stack'
                    : 'Full Stack Web Development'}
                </Link>
              </li>
              <li>
                <Link href="/service" className="footer-link">
                  {language === 'id'
                    ? 'Desain Grafis & Multimedia'
                    : 'Graphic Design & Multimedia'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4 - Contact Info */}
          <div>
            <h3 className="footer-heading">
              {t('footer.contact', 'Contact')}
            </h3>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="footer-contact-icon">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  {language === 'id'
                    ? 'Madiun, Jawa Timur, Indonesia'
                    : 'Madiun, East Java, Indonesia'}
                </span>
              </li>
              <li className="footer-contact-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="footer-contact-icon">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.59 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l1.09-.09a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>+62 812-3430-0812</span>
              </li>
              <li className="footer-contact-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="footer-contact-icon">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span>kevinsetiawan124@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} Kevin Tjoa. {t('common.all_rights_reserved', 'All rights reserved.')}
          </p>
        </div>
      </div>
    </footer>
  );
}
