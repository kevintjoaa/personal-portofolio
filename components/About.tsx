'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

interface AboutProps {
  dark?: boolean;
}

export default function About({ dark = false }: AboutProps) {
  const { language, t } = useLanguage();

  return (
    <section id="about" className="about-section section-padding">
      <div className="container-custom about-container">
        {/* Media Column (Overlapping Images) */}
        <div className="about-media">
          <div className="about-image-stack">
            {/* Main Image */}
            <div className="about-image-main">
              <Image
                src="/assets/foto-3.jpg"
                alt="Kevin Setiawan"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 500px"
              />
            </div>
            {/* Sub/Floating Image */}
            <div className="about-image-sub">
              <Image
                src="/assets/foto-2.jpg"
                alt="Kevin at Work"
                fill
                className="object-cover"
                sizes="240px"
              />
            </div>
          </div>
        </div>

        {/* Content Column */}
        <div className="about-content">
          <span className="section-label">{t('about.label', 'ABOUT ME')}</span>
          <h2 className="section-title">
            {language === 'id'
              ? 'Profesional HR & IT Berbasis di Madiun, Indonesia'
              : 'An HR & IT Professional Ready for New Opportunities'}
          </h2>

          <p className="about-desc">
            {language === 'id'
              ? 'Saya adalah lulusan Teknik Informatika dari Universitas PGRI Madiun dengan predikat IPK 3.84/4.00. Pengalaman IT saya mencakup magang sebagai Full Stack Web Developer di PT Industri Kereta Api (Persero), di mana saya mengembangkan tujuh fitur utama pada aplikasi Paperless Inspection menggunakan Laravel, Livewire, dan MySQL.'
              : 'I am an Informatics Engineering graduate from Universitas PGRI Madiun with a GPA of 3.84/4.00. My IT experience includes a Full Stack Web Developer internship at PT Industri Kereta Api (Persero), where I developed seven main features of the Paperless Inspection application using Laravel, Livewire, and MySQL.'}
          </p>

          <p className="about-desc">
            {language === 'id'
              ? 'Saya juga memiliki pengalaman di bidang Human Resources melalui pendirian dan pengelolaan LUXO Management, di mana saya menyeleksi hampir 100 kandidat dan merekrut 15 talenta host. Latar belakang saya juga mencakup kewirausahaan, desain grafis, produksi konten digital, dan kepemimpinan organisasi.'
              : 'I also have experience in Human Resources through founding and managing LUXO Management, where I screened nearly 100 candidates and recruited 15 host talents. My background further spans entrepreneurship, graphic design, digital content production, and organizational leadership.'}
          </p>

          {/* Stats Bar */}
          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-num">7</span>
              <span className="stat-label">
                {language === 'id' ? 'Fitur di PT INKA' : 'Features at PT INKA'}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-num">10+</span>
              <span className="stat-label">
                {language === 'id' ? 'Proyek' : 'Project'}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-num">15+</span>
              <span className="stat-label">
                {language === 'id' ? 'Talenta Direkrut' : 'Talents Recruited'}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-num">150+</span>
              <span className="stat-label">
                {language === 'id' ? 'Proyek Desain' : 'Design Projects'}
              </span>
            </div>
          </div>

          <div>
            <Link href="/contact" className="btn-dark">
              {t('common.get_in_touch', 'Get In Touch')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
