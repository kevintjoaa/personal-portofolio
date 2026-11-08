import Link from 'next/link';
import { services } from '@/data/portfolioData';

interface ServicesProps {
  dark?: boolean;
}

export default function Services({ dark = false }: ServicesProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'digital-marketing':
        return (
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 20V10M18 20V4M6 20v-4"/>
          </svg>
        );
      case 'app-development':
        return (
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
            <line x1="12" y1="18" x2="12.01" y2="18"/>
          </svg>
        );
      case 'ui-ux-design':
        return (
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        );
      case 'web-design':
      default:
        return (
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="2" y1="12" x2="22" y2="12"/>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
          </svg>
        );
    }
  };

  return (
    <section id="services" className={`section-padding transition-colors duration-300 ${dark ? 'bg-[#120f12]' : 'bg-[#ecf0f3]'}`}>
      <div className="container-custom">
        <div className="text-center max-w-[600px] mx-auto mb-12 sm:mb-16">
          <span className="section-label">SERVICES</span>
          <h2 className="section-title">My Quality Services</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((item) => (
            <div
              key={item.id}
              className={`p-8 sm:p-10 rounded-[30px] flex flex-col transition-all duration-300 hover:-translate-y-2 ${
                dark
                  ? 'bg-[#1a1a1a] shadow-[0_4px_20px_rgba(0,0,0,0.25)]'
                  : 'bg-white shadow-[0_0_9px_rgba(109,117,143,0.05)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.08)]'
              }`}
            >
              <div className="mb-6">
                <div className="w-[65px] h-[65px] rounded-[18px] bg-brand-accent/15 text-brand-accent flex items-center justify-center">
                  {getIcon(item.icon)}
                </div>
              </div>

              <h3 className={`text-2xl font-semibold mb-3 ${dark ? 'text-white' : 'text-brand-main'}`}>
                {item.title}
              </h3>

              <p className={`text-base leading-relaxed mb-6 grow ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
                {item.description}
              </p>

              <Link
                href="/services-details"
                className={`inline-flex items-center gap-2 text-base font-semibold transition-all duration-200 hover:text-brand-accent hover:gap-3 ${
                  dark ? 'text-white' : 'text-brand-main'
                }`}
              >
                <span>Read More</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
