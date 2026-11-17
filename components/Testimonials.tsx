'use client';

import { useState } from 'react';
import { getLocalizedTestimonials } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface TestimonialsProps {
  dark?: boolean;
}

export default function Testimonials({ dark = false }: TestimonialsProps) {
  const { language, t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = getLocalizedTestimonials(language);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex] || testimonials[0];

  return (
    <section id="testimonials" className="testimonials-section section-padding">
      <div className="container-custom">
        <div className="testimonials-header">
          <span className="section-label">
            {t('testimonials.label', 'HIGHLIGHTS')}
          </span>
          <h2 className="section-title">
            {t('testimonials.title', 'Professional Highlights')}
          </h2>
        </div>

        <div className="testimonials-card">
          {/* Milestone indicator */}
          <div className="rating-box">
            <div className="flex items-center gap-1.5 text-[var(--color-accent)] font-semibold text-sm">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <span>{t('testimonials.key_impact', 'KEY IMPACT')}</span>
            </div>
            <span className="rating-score">
              {t('testimonials.milestone', 'Milestone')} {currentIndex + 1} {t('testimonials.of', 'of')}{' '}
              {testimonials.length}
            </span>
          </div>

          {/* Narrative */}
          <p className="testimonial-quote">
            {current.quote}
          </p>

          {/* Footer Card */}
          <div className="testimonial-footer">
            <div className="testimonial-author">
              <h4 className="testimonial-name">
                {current.name}
              </h4>
              <span className="testimonial-role">
                {current.role}
              </span>
            </div>

            {/* Carousel Buttons */}
            <div className="testimonial-controls">
              <button
                type="button"
                onClick={handlePrev}
                className="testimonial-nav-btn"
                aria-label="Previous highlight"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="testimonial-nav-btn"
                aria-label="Next highlight"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
