'use client';

import { useState } from 'react';
import { certifications } from '@/data/portfolioData';

interface PricingProps {
  dark?: boolean;
}

export default function Pricing({ dark = false }: PricingProps) {
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate items to ensure seamless infinite looping animation
  const marqueeItems = [...certifications, ...certifications];

  return (
    <section id="certificates" className="pricing-section section-padding relative">
      {/* Anchor for backward compatibility with #pricing */}
      <span id="pricing" className="absolute -top-24 left-0" aria-hidden="true" />

      <div className="container-custom">
        <div className="pricing-header">
          <span className="section-label">CERTIFICATIONS &amp; LICENSES</span>
          <h2 className="section-title">Professional Certifications</h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-3">
            Officially verified credentials across computer networking, IT literacy, graphic design, and language proficiency.
          </p>
        </div>
      </div>

      {/* Continuous Scrolling Marquee Slider */}
      <div
        className="cert-marquee-container"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className="cert-marquee-track"
          style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
        >
          {marqueeItems.map((cert, index) => (
            <div
              key={`${cert.id}-${index}`}
              className="cert-scroll-card group"
            >
              <div>
                {/* Header: Category Badge & Date */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--color-accent-bg)] text-[var(--color-accent)]">
                    {cert.category || 'Certification'}
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-muted)]">
                    {cert.date}
                  </span>
                </div>

                {/* Certificate Icon & Title */}
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-bg)] text-[var(--color-accent)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="8" r="7" />
                      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--color-accent)] transition-colors leading-snug">
                      {cert.name}
                    </h3>
                  </div>
                </div>

                {/* Issuer */}
                <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)] mb-4 pl-1">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 text-[var(--color-accent)]">
                    <path d="M3 21h18M5 21V7l8-4v18M13 21V3l6 3v15" />
                  </svg>
                  <span>{cert.issuer}</span>
                </div>

                {/* Credential Code */}
                {cert.credentialId && (
                  <div className="text-xs font-mono px-2.5 py-1 rounded bg-[var(--bg-secondary)] text-[var(--text-muted)] w-fit mb-2">
                    ID: {cert.credentialId}
                  </div>
                )}
              </div>

              {/* Action Button linking to certificate file */}
              <div>
                <a
                  href={cert.fileUrl && cert.fileUrl !== '#' ? cert.fileUrl : '#'}
                  target={cert.fileUrl && cert.fileUrl !== '#' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="cert-btn btn-dark"
                  onClick={(e) => {
                    if (!cert.fileUrl || cert.fileUrl === '#') {
                      e.preventDefault();
                      alert(`File sertifikat "${cert.name}" dapat dikonfigurasi pada portfolioData.ts dengan menambahkan path file atau URL.`);
                    }
                  }}
                  title={`Lihat file sertifikat: ${cert.name}`}
                >
                  <span>View Certificate</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container-custom">
        <div className="text-center mt-6">
          <p className="text-xs text-[var(--text-muted)] flex items-center justify-center gap-2">
            <span>💡</span>
            <span>Arahkan kursor (hover) pada sertifikat untuk menjeda perputaran otomatis. Tombol sertifikat siap diarahkan ke file PDF atau link kredensial Anda.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
