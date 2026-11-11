'use client';

import { useState } from 'react';
import { faqs } from '@/data/portfolioData';

interface FAQContactProps {
  dark?: boolean;
}

export default function FAQContact({ dark = false }: FAQContactProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact-section" className="faq-contact-section section-padding">
      <div className="container-custom">
        <div className="faq-contact-card">
          {/* FAQ Left Column */}
          <div className="faq-col">
            <span className="section-label">FAQ</span>
            <h2 className="section-title">
              Frequently Asked Questions
            </h2>

            <div className="faq-list">
              {faqs.map((faq, index) => {
                const isOpen = activeFaq === index;
                return (
                  <div
                    key={faq.id}
                    className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
                  >
                    <button
                      className="faq-item-btn"
                      onClick={() => toggleFaq(index)}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.question}</span>
                      <span className="faq-item-icon">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="faq-item-answer">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contact Right Column */}
          <div className="contact-col">
            <div className="watermark-heading">
              CONTACT ME
            </div>

            <h3 className="contact-form-title">
              Let's Work Together!
            </h3>

            <p className="contact-form-desc">
              Feel free to reach out for professional opportunities, collaborations, or any inquiries. I will get back to you as soon as possible.
            </p>

            {submitted ? (
              <div className="form-success-alert">
                Thank you! Your message has been sent successfully.
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    className="form-input"
                  />
                </div>

                <div className="form-row">
                  <div>
                    <input
                      type="email"
                      required
                      placeholder="Your Email *"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <textarea
                    required
                    rows={4}
                    placeholder="Your Message *"
                    className="form-textarea"
                  ></textarea>
                </div>

                <button type="submit" className="btn-dark" style={{ marginTop: '8px' }}>
                  <span>Get In Touch</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginLeft: '10px' }}>
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
