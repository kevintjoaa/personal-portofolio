'use client';

import Link from 'next/link';
import { getLocalizedServices } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface ServicesProps {
  dark?: boolean;
}

export default function Services({ dark = false }: ServicesProps) {
  const { language, t } = useLanguage();
  const serviceList = getLocalizedServices(language);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'hr':
        return (
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        );
      case 'web-dev':
        return (
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        );
      case 'design':
      default:
        return (
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="13.5" cy="6.5" r=".5" />
            <circle cx="17.5" cy="10.5" r=".5" />
            <circle cx="8.5" cy="7.5" r=".5" />
            <circle cx="6.5" cy="12.5" r=".5" />
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
          </svg>
        );
    }
  };

  return (
    <section id="services" className="services-section section-padding">
      <div className="container-custom">
        <div className="services-header">
          <span className="section-label">{t('services.label', 'EXPERTISE')}</span>
          <h2 className="section-title">{t('services.title', 'My Expertise')}</h2>
        </div>

        <div className="services-grid">
          {serviceList.map((item) => (
            <Link
              key={item.id}
              href={`/services-details/${item.id}`}
              className="service-card cursor-pointer group no-underline"
            >
              <div className="service-icon-box">
                {getIcon(item.icon)}
              </div>

              <h3 className="service-title">{item.title}</h3>
              <p className="service-desc">{item.description}</p>

              <div className="service-link mt-auto pt-4 flex items-center gap-2 text-[var(--color-accent)] font-semibold text-sm">
                <span>{t('services.view_details', 'View Details & Documentation')}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
