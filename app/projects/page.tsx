'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { projects } from '@/data/portfolioData';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'UI/UX Design', 'Web Design', 'App Development', 'Digital Marketing'];

  const filteredProjects =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.categories.includes(filter));

  return (
    <div className="min-h-screen bg-[#ecf0f3] text-[#04000b]">
      <Navbar dark={false} />

      <div className="pt-36 md:pt-40 pb-14 bg-white border-b border-[#ebebeb]">
        <div className="container-custom">
          <span className="section-label">PORTFOLIO</span>
          <h1 className="text-4xl sm:text-5xl lg:text-[55px] font-bold text-brand-main mb-3">
            Recent Works & Case Studies
          </h1>
          <div className="flex items-center gap-2.5 text-base text-brand-muted">
            <Link href="/" className="text-brand-main font-medium hover:text-brand-accent">
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-brand-accent font-semibold">Portfolio</span>
          </div>
        </div>
      </div>

      <div className="section-padding">
        <div className="container-custom">
          {/* Category Filter Tabs */}
          <div className="flex items-center justify-center gap-3 mb-12 sm:mb-16 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 rounded-full font-semibold text-[15px] transition-all duration-200 cursor-pointer shadow-sm ${
                  filter === cat
                    ? 'bg-brand-accent text-white border-transparent'
                    : 'bg-white text-brand-main border border-gray-200 hover:border-brand-accent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="group flex flex-col">
                <div className="relative overflow-hidden rounded-[30px] mb-5">
                  <div className="relative w-full h-[300px] sm:h-[320px]">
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
                  <div className="text-[15px] font-medium text-brand-muted uppercase tracking-wider mb-2">
                    {project.categories.join(' • ')}
                  </div>

                  <h3 className="text-2xl font-semibold text-brand-main leading-snug transition-colors group-hover:text-brand-accent">
                    <Link href={`/project-details/${project.id}`}>
                      {project.title}
                    </Link>
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer dark={false} />
    </div>
  );
}
