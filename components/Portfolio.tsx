import Link from 'next/link';
import Image from 'next/image';
import { projects } from '@/data/portfolioData';

interface PortfolioProps {
  dark?: boolean;
}

export default function Portfolio({ dark = false }: PortfolioProps) {
  return (
    <section id="portfolio" className={`section-padding transition-colors duration-300 ${dark ? 'bg-[#1a1a1a]' : 'bg-white'}`}>
      <div className="container-custom">
        <div className="text-center max-w-[600px] mx-auto mb-12 sm:mb-16">
          <span className="section-label">PORTFOLIO</span>
          <h2 className="section-title">My Recent Work</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group flex flex-col">
              <div className="relative overflow-hidden rounded-[30px] mb-5">
                <div className={`relative w-full ${project.tall ? 'h-[360px] sm:h-[420px]' : 'h-[300px] sm:h-[320px]'}`}>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                <Link
                  href={`/project-details/${project.id}`}
                  className="absolute top-5 right-5 w-12 h-12 rounded-full bg-white text-brand-main flex items-center justify-center shadow-lg transition-all duration-300 opacity-90 group-hover:opacity-100 group-hover:bg-brand-accent group-hover:text-white group-hover:scale-110"
                  aria-label={`View ${project.title}`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="7" y1="17" x2="17" y2="7"/>
                    <polyline points="7 7 17 7 17 17"/>
                  </svg>
                </Link>
              </div>

              <div>
                <div className={`text-[15px] font-medium uppercase tracking-wider mb-2 ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
                  {project.categories.join(' • ')}
                </div>

                <h3 className={`text-2xl font-semibold leading-snug transition-colors group-hover:text-brand-accent ${dark ? 'text-white' : 'text-brand-main'}`}>
                  <Link href={`/project-details/${project.id}`}>
                    {project.title}
                  </Link>
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 sm:mt-16">
          <Link href="/projects" className="btn-outline">
            Load More Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
