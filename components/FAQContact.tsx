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
    <section id="contact-section" className={`section-padding transition-colors duration-300 ${dark ? 'bg-[#120f12]' : 'bg-[#ecf0f3]'}`}>
      <div className="container-custom">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 p-8 sm:p-12 lg:p-16 rounded-[40px] shadow-[0_0_9px_rgba(109,117,143,0.05)] ${
            dark ? 'bg-[#1a1a1a]' : 'bg-white'
          }`}
        >
          {/* FAQ Left Column */}
          <div className="lg:col-span-6">
            <span className="section-label">FAQ</span>
            <h2 className={`text-3xl sm:text-4xl font-semibold mb-8 leading-tight ${dark ? 'text-white' : 'text-brand-main'}`}>
              Frequently Asked Questions
            </h2>

            <div className="flex flex-col gap-4">
              {faqs.map((faq, index) => {
                const isOpen = activeFaq === index;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-[20px] overflow-hidden border transition-colors ${
                      dark
                        ? `bg-[#242424] ${isOpen ? 'border-brand-accent' : 'border-[#333]'}`
                        : `bg-[#f8fafc] ${isOpen ? 'border-brand-accent' : 'border-[#edf2f7]'}`
                    }`}
                  >
                    <button
                      className={`w-full p-5 sm:p-6 flex justify-between items-center text-left text-base sm:text-lg font-semibold cursor-pointer ${
                        dark ? 'text-white' : 'text-brand-main'
                      }`}
                      onClick={() => toggleFaq(index)}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.question}</span>
                      <span className="text-2xl font-normal text-brand-accent ml-4 shrink-0">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-6">
                        <p className={`text-base leading-relaxed ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contact Right Column */}
          <div className="lg:col-span-6 flex flex-col justify-center relative">
            <div
              className={`text-3xl sm:text-5xl font-black select-none tracking-wider mb-2 ${
                dark ? 'text-white/10' : 'text-black/5'
              }`}
            >
              CONTACT ME
            </div>

            <h3 className={`text-2xl sm:text-3xl font-semibold mb-2.5 ${dark ? 'text-white' : 'text-brand-main'}`}>
              Let's Work Together!
            </h3>

            <p className={`text-base leading-relaxed mb-6 ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
              Have a project in mind or want to collaborate? Send me a message and I'll get back to you within 24 hours.
            </p>

            {submitted ? (
              <div className="bg-green-500/10 text-green-600 p-4 sm:p-5 rounded-[16px] font-semibold text-base">
                Thank you! Your message has been sent successfully.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    className={`w-full p-4 rounded-[16px] text-base border outline-none transition-all focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 ${
                      dark
                        ? 'bg-[#242424] border-[#333] text-white placeholder-gray-500'
                        : 'bg-[#f8fafc] border-[#e2e8f0] text-brand-main placeholder-gray-400'
                    }`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="email"
                      required
                      placeholder="Your Email *"
                      className={`w-full p-4 rounded-[16px] text-base border outline-none transition-all focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 ${
                        dark
                          ? 'bg-[#242424] border-[#333] text-white placeholder-gray-500'
                          : 'bg-[#f8fafc] border-[#e2e8f0] text-brand-main placeholder-gray-400'
                      }`}
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      className={`w-full p-4 rounded-[16px] text-base border outline-none transition-all focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 ${
                        dark
                          ? 'bg-[#242424] border-[#333] text-white placeholder-gray-500'
                          : 'bg-[#f8fafc] border-[#e2e8f0] text-brand-main placeholder-gray-400'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <textarea
                    required
                    rows={4}
                    placeholder="Your Message *"
                    className={`w-full p-4 rounded-[16px] text-base border outline-none transition-all focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 ${
                      dark
                        ? 'bg-[#242424] border-[#333] text-white placeholder-gray-500'
                        : 'bg-[#f8fafc] border-[#e2e8f0] text-brand-main placeholder-gray-400'
                    }`}
                  ></textarea>
                </div>

                <button type="submit" className="btn-dark self-start mt-2">
                  <span>Get In Touch</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="ml-2.5">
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
