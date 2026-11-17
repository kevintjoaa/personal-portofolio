'use client';

import { useState } from 'react';
import { getLocalizedFaqs } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface FAQContactProps {
  dark?: boolean;
}

export default function FAQContact({ dark = false }: FAQContactProps) {
  const { language, t } = useLanguage();
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const faqs = getLocalizedFaqs(language);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <section id="contact-section" className="faq-contact-section section-padding">
      <div className="container-custom">
        <div className="faq-contact-card">
          {/* FAQ Left Column */}
          <div className="faq-col">
            <span className="section-label">
              {t('faq_contact.faq_label', 'FAQ')}
            </span>
            <h2 className="section-title">
              {t('faq_contact.faq_title', 'Frequently Asked Questions')}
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

          {/* Direct Contact Right Column */}
          <div className="contact-col">
            <span className="section-label mb-2">
              {t('faq_contact.contact_label', 'Get in Touch')}
            </span>

            <h3 className="contact-form-title">
              {t('faq_contact.contact_title', "Let's Work Together.")}
            </h3>

            <p className="contact-form-desc">
              {t(
                'faq_contact.contact_desc',
                'Have a project in mind or an opportunity to discuss? Feel free to reach out through any of the channels below.'
              )}
            </p>

            {/* Direct Contact Options */}
            <div className="direct-contact-list">
              {/* WhatsApp */}
              <a
                href="https://wa.me/6281234300812"
                target="_blank"
                rel="noopener noreferrer"
                className="direct-contact-card"
                aria-label="WhatsApp: Chat with me directly"
              >
                <div className="direct-contact-icon direct-contact-icon--whatsapp">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.11 6.84C8.95 6.84 8.7 6.9 8.5 7.12C8.28 7.34 7.69 7.9 7.69 9.03C7.69 10.17 8.52 11.26 8.63 11.41C8.75 11.57 10.23 13.86 12.5 14.84C14.39 15.65 14.77 15.49 15.19 15.45C15.6 15.41 16.53 14.9 16.72 14.36C16.92 13.82 16.92 13.36 16.86 13.26C16.8 13.16 16.64 13.1 16.39 12.98C16.14 12.85 14.93 12.26 14.7 12.18C14.48 12.09 14.31 12.05 14.15 12.3C13.98 12.55 13.51 13.1 13.37 13.26C13.23 13.43 13.08 13.45 12.83 13.33C12.59 13.2 11.79 12.94 10.84 12.09C10.1 11.43 9.6 10.62 9.46 10.37C9.31 10.12 9.44 9.99 9.57 9.86C9.68 9.75 9.82 9.56 9.95 9.42C10.07 9.27 10.12 9.17 10.2 9.01C10.28 8.84 10.24 8.7 10.18 8.58C10.12 8.45 9.65 7.26 9.44 6.8C9.25 6.35 9.05 6.41 8.9 6.41L8.5 6.41C8.5 6.41 9.11 6.84 9.11 6.84Z" />
                  </svg>
                </div>
                <div className="direct-contact-content">
                  <span className="direct-contact-label">WhatsApp</span>
                  <span className="direct-contact-desc">
                    {t('faq_contact.whatsapp_desc', 'Chat with me directly')}
                  </span>
                </div>
                <div className="direct-contact-action">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:kevinsetiawan124@gmail.com"
                className="direct-contact-card"
                aria-label="Email: Send me an email"
              >
                <div className="direct-contact-icon direct-contact-icon--email">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div className="direct-contact-content">
                  <span className="direct-contact-label">Email</span>
                  <span className="direct-contact-desc">
                    {t('faq_contact.email_desc', 'Send me an email')}
                  </span>
                </div>
                <div className="direct-contact-action">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/kevin-tjoa-setiawan/"
                target="_blank"
                rel="noopener noreferrer"
                className="direct-contact-card"
                aria-label="LinkedIn: Connect professionally"
              >
                <div className="direct-contact-icon direct-contact-icon--linkedin">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </div>
                <div className="direct-contact-content">
                  <span className="direct-contact-label">LinkedIn</span>
                  <span className="direct-contact-desc">
                    {t('faq_contact.linkedin_desc', 'Connect professionally')}
                  </span>
                </div>
                <div className="direct-contact-action">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </a>
            </div>

            {/* Availability Note */}
            <div className="direct-contact-status">
              <span className="status-indicator-dot">
                <span className="status-indicator-ping" />
              </span>
              <span className="direct-contact-status-text">
                {t(
                  'faq_contact.availability',
                  'Available for professional opportunities and collaborations.'
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

