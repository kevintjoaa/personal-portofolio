import Link from 'next/link';
import { pricingPlans } from '@/data/portfolioData';

interface PricingProps {
  dark?: boolean;
}

export default function Pricing({ dark = false }: PricingProps) {
  return (
    <section id="pricing" className="pricing-section section-padding">
      <div className="container-custom">
        <div className="pricing-header">
          <span className="section-label">ACHIEVEMENTS</span>
          <h2 className="section-title">Career Highlights &amp; Key Results</h2>
        </div>

        <div className="pricing-grid">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`pricing-card ${plan.highlighted ? 'pricing-card--popular' : ''}`}
            >
              {plan.highlighted && (
                <div className="popular-badge">
                  Featured
                </div>
              )}

              <h3 className="pricing-name">
                {plan.name}
              </h3>

              <div className="price-box">
                <span className="price-amount">
                  {plan.price}{plan.price === 150 ? '+' : ''}
                </span>
                <span className="price-period" style={{ marginLeft: '8px' }}>
                  {plan.period}
                </span>
              </div>

              <ul className="pricing-features">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="pricing-feature-item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="pricing-feature-icon">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`w-full text-center ${plan.highlighted ? 'btn-dark' : 'btn-outline'}`}
              >
                Get In Touch
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
