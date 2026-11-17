'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getLocalizedFaqs, getLocalizedServices } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

export default function ServicesDetailsPage() {
  const { language, t } = useLanguage();
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const services = getLocalizedServices(language);
  const faqs = getLocalizedFaqs(language);

  const processSteps =
    language === 'id'
      ? [
          {
            num: '01',
            title: 'Analisis Kebutuhan & Perencanaan',
            desc: 'Menganalisis kebutuhan operasional, target organisasi, dan spesifikasi teknis untuk menyusun peta jalan yang terarah.',
          },
          {
            num: '02',
            title: 'Desain Arsitektur & Alur Kerja',
            desc: 'Merancang alur kerja terstruktur, skema database, komponen antarmuka (UI), atau alur rekrutmen sesuai kebutuhan proyek.',
          },
          {
            num: '03',
            title: 'Implementasi & Eksekusi',
            desc: 'Membangun aplikasi web full stack berkualitas, menjalankan penapisan dan orientasi talenta, atau memproduksi materi desain visual.',
          },
          {
            num: '04',
            title: 'Pengujian, Evaluasi & Optimasi',
            desc: 'Melakukan pengujian menyeluruh, debugging performa, penjaminan mutu, dan evaluasi operasional guna memastikan standar terpenuhi.',
          },
        ]
      : [
          {
            num: '01',
            title: 'Needs Assessment & Planning',
            desc: 'Analyzing operational requirements, organizational goals, and technical specifications to build a clear roadmap.',
          },
          {
            num: '02',
            title: 'Architecture & Workflow Design',
            desc: 'Designing structured workflows, database schemas, UI components, or recruitment pipelines tailored to project needs.',
          },
          {
            num: '03',
            title: 'Implementation & Execution',
            desc: 'Developing high-quality full-stack web applications, conducting candidate screening and onboarding, or producing creative print designs.',
          },
          {
            num: '04',
            title: 'Testing, Review & Optimization',
            desc: 'Performing rigorous testing, performance debugging, quality assurance, and operational evaluation to ensure standards are met.',
          },
        ];

  return (
    <div>
      <Navbar />

      {/* Page Header */}
      <div className="page-header">
        <div className="container-custom">
          <span className="section-label">
            {t('services.competencies_label', 'COMPETENCIES')}
          </span>
          <h1 className="section-title">
            {t('services.competencies_title', 'HR & IT Professional Competencies')}
          </h1>
          <div className="breadcrumbs">
            <Link href="/" className="footer-link">
              {t('nav.home', 'Home')}
            </Link>
            <span className="breadcrumbs-sep">/</span>
            <Link href="/service" className="footer-link">
              {t('nav.services', 'Services')}
            </Link>
            <span className="breadcrumbs-sep">/</span>
            <span className="breadcrumbs-current">
              {language === 'id' ? 'Detail Kompetensi' : 'Competency Details'}
            </span>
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
            <span className="section-label">
              {language === 'id' ? 'RINGKASAN' : 'OVERVIEW'}
            </span>
            <h2 className="section-title">
              {language === 'id'
                ? 'Integrasi Human Resources, Web Engineering & Media Kreatif'
                : 'Integrating Human Resources, Web Engineering & Creative Media'}
            </h2>

            <p className="service-details-lead">
              {language === 'id'
                ? 'Keahlian multidisiplin yang memadukan rekayasa perangkat lunak, rekrutmen operasional, dan komunikasi visual. Mentransformasikan kompleksitas teknis menjadi solusi terukur seraya mendorong pertumbuhan talenta organisasi.'
                : 'A multidisciplinary skill set uniting software engineering, operational recruitment, and visual communication. Transforming technical complexities into intuitive, scalable solutions while driving organizational talent growth.'}
            </p>

            <p className="service-details-body">
              {language === 'id'
                ? 'Organisasi modern berkembang saat teknologi dan pengelolaan sumber daya manusia selaras. Dengan pengalaman di PT Industri Kereta Api (Persero), mendirikan LUXO Management, dan menjalankan usaha komersial independen, karya saya menjembatani keahlian teknis dengan kepemimpinan berorientasi manusia.'
                : 'Modern organizations thrive when technology and people operations align seamlessly. With experience developed at PT Industri Kereta Api (Persero), founding LUXO Management, and operating independent commercial ventures, my work bridges technical development with people-centric leadership to achieve measurable impact.'}
            </p>

            {/* Quick Links to Detailed Photo Documentation */}
            <div className="my-10 p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-primary)]">
              <span className="section-label">
                {language === 'id' ? 'DOKUMENTASI & BUKTI KEAHLIAN' : 'DETAILED EXPERTISE & PHOTO EVIDENCE'}
              </span>
              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4">
                {language === 'id'
                  ? 'Pilih Bidang Kompetensi untuk Melihat Dokumentasi & Galeri Bukti:'
                  : 'Select a Competency Area to View Full Documentation & Evidence Gallery:'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {services.map((s) => (
                  <Link
                    key={s.id}
                    href={`/services-details/${s.id}`}
                    className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-primary)] hover:border-[var(--color-accent)] transition-all group flex flex-col justify-between no-underline"
                  >
                    <div>
                      <span className="text-xs font-bold text-[var(--color-accent)] uppercase block mb-1">
                        {language === 'id' ? `Area #${s.id}` : `Area #${s.id}`}
                      </span>
                      <h4 className="font-semibold text-[var(--text-primary)] group-hover:text-[var(--color-accent)] text-sm mb-2">
                        {s.title}
                      </h4>
                    </div>
                    <span className="text-xs font-bold text-[var(--color-accent)] flex items-center gap-1 mt-3">
                      {language === 'id' ? 'Lihat Galeri & Bukti' : 'View Gallery & Photos'} &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Process Section */}
            <div className="process-steps-section">
              <span className="section-label">
                {language === 'id' ? 'ALUR KERJA' : 'WORKFLOW'}
              </span>
              <h2 className="section-title" style={{ fontSize: '32px' }}>
                {language === 'id' ? 'Alur Kerja Profesional Saya' : 'My Professional Workflow'}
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
              <span className="section-label">
                {t('faq_contact.faq_label', 'FAQ')}
              </span>
              <h2 className="section-title" style={{ fontSize: '32px' }}>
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
                        onClick={() => setActiveFaq(isOpen ? null : index)}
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

            {/* CTA Banner */}
            <div className="freelance-banner">
              <div>
                <h3 className="freelance-banner-title">
                  {language === 'id'
                    ? 'Mari Diskusikan Peluang Kolaborasi Anda'
                    : "Let's Discuss Your Next Opportunity"}
                </h3>
                <p className="freelance-banner-desc">
                  {language === 'id'
                    ? 'Terbuka untuk peluang profesional di bidang HR, rekrutmen, pengembangan web, dan operasional digital.'
                    : 'Open for professional roles in HR, recruitment, web development, and digital operations.'}
                </p>
              </div>
              <Link href="/contact" className="freelance-banner-btn">
                {t('common.get_in_touch', 'Get In Touch')}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
