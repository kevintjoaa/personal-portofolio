'use client';

import { useState } from 'react';
import { testimonials } from '@/data/portfolioData';

interface TestimonialsProps {
  dark?: boolean;
}

export default function Testimonials({ dark = false }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <section id="testimonials" className="testimonials-section section-padding">
      <div className="container-custom">
        <div className="testimonials-header">
          <span className="section-label">TESTIMONIALS</span>
          <h2 className="section-title">Clients Testimonials</h2>
        </div>

        <div className="testimonials-card">
          {/* Rating Header */}
          <div className="rating-box">
            <div className="rating-stars">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#ffae00">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
            </div>
            <span className="rating-score">
              {current.rating} / {current.reviews} Reviews
            </span>
          </div>

          {/* Quote */}
          <p className="testimonial-quote">
            "{current.quote}"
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

            <div className="testimonial-controls">
              <button
                onClick={handlePrev}
                className="testimonial-nav-btn"
                aria-label="Previous Testimonial"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M19 12H5M12 19l-7-7 7-7"/>
                </svg>
              </button>
              <button
                onClick={handleNext}
                className="testimonial-nav-btn"
                aria-label="Next Testimonial"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
