'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

interface HeroProps {
  dark?: boolean;
}

export default function Hero({ dark = false }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const { t, tArray } = useLanguage();

  const roles = tArray('hero.roles', [
    'HR & IT Professional',
    'Full Stack Web Developer',
    'Talent Acquisition Specialist',
    'Graphic Designer',
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % (roles.length || 1));
    }, 3000);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section className="hero-section">
      <div className="container-custom hero-container">
        {/* Left Content */}
        <div className="hero-content">
          <h1 className="hero-title">
            {t('hero.greeting', "Hi! I'm")}{' '}
            <span className="hero-name">{t('hero.name', 'Kevin')}</span>
          </h1>

          <h2 className="hero-role">
            <span className="hero-role-badge">
              {roles[roleIndex % roles.length] || roles[0]}
            </span>
          </h2>

          <p className="hero-desc">
            {t(
              'hero.bio',
              'Informatics Engineering graduate from Universitas PGRI Madiun with hands-on experience in Full Stack Web Development at PT Industri Kereta Api (Persero) and recruitment & talent management through LUXO Management. Passionate about combining technology, people management, and digital solutions.'
            )}
          </p>

          <div className="hero-actions">
            <Link href="/contact" className="btn-dark hero-btn">
              <span>{t('hero.cta_hire', 'Hire Me Now')}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="hero-btn-icon">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>

            <div className="hero-socials">
              <a
                href="https://www.linkedin.com/in/kevin-tjoa-setiawan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hero-social-btn"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Right Media */}
        <div className="hero-media">
          <div className="hero-image-wrap">
            <div className="hero-image-frame">
              <Image
                src="/assets/foto-profil-2.jpg"
                alt="Kevin Setiawan - HR & IT Professional"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 480px"
              />
            </div>
            {/* Experience Badge */}
            <div className="hero-exp-badge">
              <span className="hero-exp-num">{t('hero.full_name', 'Kevin Setiawan')}</span>
              <span className="hero-exp-text">{t('hero.title', 'HR & IT Professional')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
