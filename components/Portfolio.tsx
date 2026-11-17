'use client';

import Link from 'next/link';
import Image from 'next/image';
import { getLocalizedProjects } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface PortfolioProps {
  dark?: boolean;
}

export default function Portfolio({ dark = false }: PortfolioProps) {
  const { language, t } = useLanguage();
  const projects = getLocalizedProjects(language);

  return (
    <section id="portfolio" className="portfolio-section section-padding">
      <div className="container-custom">
        <div className="portfolio-header">
          <span className="section-label">
            {t('portfolio.label', 'PORTFOLIO')}
          </span>
          <h2 className="section-title">
            {t('portfolio.title', 'My Recent Work')}
          </h2>
        </div>

        <div className="portfolio-grid">
          {projects.map((project) => (
            <div key={project.id} className="portfolio-card">
              <div className="portfolio-media">
                <div className={`portfolio-image-box ${project.tall ? 'portfolio-image-box--tall' : ''}`}>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="portfolio-image"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                <Link
                  href={`/project-details/${project.id}`}
                  className="portfolio-action-btn"
                  aria-label={`View ${project.title}`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </Link>
              </div>

              <div>
                <div className="portfolio-category">
                  {project.categories.join(' • ')}
                </div>

                <h3 className="portfolio-title">
                  <Link href={`/project-details/${project.id}`} className="portfolio-title-link">
                    {project.title}
                  </Link>
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 sm:mt-16">
          <Link href="/projects" className="btn-outline">
            {t('portfolio.load_more', 'Load More Projects')}
          </Link>
        </div>
      </div>
    </section>
  );
}
