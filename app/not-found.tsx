'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar />
      <div className="container-custom py-24 text-center my-auto">
        <span className="section-label">404</span>
        <h1 className="section-title">
          {t('common.page_not_found', 'Page Not Found')}
        </h1>
        <p className="hero-desc mx-auto mb-8">
          {t(
            'common.page_not_found_desc',
            "The page you are looking for doesn't exist or has been moved."
          )}
        </p>
        <Link href="/" className="btn-dark">
          {t('common.back_to_home', 'Back to Home')}
        </Link>
      </div>
      <Footer />
    </div>
  );
}
