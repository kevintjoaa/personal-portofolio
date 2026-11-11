'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { certifications } from '@/data/portfolioData';

interface PricingProps {
  dark?: boolean;
}

export default function Pricing({ dark = false }: PricingProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const posRef = useRef<number>(0);
  const isInteractingRef = useRef<boolean>(false);
  const animationFrameRef = useRef<number | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Quadruple items to ensure seamless infinite looping and ample buffer in both directions
  const marqueeItems = [
    ...certifications,
    ...certifications,
    ...certifications,
    ...certifications,
  ];

  // Initialize and run continuous auto-scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    // Start in the middle section so manual left scroll is available immediately
    const singleSetWidth = el.scrollWidth / 4;
    el.scrollLeft = singleSetWidth;
    posRef.current = singleSetWidth;

    let lastTimestamp = performance.now();

    const animate = (timestamp: number) => {
      const elapsed = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      if (!isInteractingRef.current && scrollRef.current) {
        const currentEl = scrollRef.current;
        const setWidth = currentEl.scrollWidth / 4;

        // Smooth 40px/sec movement, frame-rate independent
        const delta = (40 * Math.min(elapsed, 100)) / 1000;
        posRef.current += delta;

        // Seamless wraparound
        if (posRef.current >= setWidth * 2.5) {
          posRef.current -= setWidth;
          currentEl.scrollLeft = posRef.current;
        } else if (posRef.current <= setWidth * 0.5) {
          posRef.current += setWidth;
          currentEl.scrollLeft = posRef.current;
        } else {
          currentEl.scrollLeft = posRef.current;
        }
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Manual scroll handler for Left and Right buttons
  const handleManualScroll = useCallback((direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;

    isInteractingRef.current = true;
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Shift by one card width + gap (330px + 24px on mobile, 370px + 24px on desktop)
    const cardStep = el.offsetWidth < 640 ? 354 : 394;
    const target = direction === 'left' ? el.scrollLeft - cardStep : el.scrollLeft + cardStep;

    el.scrollTo({
      left: target,
      behavior: 'smooth',
    });

    // Pause auto-scroll during and after manual scroll, then resume smoothly
    timeoutRef.current = setTimeout(() => {
      if (scrollRef.current) {
        const currentEl = scrollRef.current;
        const setWidth = currentEl.scrollWidth / 4;
        let currentPos = currentEl.scrollLeft;

        // Normalize if outside safe middle boundary
        if (currentPos >= setWidth * 2.5) {
          currentPos -= setWidth;
          currentEl.scrollLeft = currentPos;
        } else if (currentPos <= setWidth * 0.5) {
          currentPos += setWidth;
          currentEl.scrollLeft = currentPos;
        }
        posRef.current = currentPos;
      }
      isInteractingRef.current = false;
    }, 2200);
  }, []);

  return (
    <section id="certificates" className="pricing-section section-padding relative">
      {/* Anchor for backward compatibility with #pricing */}
      <span id="pricing" className="absolute -top-24 left-0" aria-hidden="true" />

      {/* Section Header with Corner Navigation Buttons */}
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="section-label">CERTIFICATIONS &amp; LICENSES</span>
            <h2 className="section-title">Professional Certifications</h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-3">
              Officially verified credentials across computer networking, IT literacy, graphic design, and language proficiency.
            </p>
          </div>

          {/* Corner manual navigation buttons */}
          <div className="flex items-center gap-3 self-end md:self-end">
            <button
              type="button"
              onClick={() => handleManualScroll('left')}
              className="cert-nav-btn"
              aria-label="Previous certificate"
              title="Geser ke kiri"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => handleManualScroll('right')}
              className="cert-nav-btn"
              aria-label="Next certificate"
              title="Geser ke kanan"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Slider Wrapper with Gradient Edges and Scrollable Track */}
      <div className="cert-slider-wrapper">
        {/* Soft edge gradient fades */}
        <div className="cert-gradient-left" aria-hidden="true" />
        <div className="cert-gradient-right" aria-hidden="true" />

        <div
          ref={scrollRef}
          className="cert-marquee-container"
          onMouseEnter={() => {
            isInteractingRef.current = true;
            if (scrollRef.current) {
              posRef.current = scrollRef.current.scrollLeft;
            }
          }}
          onMouseLeave={() => {
            if (scrollRef.current) {
              posRef.current = scrollRef.current.scrollLeft;
            }
            isInteractingRef.current = false;
          }}
          onTouchStart={() => {
            isInteractingRef.current = true;
            if (scrollRef.current) {
              posRef.current = scrollRef.current.scrollLeft;
            }
          }}
          onTouchEnd={() => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => {
              if (scrollRef.current) {
                posRef.current = scrollRef.current.scrollLeft;
              }
              isInteractingRef.current = false;
            }, 2000);
          }}
          onScroll={() => {
            if (isInteractingRef.current && scrollRef.current) {
              posRef.current = scrollRef.current.scrollLeft;
            }
          }}
        >
          <div className="cert-marquee-track">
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
      </div>

      <div className="container-custom">
        <div className="text-center mt-6">
          <p className="text-xs text-[var(--text-muted)] flex items-center justify-center gap-2">
            <span>💡</span>
            <span>Gunakan tombol panah di pojok atas atau geser secara manual. Arahkan kursor untuk menjeda putaran otomatis.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
