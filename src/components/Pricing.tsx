import { Link } from 'react-router-dom'
import { pricingPlans } from '../data/portfolioData'
import './Pricing.css'

interface PricingProps {
  dark?: boolean;
}

export default function Pricing({ dark = false }: PricingProps) {
  return (
    <section className={`pricing section ${dark ? 'pricing--dark' : ''}`} id="pricing">
      <div className="container">
        <div className="pricing__header">
          <span className="section-label">PRICING</span>
          <h2 className="section-title">The Best Pricing Plans To Get Your Best</h2>
        </div>

        <div className="pricing__grid">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`pricing-card ${plan.highlighted ? 'pricing-card--highlighted' : ''}`}
            >
              {plan.highlighted && <div className="pricing-card__badge">Popular</div>}
              <h3 className="pricing-card__name">{plan.name}</h3>
              <div className="pricing-card__price">
                <span className="pricing-card__currency">$</span>
                <span className="pricing-card__amount">{plan.price}</span>
                <span className="pricing-card__period">/ {plan.period}</span>
              </div>

              <ul className="pricing-card__features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className={`pricing-card__btn ${plan.highlighted ? 'btn-dark' : 'btn-outline'}`}
              >
                Choose Plan
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
