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
  const [submitted, setSubmitted] = useState(false);

  const faqs = getLocalizedFaqs(language);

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

          {/* Contact Right Column */}
          <div className="contact-col">
            <div className="watermark-heading">
              {t('faq_contact.contact_label', 'CONTACT ME')}
            </div>

            <h3 className="contact-form-title">
              {t('faq_contact.contact_title', "Let's Work Together!")}
            </h3>

            <p className="contact-form-desc">
              {t(
                'faq_contact.contact_desc',
                'Feel free to reach out for professional opportunities, collaborations, or any inquiries. I will get back to you as soon as possible.'
              )}
            </p>

            {submitted ? (
              <div className="form-success-alert">
                {t(
                  'faq_contact.success_alert',
                  'Thank you! Your message has been sent successfully.'
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    required
                    placeholder={t('faq_contact.name_placeholder', 'Your Name *')}
                    className="form-input"
                  />
                </div>

                <div className="form-row">
                  <div>
                    <input
                      type="email"
                      required
                      placeholder={t('faq_contact.email_placeholder', 'Your Email *')}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder={t('faq_contact.phone_placeholder', 'Phone Number')}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <textarea
                    required
                    rows={4}
                    placeholder={t('faq_contact.message_placeholder', 'Your Message *')}
                    className="form-textarea"
                  ></textarea>
                </div>

                <button type="submit" className="btn-dark" style={{ marginTop: '8px' }}>
                  <span>{t('faq_contact.submit_btn', 'Get In Touch')}</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginLeft: '10px' }}>
                    <path d="M5 12h14M12 5l7 7-7 7" />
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
