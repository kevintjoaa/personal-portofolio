import Link from 'next/link';
import { pricingPlans } from '@/data/portfolioData';

interface PricingProps {
  dark?: boolean;
}

export default function Pricing({ dark = false }: PricingProps) {
  return (
    <section id="pricing" className={`section-padding transition-colors duration-300 ${dark ? 'bg-[#1a1a1a]' : 'bg-white'}`}>
      <div className="container-custom">
        <div className="text-center max-w-[650px] mx-auto mb-12 sm:mb-16">
          <span className="section-label">PRICING</span>
          <h2 className="section-title">The Best Pricing Plans To Get Your Best</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-[500px] lg:max-w-none mx-auto">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`p-8 sm:p-12 rounded-[30px] flex flex-col relative transition-all duration-300 ${
                plan.highlighted
                  ? dark
                    ? 'bg-[#1f1f1f] shadow-2xl border-2 border-brand-accent -translate-y-2 lg:-translate-y-3'
                    : 'bg-white shadow-[0_15px_40px_rgba(0,0,0,0.08)] border-2 border-brand-accent -translate-y-2 lg:-translate-y-3'
                  : dark
                  ? 'bg-[#242424]'
                  : 'bg-[#f3f4f6]'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3.5 right-8 bg-brand-accent text-white text-[13px] font-bold uppercase tracking-wider px-4 py-1 rounded-full">
                  Popular
                </div>
              )}

              <h3 className={`text-2xl font-semibold mb-5 ${dark ? 'text-white' : 'text-brand-main'}`}>
                {plan.name}
              </h3>

              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-2xl sm:text-3xl font-bold text-brand-accent">$</span>
                <span className={`text-5xl font-bold leading-none ${dark ? 'text-white' : 'text-brand-main'}`}>
                  {plan.price}
                </span>
                <span className={`text-base ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
                  / {plan.period}
                </span>
              </div>

              <ul className="flex flex-col gap-4 mb-10 grow list-none p-0">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className={`flex items-center gap-3 text-base ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-brand-accent shrink-0">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`w-full text-center ${plan.highlighted ? 'btn-dark' : 'btn-outline'}`}
              >
                Choose Plan
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
