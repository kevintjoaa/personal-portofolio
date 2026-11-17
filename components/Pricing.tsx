'use client';

import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { getLocalizedCertifications, Certification } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';
import CertificateModal from './CertificateModal';

interface PricingProps {
  dark?: boolean;
}

export default function Pricing({ dark = false }: PricingProps) {
  const { language, t } = useLanguage();
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const posRef = useRef<number>(0);
  const isInteractingRef = useRef<boolean>(false);
  const animationFrameRef = useRef<number | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const certList = useMemo(() => getLocalizedCertifications(language), [language]);

  // Quadruple items to ensure seamless infinite looping and ample buffer in both directions
  const marqueeItems = useMemo(
    () => [...certList, ...certList, ...certList, ...certList],
    [certList]
  );

  // Initialize and run continuous auto-scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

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
  }, [certList]);

  // Manual scroll handler for Left and Right buttons
  const handleManualScroll = useCallback((direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;

    isInteractingRef.current = true;
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    const cardStep = el.offsetWidth < 640 ? 354 : 394;
    const target = direction === 'left' ? el.scrollLeft - cardStep : el.scrollLeft + cardStep;

    el.scrollTo({
      left: target,
      behavior: 'smooth',
    });

    timeoutRef.current = setTimeout(() => {
      if (scrollRef.current) {
        const currentEl = scrollRef.current;
        const setWidth = currentEl.scrollWidth / 4;
        let currentPos = currentEl.scrollLeft;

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

  const handleOpenModal = useCallback((cert: Certification) => {
    isInteractingRef.current = true;
    setSelectedCert(cert);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedCert(null);
    if (scrollRef.current) {
      posRef.current = scrollRef.current.scrollLeft;
    }
    isInteractingRef.current = false;
  }, []);

  return (
    <section id="certificates" className="pricing-section section-padding relative">
      <span id="pricing" className="absolute -top-24 left-0" aria-hidden="true" />

      {/* Centered Section Header */}
      <div className="container-custom">
        <div className="pricing-header">
          <span className="section-label">
            {t('certifications.label', 'CERTIFICATIONS & LICENSES')}
          </span>
          <h2 className="section-title">
            {t('certifications.title', 'Professional Certifications')}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-3">
            {t(
              'certifications.desc',
              'Officially verified credentials across computer networking, IT literacy, graphic design, and language proficiency.'
            )}
          </p>
        </div>
      </div>

      {/* Slider Wrapper with Vertically Centered Side Navigation Buttons */}
      <div className="cert-slider-wrapper">
        <div className="cert-gradient-left" aria-hidden="true" />
        <div className="cert-gradient-right" aria-hidden="true" />

        {/* Left Side Button */}
        <button
          type="button"
          onClick={() => handleManualScroll('left')}
          className="cert-side-btn cert-side-btn--left"
          aria-label={t('certifications.prev_btn', 'Previous certificate')}
          title={t('certifications.prev_title', 'Scroll to left')}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        {/* Right Side Button */}
        <button
          type="button"
          onClick={() => handleManualScroll('right')}
          className="cert-side-btn cert-side-btn--right"
          aria-label={t('certifications.next_btn', 'Next certificate')}
          title={t('certifications.next_title', 'Scroll to right')}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>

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
            if (!selectedCert) {
              if (scrollRef.current) {
                posRef.current = scrollRef.current.scrollLeft;
              }
              isInteractingRef.current = false;
            }
          }}
          onTouchStart={() => {
            isInteractingRef.current = true;
            if (scrollRef.current) {
              posRef.current = scrollRef.current.scrollLeft;
            }
          }}
          onTouchEnd={() => {
            if (!selectedCert) {
              if (timeoutRef.current) clearTimeout(timeoutRef.current);
              timeoutRef.current = setTimeout(() => {
                if (scrollRef.current) {
                  posRef.current = scrollRef.current.scrollLeft;
                }
                isInteractingRef.current = false;
              }, 2000);
            }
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
                  {/* Category Badge & Date */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--color-accent-bg)] text-[var(--color-accent)]">
                      {cert.category || t('certificate_modal.category', 'Certification')}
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

                  {cert.credentialId && (
                    <div className="text-xs font-mono px-2.5 py-1 rounded bg-[var(--bg-secondary)] text-[var(--text-muted)] w-fit mb-2">
                      ID: {cert.credentialId}
                    </div>
                  )}
                </div>

                {/* Action Button: Opens Certificate PDF Modal */}
                <div>
                  <button
                    type="button"
                    onClick={() => handleOpenModal(cert)}
                    disabled={!cert.fileUrl}
                    className="cert-btn btn-dark"
                    title={cert.fileUrl ? `${t('certifications.view_btn', 'View Certificate')}: ${cert.name}` : t('certificate_modal.empty_title', 'Certificate File Not Uploaded')}
                  >
                    <span>{t('certifications.view_btn', 'View Certificate')}</span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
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
            <span>
              {t(
                'certifications.tip',
                'Use arrow buttons on the left/right or scroll manually. Click "View Certificate" to inspect the official PDF document directly on this page.'
              )}
            </span>
          </p>
        </div>
      </div>

      {/* PDF Certificate Preview Modal */}
      <CertificateModal
        isOpen={Boolean(selectedCert)}
        onClose={handleCloseModal}
        title={selectedCert?.name || ''}
        issuer={selectedCert?.issuer || ''}
        date={selectedCert?.date || ''}
        pdfUrl={selectedCert?.fileUrl}
        category={selectedCert?.category}
        credentialId={selectedCert?.credentialId}
      />
    </section>
  );
}
