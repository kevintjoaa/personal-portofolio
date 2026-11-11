'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div>
      <Navbar />

      {/* Page Header / Breadcrumbs */}
      <div className="page-header">
        <div className="container-custom">
          <span className="section-label">GET IN TOUCH</span>
          <h1 className="section-title">
            Contact Us
          </h1>
          <div className="breadcrumbs">
            <Link href="/" className="footer-link">
              Home
            </Link>
            <span className="breadcrumbs-sep">/</span>
            <span className="breadcrumbs-current">Contact</span>
          </div>
        </div>
      </div>

      {/* Contact Content Section */}
      <div className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Info Column */}
            <div className="lg:col-span-5">
              <span className="section-label">CONTACT INFO</span>
              <h2 className="section-title">Let's Work Together!</h2>
              <p className="about-desc mb-10">
                Feel free to reach out for professional opportunities in Human Resources, Full Stack Web Development, and Graphic Design. I will get back to you as soon as possible.
              </p>

              <div className="contact-cards-list">
                <div className="contact-card-item">
                  <div className="contact-card-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="contact-card-label">
                      Location
                    </h4>
                    <p className="contact-card-value">
                      Madiun, East Java, Indonesia
                    </p>
                  </div>
                </div>

                <div className="contact-card-item">
                  <div className="contact-card-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.59 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l1.09-.09a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="contact-card-label">
                      Phone
                    </h4>
                    <p className="contact-card-value">
                      +62 812-3430-0812
                    </p>
                  </div>
                </div>

                <div className="contact-card-item">
                  <div className="contact-card-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="contact-card-label">
                      Email
                    </h4>
                    <p className="contact-card-value">
                      kevinsetiawan124@gmail.com
                    </p>
                  </div>
                </div>

                <div className="contact-card-item">
                  <div className="contact-card-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="contact-card-label">
                      LinkedIn
                    </h4>
                    <a
                      href="https://www.linkedin.com/in/kevin-tjoa-setiawan"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-card-value text-[var(--color-accent)] hover:underline"
                    >
                      kevin-tjoa-setiawan
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7 contact-form-panel">
              <div className="watermark-heading">
                CONTACT ME
              </div>
              <h3 className="contact-form-title">
                Send A Message
              </h3>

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
                    <input
                      type="text"
                      placeholder="Subject"
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <textarea
                      required
                      rows={5}
                      placeholder="Your Message *"
                      className="form-textarea"
                    ></textarea>
                  </div>
                  <button type="submit" className="btn-dark" style={{ marginTop: '8px' }}>
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
