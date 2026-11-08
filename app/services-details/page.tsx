'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ServicesDetailsPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const faqsList = [
    {
      q: 'May i see your work samples?',
      a: 'Absolutely! You can browse through my recent projects on the portfolio page or request specific case studies tailored to your industry.',
    },
    {
      q: 'What are your rates?',
      a: 'Pricing depends on project scope, timeline, and requirements. I offer both fixed-price project estimates and flexible hourly/retainer options.',
    },
    {
      q: 'How do you prefer to communicate?',
      a: 'I communicate primarily via Slack, Email, and scheduled Google Meet or Zoom calls for sprint syncs and progress reviews.',
    },
    {
      q: 'How to create a custom order?',
      a: 'Simply send a message through the contact form outlining your goals, timeline, and budget. I will review and reply within 24 hours.',
    },
  ];

  const processSteps = [
    { num: '01', title: 'Research & Strategy', desc: 'Understanding your business targets, target audience, and competitive landscape.' },
    { num: '02', title: 'Wireframing & Prototyping', desc: 'Crafting interactive mockups and user flows to establish intuitive navigation.' },
    { num: '03', title: 'Design & Development', desc: 'Building high-fidelity interfaces and coding clean, responsive frontends.' },
    { num: '04', title: 'Testing & Launch', desc: 'Rigorous cross-browser QA, accessibility checks, and seamless production deployment.' },
  ];

  return (
    <div>
      <Navbar dark={false} />

      {/* Page Header */}
      <div className="page-header">
        <div className="container-custom">
          <span className="section-label">SERVICE DETAILS</span>
          <h1 className="section-title">
            Professional Service Websites Design
          </h1>
          <div className="breadcrumbs">
            <Link href="/" className="footer-link">
              Home
            </Link>
            <span className="breadcrumbs-sep">/</span>
            <Link href="/service" className="footer-link">
              Services
            </Link>
            <span className="breadcrumbs-sep">/</span>
            <span className="breadcrumbs-current">Service Details</span>
          </div>
        </div>
      </div>

      <div className="section-padding">
        <div className="container-custom">
          {/* Main Hero Image */}
          <div className="service-details-banner">
            <Image
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80"
              alt="Service Details Banner"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1320px"
            />
          </div>

          <div className="service-details-panel">
            <span className="section-label">OVERVIEW</span>
            <h2 className="section-title">
              Best Digital Marketing & Creative Solutions
            </h2>

            <p className="service-details-lead">
              Transforming your digital identity with human-centered design principles and modern engineering architectures. Every touchpoint is meticulously crafted to engage users and maximize conversions.
            </p>

            <p className="service-details-body">
              Modern businesses require more than just an attractive website; they demand an ecosystem that operates reliably, loads instantly, and scales effortlessly. From bespoke branding to end-to-end full-stack web platforms, our service offerings bring clarity and elegance to every phase of execution.
            </p>

            {/* Process Section */}
            <div className="process-steps-section">
              <span className="section-label">WORKFLOW</span>
              <h2 className="section-title" style={{ fontSize: '32px' }}>
                My Work Process
              </h2>

              <div className="process-grid">
                {processSteps.map((step) => (
                  <div key={step.num} className="process-card">
                    <span className="process-step-num">
                      {step.num}
                    </span>
                    <h3 className="process-step-title">
                      {step.title}
                    </h3>
                    <p className="process-step-desc">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div style={{ marginTop: '48px', marginBottom: '48px' }}>
              <span className="section-label">FAQ</span>
              <h2 className="section-title" style={{ fontSize: '32px' }}>
                Any Questions Find Here
              </h2>

              <div className="faq-list">
                {faqsList.map((faq, index) => {
                  const isOpen = activeFaq === index;
                  return (
                    <div
                      key={index}
                      className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
                    >
                      <button
                        className="faq-item-btn"
                        onClick={() => setActiveFaq(isOpen ? null : index)}
                      >
                        <span>{faq.q}</span>
                        <span className="faq-item-icon">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="faq-item-answer">
                          <p>{faq.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Freelance CTA Banner */}
            <div className="freelance-banner">
              <div>
                <h3 className="freelance-banner-title">
                  Hello 👋 I'm available for freelance work
                </h3>
                <p className="freelance-banner-desc">
                  Have an exciting project you want to kick off? Let's discuss your timeline and vision.
                </p>
              </div>
              <Link href="/contact" className="freelance-banner-btn">
                Hire Me Now
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer dark={false} />
    </div>
  );
}
