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
    <div className="min-h-screen bg-[#ecf0f3] text-[#04000b]">
      <Navbar dark={false} />

      {/* Page Header / Breadcrumbs */}
      <div className="pt-36 md:pt-40 pb-14 bg-white border-b border-[#ebebeb]">
        <div className="container-custom">
          <span className="section-label">GET IN TOUCH</span>
          <h1 className="text-4xl sm:text-5xl lg:text-[55px] font-bold text-brand-main mb-3">
            Contact Us
          </h1>
          <div className="flex items-center gap-2.5 text-base text-brand-muted">
            <Link href="/" className="text-brand-main font-medium hover:text-brand-accent">
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-brand-accent font-semibold">Contact</span>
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
              <p className="text-base sm:text-[17px] text-brand-muted leading-relaxed mb-10">
                Have a new project idea or just want to have a chat? Feel free to reach out. I am available for freelance work and full-time inquiries.
              </p>

              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-5 p-6 rounded-[20px] bg-white shadow-[0_0_9px_rgba(109,117,143,0.05)]">
                  <div className="w-14 h-14 rounded-[16px] bg-brand-accent/15 text-brand-accent flex items-center justify-center shrink-0">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                      Address
                    </h4>
                    <p className="text-lg font-semibold text-brand-main">
                      123 Business Ave, New York, NY 10001
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-5 p-6 rounded-[20px] bg-white shadow-[0_0_9px_rgba(109,117,143,0.05)]">
                  <div className="w-14 h-14 rounded-[16px] bg-brand-accent/15 text-brand-accent flex items-center justify-center shrink-0">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.59 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l1.09-.09a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                      Phone
                    </h4>
                    <p className="text-lg font-semibold text-brand-main">
                      +1 (555) 123-4567
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-5 p-6 rounded-[20px] bg-white shadow-[0_0_9px_rgba(109,117,143,0.05)]">
                  <div className="w-14 h-14 rounded-[16px] bg-brand-accent/15 text-brand-accent flex items-center justify-center shrink-0">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                      Email
                    </h4>
                    <p className="text-lg font-semibold text-brand-main">
                      hello@dalton.design
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-[30px] shadow-[0_0_9px_rgba(109,117,143,0.05)]">
              <div className="text-3xl sm:text-5xl font-black text-black/5 select-none tracking-wider mb-2">
                CONTACT ME
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-brand-main mb-6">
                Send A Message
              </h3>

              {submitted ? (
                <div className="bg-green-500/10 text-green-600 p-5 rounded-[16px] font-semibold text-base">
                  Thank you! Your message has been sent successfully.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Your Name *"
                      className="w-full p-4 rounded-[16px] text-base border border-[#e2e8f0] bg-[#f8fafc] text-brand-main placeholder-gray-400 outline-none transition-all focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="email"
                        required
                        placeholder="Your Email *"
                        className="w-full p-4 rounded-[16px] text-base border border-[#e2e8f0] bg-[#f8fafc] text-brand-main placeholder-gray-400 outline-none transition-all focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        className="w-full p-4 rounded-[16px] text-base border border-[#e2e8f0] bg-[#f8fafc] text-brand-main placeholder-gray-400 outline-none transition-all focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
                      />
                    </div>
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Subject"
                      className="w-full p-4 rounded-[16px] text-base border border-[#e2e8f0] bg-[#f8fafc] text-brand-main placeholder-gray-400 outline-none transition-all focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
                    />
                  </div>
                  <div>
                    <textarea
                      required
                      rows={5}
                      placeholder="Your Message *"
                      className="w-full p-4 rounded-[16px] text-base border border-[#e2e8f0] bg-[#f8fafc] text-brand-main placeholder-gray-400 outline-none transition-all focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
                    ></textarea>
                  </div>
                  <button type="submit" className="btn-dark self-start mt-2">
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
  );
}
