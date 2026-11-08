import { partners } from '@/data/portfolioData';

interface PartnersProps {
  dark?: boolean;
}

export default function Partners({ dark = false }: PartnersProps) {
  return (
    <section className="partners-section section-padding">
      <div className="container-custom">
        <div className="partners-header">
          <span className="section-label">PARTNER</span>
          <h2 className="section-title">With The World Premier 80+ Brands</h2>
        </div>

        <div className="partners-grid">
          {partners.map((partner, index) => (
            <div key={index} className="partner-card">
              <span className="partner-name">
                {partner}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
