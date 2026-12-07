'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getLocalizedServices } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface ServiceDetailsContentProps {
  id: number;
}

export default function ServiceDetailsContent({ id }: ServiceDetailsContentProps) {
  const { language, t } = useLanguage();
  const services = getLocalizedServices(language);
  const service = services.find((s) => s.id === id) || services[0];

  if (!service) {
    notFound();
  }

  const expertiseDetailsEn: Record<
    number,
    {
      category: string;
      headline: string;
      overview: string;
      experienceFocus: string;
      keyDeliverables: string[];
      evidenceGallery: {
        title: string;
        caption: string;
        image: string;
        badge: string;
      }[];
    }
  > = {
    1: {
      category: 'Human Resources',
      headline: 'Human Resources, Talent Acquisition & Operational Management',
      overview:
        'Comprehensive human resource expertise with proven execution at LUXO Management and organizational leadership. Specializing in high-volume candidate screening, structured competency-based interviewing, talent onboarding, operational compliance, and cross-functional team coordination.',
      experienceFocus: 'LUXO Management (HR Generalist - Talent & Operations) & Organizational Leadership',
      keyDeliverables: [
        'Screened nearly 100 candidate applications through structured recruitment pipelines.',
        'Successfully selected and onboarded 15 qualified live streaming host talents.',
        'Managed daily operations, scheduling, and talent compliance with platform guidelines.',
        'Served as the key liaison for technical, contract, and operational dispute resolution.',
        'Facilitated continuous talent performance reviews, motivation, and growth coaching.',
      ],
      evidenceGallery: [
        {
          title: 'Recruitment & Candidate Screening',
          caption: 'Structured interview forms, candidate database, and selection evaluation criteria.',
          image: '/services/human-resource/1.jpeg',
          badge: 'Recruitment',
        },
        {
          title: 'Talent Onboarding & Host Training',
          caption: 'Operational guidelines, streaming ethics, and platform compliance briefings.',
          image: '/services/human-resource/2.jpeg',
          badge: 'Onboarding',
        },
        {
          title: 'Team Coordination & Operations',
          caption: 'Daily operational management, performance monitoring, and collaborative reviews.',
          image: '/services/human-resource/3.jpeg',
          badge: 'Operations',
        },
        {
          title: 'Platform Partnership & Compliance',
          caption: 'Strategic communication and partnership documentation with live streaming platforms.',
          image: '/services/human-resource/4.jpeg',
          badge: 'Partnership',
        },
      ],
    },
    2: {
      category: 'Information Technology',
      headline: 'Full Stack Web Development & Database Architecture',
      overview:
        'Technical engineering profile focused on enterprise-level web applications, relational database design, and reactive frontend components. Practical experience demonstrated through developing seven main features of the Paperless Inspection application at PT Industri Kereta Api (Persero).',
      experienceFocus: 'PT Industri Kereta Api (Persero) — Full Stack Web Developer Intern',
      keyDeliverables: [
        'Engineered seven core features of the Inspection Order module for manufacturing quality control.',
        'Implemented robust backend logic using Laravel and Livewire for seamless server-client state.',
        'Designed and optimized MySQL database queries handling hundreds of industrial inspection records.',
        'Collaborated within an agile team in debugging, performance profiling, and code refactoring.',
        'Authored comprehensive technical documentation according to PT INKA enterprise standards.',
      ],
      evidenceGallery: [
        {
          title: 'Inspection Order Dashboard Architecture',
          caption: 'Web-based application module developed for production inspection workflows.',
          image: '/services/full-stack-developer/1.jpeg',
          badge: 'Web App',
        },
        {
          title: 'Database Schema & MySQL Integration',
          caption: 'Relational data models managing complex inspection records and quality approvals.',
          image: '/services/full-stack-developer/2.jpg',
          badge: 'Database',
        },
        {
          title: 'Livewire & Reactive Component Design',
          caption: 'Interactive UI components designed for high responsiveness during production checks.',
          image: '/services/full-stack-developer/3.jpg',
          badge: 'Frontend',
        },
        {
          title: 'Technical Documentation & Standards',
          caption: 'Standard operating procedures and system manual developed for PT INKA.',
          image: '/services/full-stack-developer/4.jpeg',
          badge: 'Documentation',
        },
      ],
    },
    3: {
      category: 'Creative Design',
      headline: 'Graphic Design, Commercial Print & Multimedia Production',
      overview:
        'Professional visual communication experience encompassing commercial large-format digital printing, promotional advertising, custom apparel mockups, and video content production. Experienced in managing fast-turnaround commercial targets exceeding 20 designs daily.',
      experienceFocus: 'AA Victory Digital Printing (Graphic Designer) & Tjoa Style (Owner)',
      keyDeliverables: [
        'Managed up to 150 concurrent commercial print design projects with high precision.',
        'Created marketing assets including banners, billboards, posters, brochures, and name cards.',
        'Prepared production-ready pre-press files adhering to commercial color profiles and technical specs.',
        'Designed custom clothing mockups and independent branding for 15+ organizational clients.',
        'Produced digital video and multimedia content using Adobe Premiere Pro and Photoshop.',
      ],
      evidenceGallery: [
        {
          title: 'Large-Format Banners & Outdoor Billboards',
          caption: 'High-resolution commercial print promotional banners and large-scale billboards.',
          image: '/services/graphic-design/1.jpeg',
          badge: 'Commercial Print',
        },
        {
          title: 'Custom Apparel Mockup & Production Design',
          caption: 'Original design mockups for Tjoa Style clothing collections and corporate clients.',
          image: '/services/graphic-design/2.png',
          badge: 'Apparel Design',
        },
        {
          title: 'Event Posters, Brochures & Branding',
          caption: 'Marketing collaterals created with CorelDRAW and Photoshop for diverse clients.',
          image: '/services/graphic-design/3.png',
          badge: 'Marketing Design',
        },
        {
          title: 'Multimedia Content & Video Production',
          caption: 'Video editing, digital content creation, and live streaming graphics in Premiere Pro.',
          image: '/services/graphic-design/4.png',
          badge: 'Multimedia',
        },
      ],
    },
  };

  const expertiseDetailsId: Record<
    number,
    {
      category: string;
      headline: string;
      overview: string;
      experienceFocus: string;
      keyDeliverables: string[];
      evidenceGallery: {
        title: string;
        caption: string;
        image: string;
        badge: string;
      }[];
    }
  > = {
    1: {
      category: 'Human Resources',
      headline: 'Human Resources, Akuisisi Talenta & Manajemen Operasional',
      overview:
        'Keahlian komprehensif di bidang manajemen sumber daya manusia dengan rekam jejak terbukti di LUXO Management serta kepemimpinan organisasi. Mengkhususkan diri dalam penapisan kandidat volume tinggi, wawancara berbasis kompetensi terstruktur, orientasi talenta, kepatuhan operasional, dan koordinasi tim lintas fungsi.',
      experienceFocus: 'LUXO Management (HR Generalist - Talent & Operations) & Kepemimpinan Organisasi',
      keyDeliverables: [
        'menyeleksi hampir 100 aplikasi berkas kandidat melalui alur seleksi yang terstruktur.',
        'Berhasil merekrut dan memberikan pembinaan kepada 15 talenta host siaran langsung yang berkualifikasi.',
        'Mengelola operasional harian, penjadwalan siaran, dan kepatuhan host terhadap pedoman platform.',
        'Menjadi penanggung jawab utama dalam mediasi kendala teknis, kontrak, dan operasional.',
        'Memfasilitasi evaluasi performa talenta secara berkala, pemberian motivasi, dan bimbingan pengembangan diri.',
      ],
      evidenceGallery: [
        {
          title: 'Rekrutmen & Penapisan Kandidat',
          caption: 'Formulir wawancara terstruktur, database kandidat, dan kriteria evaluasi seleksi.',
          image: '/services/human-resource/1.jpeg',
          badge: 'Rekrutmen',
        },
        {
          title: 'Orientasi Talenta & Pelatihan Host',
          caption: 'Pedoman operasional siaran, etika penyiaran, dan pengenalan regulasi platform.',
          image: '/services/human-resource/2.jpeg',
          badge: 'Orientasi',
        },
        {
          title: 'Koordinasi Tim & Operasional',
          caption: 'Manajemen operasional harian, monitoring performa tayang, dan evaluasi berkala.',
          image: '/services/human-resource/3.jpeg',
          badge: 'Operasional',
        },
        {
          title: 'Kemitraan Platform & Kepatuhan',
          caption: 'Komunikasi strategis dan administrasi kemitraan resmi dengan platform siaran digital.',
          image: '/services/human-resource/4.jpeg',
          badge: 'Kemitraan',
        },
      ],
    },
    2: {
      category: 'Teknologi Informasi',
      headline: 'Pengembangan Web Full Stack & Arsitektur Database',
      overview:
        'Profil rekayasa perangkat lunak teknis yang berfokus pada aplikasi web skala enterprise, perancangan database relasional, dan komponen antarmuka reaktif. Pengalaman praktis terbukti lewat pengembangan tujuh fitur utama aplikasi Paperless Inspection di PT Industri Kereta Api (Persero).',
      experienceFocus: 'PT Industri Kereta Api (Persero) — Full Stack Web Developer Intern',
      keyDeliverables: [
        'Merancang dan membangun tujuh fitur inti modul Inspection Order untuk penjaminan mutu manufaktur.',
        'Mengimplementasikan logika backend tangguh memakai Laravel dan Livewire demi sinkronisasi state server-klien.',
        'Mendesain dan mengoptimalkan kueri database MySQL yang mengelola ratusan catatan inspeksi industri.',
        'Berkolaborasi dalam tim pengembang agile dalam debugging, profiling performa, dan refactor kode.',
        'Menyusun dokumentasi teknis komprehensif sesuai dengan standar enterprise PT INKA.',
      ],
      evidenceGallery: [
        {
          title: 'Arsitektur Dasbor Inspection Order',
          caption: 'Modul aplikasi berbasis web yang dibangun untuk alur kerja inspeksi produksi manufaktur.',
          image: '/services/full-stack-developer/1.jpeg',
          badge: 'Aplikasi Web',
        },
        {
          title: 'Skema Database & Integrasi MySQL',
          caption: 'Model data relasional yang mengelola catatan inspeksi kompleks dan persetujuan kualitas.',
          image: '/services/full-stack-developer/2.jpg',
          badge: 'Database',
        },
        {
          title: 'Desain Komponen Reaktif Livewire',
          caption: 'Komponen UI interaktif yang dirancang untuk responsivitas tinggi selama pemeriksaan produksi.',
          image: '/services/full-stack-developer/3.jpg',
          badge: 'Frontend',
        },
        {
          title: 'Dokumentasi Teknis & Standarisasi',
          caption: 'Standar prosedur operasional (SOP) dan buku panduan sistem yang disusun untuk PT INKA.',
          image: '/services/full-stack-developer/4.jpeg',
          badge: 'Dokumentasi',
        },
      ],
    },
    3: {
      category: 'Desain Kreatif',
      headline: 'Desain Grafis, Percetakan Komersial & Produksi Multimedia',
      overview:
        'Pengalaman komunikasi visual profesional mencakup percetakan digital format besar berskala komersial, materi periklanan promosi, mockup busana kustom, dan produksi konten video. Berpengalaman menangani target komersial dengan ritme cepat yang melampaui 20 desain per hari.',
      experienceFocus: 'AA Victory Digital Printing (Desainer Grafis) & Tjoa Style (Owner)',
      keyDeliverables: [
        'Mengelola hingga 150 proyek desain percetakan komersial secara simultan dengan akurasi tinggi.',
        'Menciptakan materi pemasaran meliputi spanduk, baliho, poster, brosur, dan kartu nama.',
        'Menyiapkan berkas siap cetak (pre-press) yang mematuhi profil warna komersial dan standar teknis.',
        'Merancang mockup busana kustom dan identitas merek independen bagi 15+ klien organisasi.',
        'Memproduksi konten video digital dan multimedia memakai Adobe Premiere Pro dan Photoshop.',
      ],
      evidenceGallery: [
        {
          title: 'Spanduk Format Besar & Baliho Luar Ruang',
          caption: 'Spanduk promosi cetak komersial beresolusi tinggi dan baliho papan reklame luar ruang.',
          image: '/services/graphic-design/1.jpeg',
          badge: 'Cetak Komersial',
        },
        {
          title: 'Mockup Pakaian Kustom & Desain Produksi',
          caption: 'Mockup rancangan orisinal untuk koleksi pakaian Tjoa Style dan seragam klien korporat.',
          image: '/services/graphic-design/2.png',
          badge: 'Desain Pakaian',
        },
        {
          title: 'Poster Acara, Brosur & Branding',
          caption: 'Aset materi pemasaran yang dikerjakan menggunakan CorelDRAW dan Photoshop bagi berbagai klien.',
          image: '/services/graphic-design/3.png',
          badge: 'Desain Pemasaran',
        },
        {
          title: 'Konten Multimedia & Produksi Video',
          caption: 'Editing video, pembuatan konten digital, dan grafis siaran langsung di Premiere Pro.',
          image: '/services/graphic-design/4.png',
          badge: 'Multimedia',
        },
      ],
    },
  };

  const details =
    language === 'id'
      ? expertiseDetailsId[id] || expertiseDetailsId[1]
      : expertiseDetailsEn[id] || expertiseDetailsEn[1];

  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const handleCloseModal = useCallback(() => {
    setSelectedPhotoIndex(null);
  }, []);

  const handlePrevPhoto = useCallback(() => {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((prev) =>
      prev! > 0 ? prev! - 1 : details.evidenceGallery.length - 1
    );
  }, [selectedPhotoIndex, details.evidenceGallery.length]);

  const handleNextPhoto = useCallback(() => {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((prev) =>
      prev! < details.evidenceGallery.length - 1 ? prev! + 1 : 0
    );
  }, [selectedPhotoIndex, details.evidenceGallery.length]);

  // Lock body scroll and listen for Escape and Arrow keys
  useEffect(() => {
    if (selectedPhotoIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseModal();
      } else if (e.key === 'ArrowLeft') {
        handlePrevPhoto();
      } else if (e.key === 'ArrowRight') {
        handleNextPhoto();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPhotoIndex, handleCloseModal, handlePrevPhoto, handleNextPhoto]);

  return (
    <div>
      <Navbar />

      {/* Page Header */}
      <div className="page-header">
        <div className="container-custom">
          <span className="section-label">
            {details.category.toUpperCase()} {language === 'id' ? 'KEAHLIAN' : 'EXPERTISE'}
          </span>
          <h1 className="section-title">
            {service.title}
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
            <span className="breadcrumbs-current">{service.title}</span>
          </div>
        </div>
      </div>

      <div className="section-padding">
        <div className="container-custom">
          {/* Main Overview Panel */}
          <div className="service-details-panel">
            <span className="section-label">
              {language === 'id' ? 'RINGKASAN & CAKUPAN' : 'OVERVIEW & SCOPE'}
            </span>
            <h2 className="section-title" style={{ fontSize: '32px' }}>
              {details.headline}
            </h2>

            <p className="service-details-lead">
              {details.overview}
            </p>

            <div className="my-8 p-6 rounded-2xl bg-[var(--color-accent-bg)] border border-[var(--border-primary)]">
              <span className="text-xs uppercase tracking-wider font-bold text-[var(--color-accent)] block mb-1">
                {language === 'id' ? 'FOKUS PENGALAMAN UTAMA' : 'PRIMARY EXPERIENCE FOCUS'}
              </span>
              <h3 className="text-xl font-bold text-[var(--text-primary)]">
                {details.experienceFocus}
              </h3>
            </div>

            {/* Key Deliverables / Responsibilities */}
            <div className="mb-14">
              <span className="section-label">
                {language === 'id' ? 'KONTRIBUSI UTAMA & DAMPAK' : 'KEY DELIVERABLES & IMPACT'}
              </span>
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">
                {language === 'id' ? 'Kompetensi Inti & Bukti Hasil Nyata' : 'Core Competencies & Proven Track Record'}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {details.keyDeliverables.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-primary)]"
                  >
                    <div className="w-6 h-6 rounded-full bg-[var(--color-accent)] text-black font-bold flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                      ✓
                    </div>
                    <p className="text-sm font-medium text-[var(--text-primary)] leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Photo Evidence & Documentation */}
            <div className="mb-14 pt-8 border-t border-[var(--border-primary)]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
                <div>
                  <span className="section-label">
                    {language === 'id' ? 'BUKTI FOTO & DOKUMENTASI' : 'PHOTO EVIDENCE & DOCUMENTATION'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                    {language === 'id' ? 'Galeri Bukti Proyek & Dokumentasi' : 'Documentation & Project Evidence Gallery'}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] mt-2 max-w-2xl">
                    {language === 'id'
                      ? 'Dokumentasi visual langsung yang membuktikan eksekusi operasional dan teknis nyata pada bidang ini.'
                      : 'Visual proof of work, project screenshots, documentation samples, and field operations.'}
                  </p>
                </div>
                <div className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[var(--color-accent-bg)] text-[var(--color-accent)] w-fit">
                  {details.evidenceGallery.length} {language === 'id' ? 'Catatan Dokumentasi' : 'Documentation Records'}
                </div>
              </div>

              {/* Photo Evidence Grid (Foto Saja Tanpa Keterangan - Klik untuk melihat ukuran penuh) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {details.evidenceGallery.map((photo, pIdx) => (
                  <button
                    key={pIdx}
                    type="button"
                    onClick={() => setSelectedPhotoIndex(pIdx)}
                    className="group relative rounded-2xl overflow-hidden border border-[var(--border-primary)] bg-[var(--bg-card)] shadow-[var(--shadow-card)] transition-all duration-300 hover:shadow-2xl hover:border-[var(--color-accent)] aspect-[16/10] sm:aspect-[4/3] cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] w-full"
                    aria-label={language === 'id' ? `Lihat foto dokumentasi #${pIdx + 1}` : `View documentation photo #${pIdx + 1}`}
                  >
                    <Image
                      src={photo.image}
                      alt={photo.title || `Documentation ${pIdx + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 600px"
                    />

                    {/* Subtle Hover Overlay with Expand Icon */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-black/75 text-[var(--color-accent)] flex items-center justify-center backdrop-blur-sm shadow-xl transform scale-90 group-hover:scale-100 transition-transform duration-300">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="15 3 21 3 21 9" />
                          <polyline points="9 21 3 21 3 15" />
                          <line x1="21" y1="3" x2="14" y2="10" />
                          <line x1="3" y1="21" x2="10" y2="14" />
                        </svg>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* =========================================================================
                  FORMAT LENGKAP SEBELUMNYA (Dihide/comment untuk digunakan kembali di lamaran kerja berikutnya)
                  ========================================================================= */}
              {/*
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {details.evidenceGallery.map((photo, pIdx) => (
                  <div
                    key={pIdx}
                    className="group relative rounded-2xl overflow-hidden border border-[var(--border-primary)] bg-[var(--bg-card)] shadow-[var(--shadow-card)] transition-all duration-300 hover:shadow-xl hover:border-[var(--color-accent)] flex flex-col"
                  >
                    <div className="relative w-full h-64 overflow-hidden bg-[var(--bg-primary)]">
                      <Image
                        src={photo.image}
                        alt={photo.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 600px"
                      />
                      <div className="absolute top-4 left-4 z-10">
                        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-black/75 text-[var(--color-accent)] backdrop-blur-sm">
                          {photo.badge}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex-grow flex flex-col justify-between">
                      <div>
                        <h4 className="text-lg font-bold text-[var(--text-primary)] mb-2 group-hover:text-[var(--color-accent)] transition-colors">
                          {photo.title}
                        </h4>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {photo.caption}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[var(--border-primary)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                        <span>{language === 'id' ? `Bukti #${pIdx + 1}` : `Evidence #${pIdx + 1}`}</span>
                        <span className="text-[var(--color-accent)] font-semibold flex items-center gap-1">
                          {language === 'id' ? 'Dokumentasi Terverifikasi' : 'Verified Record'}
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              */}
            </div>

            {/* Switch to Other Expertise Navigation */}
            <div className="pt-8 border-t border-[var(--border-primary)] mb-12">
              <span className="section-label">
                {language === 'id' ? 'JELAJAHI KEAHLIAN LAINNYA' : 'EXPLORE OTHER COMPETENCIES'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                {services.map((other) => (
                  <Link
                    key={other.id}
                    href={`/services-details/${other.id}`}
                    className={`p-4 rounded-xl border text-center transition-all ${other.id === service.id
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent-bg)] font-bold text-[var(--color-accent)]'
                      : 'border-[var(--border-primary)] bg-[var(--bg-primary)] hover:border-[var(--color-accent)] text-[var(--text-primary)]'
                      }`}
                  >
                    <span className="text-sm block">{other.title}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* CTA Banner */}
            {/* <div className="freelance-banner">
              <div>
                <h3 className="freelance-banner-title">
                  {language === 'id'
                    ? 'Membutuhkan Keahlian Profesional di Bidang Ini?'
                    : 'Need Professional Expertise in This Area?'}
                </h3>
                <p className="freelance-banner-desc">
                  {language === 'id'
                    ? 'Mari berkolaborasi atau diskusikan peluang kerja sama yang sesuai dengan kebutuhan organisasi Anda.'
                    : "Let's collaborate or discuss career opportunities tailored to your organization."}
                </p>
              </div>
              <Link href="/contact" className="freelance-banner-btn">
                {t('common.contact_me', 'Contact Kevin')}
              </Link>
            </div> */}
          </div>
        </div>
      </div>

      {/* Full-Screen Image Lightbox Modal */}
      {selectedPhotoIndex !== null && details.evidenceGallery[selectedPhotoIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6 md:p-8"
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
          aria-label={language === 'id' ? 'Pratinjau Foto Dokumentasi' : 'Documentation Photo Preview'}
        >
          {/* Close Button Top Right */}
          <button
            type="button"
            onClick={handleCloseModal}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] cursor-pointer"
            aria-label={language === 'id' ? 'Tutup pratinjau' : 'Close preview'}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Previous Photo Button */}
          {details.evidenceGallery.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrevPhoto();
              }}
              className="absolute left-3 sm:left-6 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] cursor-pointer"
              aria-label={language === 'id' ? 'Foto sebelumnya' : 'Previous photo'}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          )}

          {/* Next Photo Button */}
          {details.evidenceGallery.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNextPhoto();
              }}
              className="absolute right-3 sm:right-6 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] cursor-pointer"
              aria-label={language === 'id' ? 'Foto selanjutnya' : 'Next photo'}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          )}

          {/* Modal Main Content Container */}
          <div
            className="relative max-w-6xl max-h-[90vh] w-full flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* The Image (object-contain so it is NEVER cropped) */}
            <div className="relative w-full h-[75vh] max-h-[820px] flex items-center justify-center">
              <Image
                src={details.evidenceGallery[selectedPhotoIndex].image}
                alt={details.evidenceGallery[selectedPhotoIndex].title || 'Documentation Full Preview'}
                fill
                priority
                className="object-contain drop-shadow-2xl select-none"
                sizes="(max-width: 1280px) 100vw, 1200px"
              />
            </div>

            {/* Bottom Info Bar */}
            <div className="mt-4 flex items-center justify-between w-full max-w-2xl px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs sm:text-sm">
              <span className="font-semibold text-[var(--color-accent)]">
                {language === 'id' ? 'Dokumentasi' : 'Documentation'} #{selectedPhotoIndex + 1}
              </span>
              <span className="text-white/80 font-medium">
                {selectedPhotoIndex + 1} / {details.evidenceGallery.length}
              </span>
              <a
                href={details.evidenceGallery[selectedPhotoIndex].image}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--color-accent)] transition-colors flex items-center gap-1.5 font-semibold"
              >
                <span>{language === 'id' ? 'Buka Tab Baru' : 'Open in New Tab'}</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
