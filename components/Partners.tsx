import { certifications } from '@/data/portfolioData';
import type { Certification } from '@/data/portfolioData';

interface PartnersProps {
  dark?: boolean;
}

export default function Partners({ dark = false }: PartnersProps) {
  return (
    <section className="partners-section section-padding">
      <div className="container-custom">
        <div className="partners-header">
          <span className="section-label">CERTIFICATIONS</span>
          <h2 className="section-title">Professional Certifications</h2>
        </div>

        <div className="partners-grid">
          {certifications.map((cert, index) => (
            <div key={index} className="partner-card">
              <span className="partner-name">
                {cert.name}
              </span>
              <span style={{ display: 'block', fontSize: '12px', opacity: 0.7, marginTop: '4px' }}>
                {cert.issuer}
              </span>
              <span style={{ display: 'block', fontSize: '11px', opacity: 0.6, marginTop: '2px' }}>
                {cert.date}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
