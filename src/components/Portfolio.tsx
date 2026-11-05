import React, { useState } from 'react';
import { ExternalLink, Eye, Sparkles } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { ProjectItem } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

interface PortfolioProps {
  projects: ProjectItem[];
}

const categories = ['Semua', 'Web Application', 'UI/UX Design', 'Mobile App', 'Open Source'];

export const Portfolio: React.FC<PortfolioProps> = ({ projects }) => {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = selectedCategory === 'Semua'
    ? projects
    : projects.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <section id="portfolio" className="py-20 sm:py-28 bg-slate-900/30 dark:bg-slate-950/40 light:bg-slate-50/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-widest font-bold text-primary-400 mb-2">
            PORTOFOLIO & KARYA UNGGULAN
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Proyek Pilihan & Studi Kasus Rekayasa
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-cyan mx-auto rounded-full" />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-primary-600 text-white shadow-glow scale-105'
                  : 'bg-slate-800/60 dark:bg-slate-800/60 light:bg-slate-200 text-slate-400 dark:text-slate-400 light:text-slate-700 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-3xl overflow-hidden bg-slate-900/80 dark:bg-slate-900/80 light:bg-white border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 shadow-card hover:border-primary-500/50 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              {/* Image Preview with Hover Overlay */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="p-3 rounded-xl bg-primary-600 text-white shadow-glow hover:bg-primary-500 transition-colors"
                    title="Lihat Detail Studi Kasus"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-slate-800 text-white hover:bg-slate-700 transition-colors"
                    title="Buka Demo Langsung"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-slate-800 text-white hover:bg-slate-700 transition-colors"
                    title="Lihat Repositori GitHub"
                  >
                    <GithubIcon className="w-5 h-5" />
                  </a>
                </div>

                {project.featured && (
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-accent-amber/90 text-slate-950 flex items-center gap-1 shadow-md">
                    <Sparkles className="w-3 h-3" />
                    <span>Featured</span>
                  </div>
                )}

                <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-slate-900/80 text-primary-300 backdrop-blur-md border border-slate-700">
                  {project.category}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white dark:text-white light:text-slate-900 mb-2 group-hover:text-primary-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 mb-4 line-clamp-2">
                    {project.summary}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.slice(0, 4).map((tag, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-800 dark:bg-slate-800 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-4 border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-xs sm:text-sm font-semibold text-primary-400 hover:text-primary-300 transition-colors flex items-center gap-1"
                  >
                    <span>Pelajari Studi Kasus</span>
                    <Eye className="w-4 h-4" />
                  </button>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
