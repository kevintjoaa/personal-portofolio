import { partners } from '@/data/portfolioData';

interface PartnersProps {
  dark?: boolean;
}

export default function Partners({ dark = false }: PartnersProps) {
  return (
    <section className={`section-padding transition-colors duration-300 ${dark ? 'bg-[#1a1a1a]' : 'bg-white'}`}>
      <div className="container-custom">
        <div className="text-center max-w-[600px] mx-auto mb-10 sm:mb-14">
          <span className="section-label">PARTNER</span>
          <h2 className="section-title">With The World Premier 80+ Brands</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {partners.map((partner, index) => (
            <div
              key={index}
              className={`h-[90px] rounded-[20px] flex items-center justify-center border transition-all duration-300 hover:-translate-y-1 hover:border-brand-accent ${
                dark
                  ? 'bg-[#242424] border-[#333333] hover:shadow-[0_10px_25px_rgba(0,0,0,0.3)]'
                  : 'bg-[#f3f4f6] border-[#ebebeb] hover:shadow-[0_10px_25px_rgba(0,0,0,0.06)]'
              }`}
            >
              <span className={`text-lg sm:text-xl font-bold tracking-wider transition-colors duration-300 hover:text-brand-accent ${
                dark ? 'text-[#a0a0a0]' : 'text-brand-muted'
              }`}>
                {partner}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
