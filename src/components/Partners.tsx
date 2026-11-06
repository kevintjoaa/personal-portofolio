import { partners } from '../data/portfolioData'
import './Partners.css'

interface PartnersProps {
  dark?: boolean;
}

export default function Partners({ dark = false }: PartnersProps) {
  return (
    <section className={`partners section ${dark ? 'partners--dark' : ''}`}>
      <div className="container">
        <div className="partners__header">
          <span className="section-label">PARTNER</span>
          <h2 className="section-title">With The World Premier 80+ Brands</h2>
        </div>

        <div className="partners__grid">
          {partners.map((partner, index) => (
            <div key={index} className="partner-card">
              <span className="partner-card__name">{partner}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
