import { useState } from 'react'
import { faqs } from '../data/portfolioData'
import './FAQContact.css'

interface FAQContactProps {
  dark?: boolean;
}

export default function FAQContact({ dark = false }: FAQContactProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(0)
  const [submitted, setSubmitted] = useState(false)

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section className={`faq-contact section ${dark ? 'faq-contact--dark' : ''}`} id="contact-section">
      <div className="container">
        <div className="faq-contact__wrapper">
          {/* FAQ Left Column */}
          <div className="faq-contact__faq-col">
            <span className="section-label">FAQ</span>
            <h2 className="faq-contact__title">Frequently Asked Questions</h2>

            <div className="faq-list">
              {faqs.map((faq, index) => {
                const isOpen = activeFaq === index
                return (
                  <div key={faq.id} className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
                    <button
                      className="faq-item__header"
                      onClick={() => toggleFaq(index)}
                      aria-expanded={isOpen}
                    >
                      <span className="faq-item__question">{faq.question}</span>
                      <span className="faq-item__icon">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && (
                      <div className="faq-item__body">
                        <p className="faq-item__answer">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Contact Right Column */}
          <div className="faq-contact__contact-col">
            <div className="faq-contact__watermark">CONTACT ME</div>
            <h3 className="faq-contact__form-title">Let's Work Together!</h3>
            <p className="faq-contact__form-desc">
              Have a project in mind or want to collaborate? Send me a message and I'll get back to you within 24 hours.
            </p>

            {submitted ? (
              <div className="faq-contact__success">
                Thank you! Your message has been sent successfully.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="faq-contact__form">
                <div className="form-group">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    className="form-control"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <input
                      type="email"
                      required
                      placeholder="Your Email *"
                      className="form-control"
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      className="form-control"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <textarea
                    required
                    rows={4}
                    placeholder="Your Message *"
                    className="form-control"
                  ></textarea>
                </div>

                <button type="submit" className="btn-dark faq-contact__submit">
                  Get In Touch
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
