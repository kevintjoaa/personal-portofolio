import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './ContactPage.css'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    document.body.classList.remove('dark-mode')
    window.scrollTo(0, 0)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <div className="contact-page">
      <Navbar dark={false} />

      {/* Banner / Header */}
      <div className="page-header">
        <div className="container">
          <span className="section-label">GET IN TOUCH</span>
          <h1 className="page-header__title">Contact Us</h1>
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span className="breadcrumbs__sep">/</span>
            <span className="breadcrumbs__current">Contact</span>
          </div>
        </div>
      </div>

      <div className="contact-page__content section">
        <div className="container">
          <div className="contact-page__grid">
            {/* Info Column */}
            <div className="contact-page__info">
              <span className="section-label">CONTACT INFO</span>
              <h2 className="section-title">Let's Work Together!</h2>
              <p className="contact-page__info-desc">
                Have a new project idea or just want to have a chat? Feel free to reach out. I am available for freelance work and full-time inquiries.
              </p>

              <div className="contact-cards">
                <div className="contact-info-card">
                  <div className="contact-info-card__icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="contact-info-card__title">Address</h4>
                    <p className="contact-info-card__text">123 Business Ave, New York, NY 10001</p>
                  </div>
                </div>

                <div className="contact-info-card">
                  <div className="contact-info-card__icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.59 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l1.09-.09a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="contact-info-card__title">Phone</h4>
                    <p className="contact-info-card__text">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="contact-info-card">
                  <div className="contact-info-card__icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="contact-info-card__title">Email</h4>
                    <p className="contact-info-card__text">hello@dalton.design</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="contact-page__form-wrapper">
              <div className="faq-contact__watermark">CONTACT ME</div>
              <h3 className="contact-page__form-title">Send A Message</h3>

              {submitted ? (
                <div className="faq-contact__success">
                  Thank you! Your message has been sent successfully.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="faq-contact__form">
                  <div className="form-group">
                    <input type="text" required placeholder="Your Name *" className="form-control" />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <input type="email" required placeholder="Your Email *" className="form-control" />
                    </div>
                    <div className="form-group">
                      <input type="tel" placeholder="Phone Number" className="form-control" />
                    </div>
                  </div>
                  <div className="form-group">
                    <input type="text" placeholder="Subject" className="form-control" />
                  </div>
                  <div className="form-group">
                    <textarea required rows={5} placeholder="Your Message *" className="form-control" />
                  </div>
                  <button type="submit" className="btn-dark contact-page__submit">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer dark={false} />
    </div>
  )
}
