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
    <section id="testimonials" className={`section-padding transition-colors duration-300 ${dark ? 'bg-[#120f12]' : 'bg-[#ecf0f3]'}`}>
      <div className="container-custom">
        <div className="text-center max-w-[600px] mx-auto mb-12 sm:mb-16">
          <span className="section-label">TESTIMONIALS</span>
          <h2 className="section-title">Clients Testimonials</h2>
        </div>

        <div
          className={`max-w-[880px] mx-auto p-8 sm:p-12 lg:p-16 rounded-[30px] shadow-[0_0_9px_rgba(109,117,143,0.05)] ${
            dark ? 'bg-[#1a1a1a]' : 'bg-white'
          }`}
        >
          {/* Rating Header */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#ffae00">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
            </div>
            <span className={`text-[15px] font-semibold ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
              {current.rating} / {current.reviews} Reviews
            </span>
          </div>

          {/* Quote */}
          <p className={`text-xl sm:text-2xl lg:text-[26px] leading-relaxed mb-10 font-normal ${dark ? 'text-white' : 'text-brand-main'}`}>
            "{current.quote}"
          </p>

          {/* Footer Card */}
          <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 pt-8 border-t ${dark ? 'border-[#2e2e2e]' : 'border-[#ebebeb]'}`}>
            <div>
              <h4 className={`text-xl sm:text-2xl font-semibold mb-1 ${dark ? 'text-white' : 'text-brand-main'}`}>
                {current.name}
              </h4>
              <span className="text-[15px] text-brand-accent font-medium">
                {current.role}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 hover:bg-brand-accent hover:text-white hover:scale-105 cursor-pointer ${
                  dark ? 'bg-[#242424] text-white' : 'bg-[#f3f4f6] text-brand-main'
                }`}
                aria-label="Previous Testimonial"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M19 12H5M12 19l-7-7 7-7"/>
                </svg>
              </button>
              <button
                onClick={handleNext}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 hover:bg-brand-accent hover:text-white hover:scale-105 cursor-pointer ${
                  dark ? 'bg-[#242424] text-white' : 'bg-[#f3f4f6] text-brand-main'
                }`}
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
