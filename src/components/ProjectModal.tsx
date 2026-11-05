import React from 'react';
import { X, ExternalLink, CheckCircle2, AlertCircle, Lightbulb } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl rounded-3xl bg-slate-900 dark:bg-slate-900 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-10 p-2.5 rounded-full bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
          aria-label="Tutup Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Project Image Banner */}
        <div className="relative rounded-2xl overflow-hidden mb-6 h-64 sm:h-80 border border-slate-800">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-4 left-4 right-4">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary-500/80 text-white backdrop-blur-md">
              {project.category}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-800 dark:bg-slate-800 light:bg-slate-100 text-primary-300 border border-slate-700"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Section: Overview */}
        <div className="mb-6">
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">
            Ringkasan Proyek
          </h4>
          <p className="text-sm sm:text-base text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed">
            {project.overview}
          </p>
        </div>

        {/* Problem & Solution Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20">
            <h5 className="flex items-center gap-2 text-sm font-bold text-rose-400 mb-2">
              <AlertCircle className="w-4 h-4" />
              <span>Tantangan & Masalah</span>
            </h5>
            <p className="text-xs text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
            <h5 className="flex items-center gap-2 text-sm font-bold text-emerald-400 mb-2">
              <Lightbulb className="w-4 h-4" />
              <span>Solusi Rekayasa</span>
            </h5>
            <p className="text-xs text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Section: Key Results */}
        <div className="mb-8">
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">
            Hasil & Dampak Utama
          </h4>
          <div className="space-y-2">
            {project.results.map((res, i) => (
              <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 dark:text-slate-200 light:text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-accent-cyan flex-shrink-0" />
                <span>{res}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white"
          >
            Tutup Pratinjau
          </button>

          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Lihat Kode</span>
            </a>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-primary-600 hover:bg-primary-500 shadow-glow transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Kunjungi Demo Langsung</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
