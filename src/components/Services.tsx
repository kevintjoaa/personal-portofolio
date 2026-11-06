import { Link } from 'react-router-dom'
import { services } from '../data/portfolioData'
import './Services.css'

interface ServicesProps {
  dark?: boolean;
}

export default function Services({ dark = false }: ServicesProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'digital-marketing':
        return (
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 20V10M18 20V4M6 20v-4"/>
          </svg>
        );
      case 'app-development':
        return (
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
            <line x1="12" y1="18" x2="12.01" y2="18"/>
          </svg>
        );
      case 'ui-ux-design':
        return (
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        );
      case 'web-design':
      default:
        return (
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="2" y1="12" x2="22" y2="12"/>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
          </svg>
        );
    }
  };

  return (
    <section className={`services section ${dark ? 'services--dark' : ''}`} id="services">
      <div className="container">
        <div className="services__header">
          <span className="section-label">SERVICES</span>
          <h2 className="section-title">My Quality Services</h2>
        </div>

        <div className="services__grid">
          {services.map((item) => (
            <div key={item.id} className="service-card">
              <div className="service-card__icon-wrapper">
                <div className="service-card__icon">
                  {getIcon(item.icon)}
                </div>
              </div>
              <h3 className="service-card__title">{item.title}</h3>
              <p className="service-card__desc">{item.description}</p>
              <Link to="/services-details" className="service-card__link">
                Read More
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
