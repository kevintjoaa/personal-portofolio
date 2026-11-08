'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface HeroProps {
  dark?: boolean;
}

const roles = ['UI/UX Designer', 'Web Developer', 'Product Designer'];

export default function Hero({ dark = false }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section">
      <div className="container-custom hero-container">
        {/* Left Content */}
        <div className="hero-content">
          <h1 className="hero-title">
            Hey I'm <span className="hero-name">Dalton</span>
          </h1>

          <h2 className="hero-role">
            I am a <span className="hero-role-badge">{roles[roleIndex]}</span>
          </h2>

          <p className="hero-desc">
            We craft digital experiences that combine modern aesthetic design with scalable, high-performance architecture. Transforming your complex ideas into seamless user interfaces.
          </p>

          <div className="hero-actions">
            <Link href="/contact" className="btn-dark hero-btn">
              <span>Hire Me Now</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="hero-btn-icon">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>

            <div className="hero-socials">
              <a href="#" aria-label="Facebook" className="hero-social-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="hero-social-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              <a href="#" aria-label="Dribbble" className="hero-social-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/>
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
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80"
                alt="Dalton Portfolio Hero"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 480px"
              />
            </div>
            {/* Experience Badge */}
            <div className="hero-exp-badge">
              <span className="hero-exp-num">12+</span>
              <span className="hero-exp-text">Years of Experience</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
