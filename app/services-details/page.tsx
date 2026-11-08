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
    <div className="min-h-screen bg-[#ecf0f3] text-[#04000b]">
      <Navbar dark={false} />

      {/* Page Header */}
      <div className="pt-36 md:pt-40 pb-14 bg-white border-b border-[#ebebeb]">
        <div className="container-custom">
          <span className="section-label">SERVICE DETAILS</span>
          <h1 className="text-4xl sm:text-5xl lg:text-[55px] font-bold text-brand-main mb-3">
            Professional Service Websites Design
          </h1>
          <div className="flex items-center gap-2.5 text-base text-brand-muted">
            <Link href="/" className="text-brand-main font-medium hover:text-brand-accent">
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <Link href="/service" className="text-brand-main font-medium hover:text-brand-accent">
              Services
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-brand-accent font-semibold">Service Details</span>
          </div>
        </div>
      </div>

      <div className="section-padding">
        <div className="container-custom">
          {/* Main Hero Image */}
          <div className="relative w-full h-[320px] sm:h-[420px] lg:h-[480px] rounded-[30px] overflow-hidden shadow-lg mb-12">
            <Image
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80"
              alt="Service Details Banner"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1320px"
            />
          </div>

          <div className="bg-white p-8 sm:p-12 lg:p-16 rounded-[30px] shadow-[0_0_9px_rgba(109,117,143,0.05)]">
            <span className="section-label">OVERVIEW</span>
            <h2 className="section-title">
              Best Digital Marketing & Creative Solutions
            </h2>

            <p className="text-lg sm:text-xl font-medium text-brand-main leading-relaxed mb-4">
              Transforming your digital identity with human-centered design principles and modern engineering architectures. Every touchpoint is meticulously crafted to engage users and maximize conversions.
            </p>

            <p className="text-base sm:text-[17px] text-brand-muted leading-relaxed mb-12">
              Modern businesses require more than just an attractive website; they demand an ecosystem that operates reliably, loads instantly, and scales effortlessly. From bespoke branding to end-to-end full-stack web platforms, our service offerings bring clarity and elegance to every phase of execution.
            </p>

            {/* Process Section */}
            <div className="my-14 py-12 border-y border-[#ebebeb]">
              <span className="section-label">WORKFLOW</span>
              <h2 className="text-2xl sm:text-4xl font-semibold text-brand-main mb-8">
                My Work Process
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {processSteps.map((step) => (
                  <div
                    key={step.num}
                    className="p-6 rounded-[20px] bg-[#f8fafc] border border-[#edf2f7] transition-transform hover:-translate-y-1"
                  >
                    <span className="text-3xl font-extrabold text-brand-accent leading-none block mb-4">
                      {step.num}
                    </span>
                    <h3 className="text-lg font-semibold text-brand-main mb-2">
                      {step.title}
                    </h3>
                    <p className="text-[15px] text-brand-muted leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div className="my-12">
              <span className="section-label">FAQ</span>
              <h2 className="text-2xl sm:text-4xl font-semibold text-brand-main mb-8">
                Any Questions Find Here
              </h2>

              <div className="flex flex-col gap-4">
                {faqsList.map((faq, index) => {
                  const isOpen = activeFaq === index;
                  return (
                    <div
                      key={index}
                      className={`rounded-[20px] overflow-hidden border transition-colors ${
                        isOpen ? 'border-brand-accent bg-[#f8fafc]' : 'border-[#edf2f7] bg-[#f8fafc]'
                      }`}
                    >
                      <button
                        className="w-full p-5 sm:p-6 flex justify-between items-center text-left text-base sm:text-lg font-semibold cursor-pointer text-brand-main"
                        onClick={() => setActiveFaq(isOpen ? null : index)}
                      >
                        <span>{faq.q}</span>
                        <span className="text-2xl font-normal text-brand-accent ml-4 shrink-0">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-5 sm:px-6 pb-6">
                          <p className="text-base text-brand-muted leading-relaxed">
                            {faq.a}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Freelance CTA Banner */}
            <div className="mt-14 p-8 sm:p-12 rounded-[30px] bg-brand-dark text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                  Hello 👋 I'm available for freelance work
                </h3>
                <p className="text-base text-gray-400">
                  Have an exciting project you want to kick off? Let's discuss your timeline and vision.
                </p>
              </div>
              <Link href="/contact" className="inline-flex items-center justify-center bg-brand-accent text-brand-main font-semibold px-8 h-[55px] rounded-full hover:bg-yellow-400 transition-colors whitespace-nowrap shrink-0">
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
