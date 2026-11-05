import React from 'react';
import { Download, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, DribbbleIcon } from './SocialIcons';
import { PersonalInfo } from '../data/portfolioData';

interface HeroProps {
  personal: PersonalInfo;
}

const getSocialIcon = (name: string) => {
  switch (name.toLowerCase()) {
    case 'github':
      return <GithubIcon className="w-5 h-5" />;
    case 'linkedin':
      return <LinkedinIcon className="w-5 h-5" />;
    case 'twitter':
      return <TwitterIcon className="w-5 h-5" />;
    case 'dribbble':
      return <DribbbleIcon className="w-5 h-5" />;
    default:
      return <Sparkles className="w-5 h-5" />;
  }
};

export const Hero: React.FC<HeroProps> = ({ personal }) => {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Decorative Glow Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-[400px] h-[400px] bg-accent-cyan/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs sm:text-sm font-medium mb-6 animate-pulse-slow">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              <span>{personal.availability}</span>
            </div>

            {/* Main Greeting & Title */}
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.15] mb-4">
              Halo, Saya{' '}
              <span className="text-gradient">
                {personal.name}
              </span>{' '}
              👋
            </h1>

            <p className="text-xl sm:text-2xl font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 mb-6">
              {personal.role}
            </p>

            <p className="text-base sm:text-lg text-slate-400 dark:text-slate-400 light:text-slate-600 max-w-2xl mb-8 leading-relaxed">
              {personal.tagline}. Berfokus pada arsitektur kode bersih, performa loading kilat, serta pengalaman pengguna yang estetis dan fungsional untuk kebutuhan industri modern.
            </p>

            {/* Call To Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
              <a
                href={personal.cvUrl}
                download
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 shadow-glow transition-all duration-200 hover:-translate-y-0.5"
              >
                <Download className="w-5 h-5" />
                <span>Unduh CV / Resume</span>
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-slate-200 dark:text-slate-200 light:text-slate-800 bg-slate-800/80 dark:bg-slate-800/80 light:bg-slate-100 hover:bg-slate-700/80 dark:hover:bg-slate-700/80 light:hover:bg-slate-200 border border-slate-700/60 dark:border-slate-700/60 light:border-slate-300 transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Lihat Karya Portofolio</span>
                <ArrowRight className="w-5 h-5 text-primary-400" />
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-4 border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
              <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">
                Temukan Saya di:
              </span>
              <div className="flex items-center gap-2">
                {personal.socials.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={soc.name}
                    className="p-2.5 rounded-lg border border-slate-800 dark:border-slate-800 light:border-slate-200 bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 text-slate-400 hover:text-primary-400 hover:border-primary-500/50 transition-colors"
                  >
                    {getSocialIcon(soc.name)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Visual Image & Tech Badges */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative w-full max-w-sm sm:max-w-md">
              
              {/* Outer Decorative Glow Border */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-primary-600 via-indigo-500 to-accent-cyan rounded-3xl blur-md opacity-50 group-hover:opacity-100 transition duration-1000"></div>

              {/* Card Container */}
              <div className="relative rounded-3xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-white p-3 border border-slate-800 dark:border-slate-800 light:border-slate-200 shadow-2xl overflow-hidden">
                <img
                  src={personal.avatar}
                  alt={personal.name}
                  className="w-full h-[400px] object-cover rounded-2xl brightness-95 contrast-105"
                  loading="eager"
                />

                {/* Subtle Overlay Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass-panel border border-white/10 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center text-primary-400">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-semibold">Tingkat Pengalaman</p>
                      <p className="text-sm font-bold text-white dark:text-white light:text-slate-900">
                        {personal.yearsExperience}+ Tahun di Industri Tech
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Tech Badges */}
              <div className="absolute -top-4 -left-6 px-4 py-2 rounded-xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-white border border-slate-700/80 shadow-glow backdrop-blur-md flex items-center gap-2 animate-float">
                <span className="w-2.5 h-2.5 rounded-full bg-accent-cyan" />
                <span className="text-xs font-bold text-white dark:text-white light:text-slate-800">⚛️ React 19 & Next.js</span>
              </div>

              <div className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-white border border-slate-700/80 shadow-glow backdrop-blur-md flex items-center gap-2 animate-float" style={{ animationDelay: '1.5s' }}>
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                <span className="text-xs font-bold text-white dark:text-white light:text-slate-800">⚡ TypeScript & Tailwind</span>
              </div>

            </div>
          </div>

        </div>

        {/* Global Statistics Banner (Antux Signature) */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 sm:p-8 rounded-2xl bg-slate-900/40 dark:bg-slate-900/40 light:bg-slate-100/80 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
          <div className="text-center p-3">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-primary-400 mb-1">
              {personal.yearsExperience}+
            </h3>
            <p className="text-xs sm:text-sm font-medium text-slate-400 dark:text-slate-400 light:text-slate-600">
              Tahun Pengalaman
            </p>
          </div>

          <div className="text-center p-3 border-l border-slate-800/60 dark:border-slate-800/60 light:border-slate-300">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-accent-cyan mb-1">
              {personal.completedProjects}+
            </h3>
            <p className="text-xs sm:text-sm font-medium text-slate-400 dark:text-slate-400 light:text-slate-600">
              Proyek Selesai
            </p>
          </div>

          <div className="text-center p-3 border-t md:border-t-0 md:border-l border-slate-800/60 dark:border-slate-800/60 light:border-slate-300">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-indigo-400 mb-1">
              {personal.satisfiedClients}+
            </h3>
            <p className="text-xs sm:text-sm font-medium text-slate-400 dark:text-slate-400 light:text-slate-600">
              Klien & Kolaborator
            </p>
          </div>

          <div className="text-center p-3 border-t md:border-t-0 border-l border-slate-800/60 dark:border-slate-800/60 light:border-slate-300">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-accent-emerald mb-1">
              99.8%
            </h3>
            <p className="text-xs sm:text-sm font-medium text-slate-400 dark:text-slate-400 light:text-slate-600">
              Tingkat Kepuasan Tim
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
