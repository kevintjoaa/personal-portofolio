'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Services from '@/components/Services';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';

export default function ServicePage() {
  const { t } = useLanguage();

  return (
    <div>
      <Navbar />

      <div className="page-header">
        <div className="container-custom">
          <span className="section-label">
            {t('services.all_services_label', 'ALL SERVICES')}
          </span>
          <h1 className="section-title">
            {t('services.all_services_title', 'Quality Services')}
          </h1>
          <div className="breadcrumbs">
            <Link href="/" className="footer-link">
              {t('nav.home', 'Home')}
            </Link>
            <span className="breadcrumbs-sep">/</span>
            <span className="breadcrumbs-current">
              {t('nav.services', 'Services')}
            </span>
          </div>
        </div>
      </div>

      <Services />

      {/* <div className="container-custom pb-24">
        <div className="freelance-banner">
          <div>
            <h3 className="freelance-banner-title">
              {t('services.banner_title', "Hello 👋 I'm available for freelance work")}
            </h3>
            <p className="freelance-banner-desc">
              {t(
                'services.banner_desc',
                "Have an exciting project you want to kick off? Let's discuss your timeline and vision."
              )}
            </p>
          </div>
          <Link href="/contact" className="freelance-banner-btn">
            {t('services.banner_btn', 'Hire Me Now')}
          </Link>
        </div>
      </div> */}

      <Footer />
    </div>
  );
}
