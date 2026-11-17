'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getLocalizedProjects } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ProjectsPage() {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState('All');

  const categories =
    language === 'id'
      ? ['Semua', 'Pengembangan Web Full Stack', 'Human Resources', 'Desain Grafis', 'Kewirausahaan']
      : ['All', 'Full Stack Web Development', 'Human Resources', 'Graphic Design', 'Entrepreneurship'];

  const projects = getLocalizedProjects(language);

  const filteredProjects =
    filter === 'All' || filter === 'Semua'
      ? projects
      : projects.filter((p) => p.categories.includes(filter));

  return (
    <div>
      <Navbar />

      <div className="page-header">
        <div className="container-custom">
          <span className="section-label">
            {t('portfolio.label', 'PORTFOLIO')}
          </span>
          <h1 className="section-title">
            {t('portfolio.recent_works', 'Recent Works & Case Studies')}
          </h1>
          <div className="breadcrumbs">
            <Link href="/" className="footer-link">
              {t('nav.home', 'Home')}
            </Link>
            <span className="breadcrumbs-sep">/</span>
            <span className="breadcrumbs-current">
              {t('nav.portfolio', 'Portfolio')}
            </span>
          </div>
        </div>
      </div>

      <div className="section-padding">
        <div className="container-custom">
          {/* Category Filter Tabs */}
          <div className="filter-tabs-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`filter-tab-btn ${
                  filter === cat || (filter === 'All' && cat === 'Semua') || (filter === 'Semua' && cat === 'All')
                    ? 'filter-tab-btn--active'
                    : ''
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="portfolio-grid">
            {filteredProjects.map((project) => (
              <div key={project.id} className="portfolio-card">
                <div className="portfolio-media">
                  <div className="portfolio-image-box">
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
        </div>
      </div>

      <Footer />
    </div>
  );
}
