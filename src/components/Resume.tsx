import React, { useState } from 'react';
import { Briefcase, GraduationCap, Award, Cpu } from 'lucide-react';
import { ExperienceItem, EducationItem, SkillCategory } from '../data/portfolioData';

interface ResumeProps {
  experiences: ExperienceItem[];
  educations: EducationItem[];
  skills: SkillCategory[];
}

export const Resume: React.FC<ResumeProps> = ({ experiences, educations, skills }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'experience' | 'education' | 'skills'>('all');

  return (
    <section id="resume" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-widest font-bold text-primary-400 mb-2">
            RIWAYAT & KEAHLIAN
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Pengalaman Profesional & Jalur Pendidikan
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-cyan mx-auto rounded-full" />
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'all'
                ? 'bg-primary-600 text-white shadow-glow'
                : 'bg-slate-800/60 dark:bg-slate-800/60 light:bg-slate-200 text-slate-400 dark:text-slate-400 light:text-slate-700 hover:text-white'
            }`}
          >
            Semua Riwayat
          </button>
          <button
            onClick={() => setActiveTab('experience')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'experience'
                ? 'bg-primary-600 text-white shadow-glow'
                : 'bg-slate-800/60 dark:bg-slate-800/60 light:bg-slate-200 text-slate-400 dark:text-slate-400 light:text-slate-700 hover:text-white'
            }`}
          >
            Pengalaman Kerja
          </button>
          <button
            onClick={() => setActiveTab('education')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'education'
                ? 'bg-primary-600 text-white shadow-glow'
                : 'bg-slate-800/60 dark:bg-slate-800/60 light:bg-slate-200 text-slate-400 dark:text-slate-400 light:text-slate-700 hover:text-white'
            }`}
          >
            Pendidikan & Sertifikasi
          </button>
          <button
            onClick={() => setActiveTab('skills')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'skills'
                ? 'bg-primary-600 text-white shadow-glow'
                : 'bg-slate-800/60 dark:bg-slate-800/60 light:bg-slate-200 text-slate-400 dark:text-slate-400 light:text-slate-700 hover:text-white'
            }`}
          >
            Matriks Keahlian (Skills)
          </button>
        </div>

        {/* Timeline Columns */}
        {(activeTab === 'all' || activeTab === 'experience' || activeTab === 'education') && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 mb-16">
            
            {/* Experience Column */}
            {(activeTab === 'all' || activeTab === 'experience') && (
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 rounded-xl bg-primary-500/10 text-primary-400">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white dark:text-white light:text-slate-900">
                      Pengalaman Kerja
                    </h3>
                    <p className="text-xs text-slate-400">Jejak kontribusi profesional di industri</p>
                  </div>
                </div>

                <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-800/80 space-y-8">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="relative group">
                      {/* Timeline Dot */}
                      <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-primary-500 group-hover:bg-primary-500 transition-colors" />

                      <div className="p-6 rounded-2xl bg-slate-900/70 dark:bg-slate-900/70 light:bg-white border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 shadow-card hover:border-primary-500/40 transition-all">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary-500/15 text-primary-400 border border-primary-500/30">
                            {exp.period}
                          </span>
                          <span className="text-xs text-slate-400">{exp.location}</span>
                        </div>

                        <h4 className="text-lg font-bold text-white dark:text-white light:text-slate-900 mb-1">
                          {exp.title}
                        </h4>
                        <p className="text-sm font-semibold text-primary-400 mb-3">
                          {exp.company}
                        </p>

                        <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed mb-4">
                          {exp.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {exp.technologies.map((tech, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-800 dark:bg-slate-800 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-700"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education Column */}
            {(activeTab === 'all' || activeTab === 'education') && (
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 rounded-xl bg-accent-cyan/10 text-accent-cyan">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white dark:text-white light:text-slate-900">
                      Pendidikan & Kredensial
                    </h3>
                    <p className="text-xs text-slate-400">Landasan akademis & program sertifikasi</p>
                  </div>
                </div>

                <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-800/80 space-y-8">
                  {educations.map((edu) => (
                    <div key={edu.id} className="relative group">
                      {/* Timeline Dot */}
                      <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-accent-cyan group-hover:bg-accent-cyan transition-colors" />

                      <div className="p-6 rounded-2xl bg-slate-900/70 dark:bg-slate-900/70 light:bg-white border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 shadow-card hover:border-accent-cyan/40 transition-all">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-accent-cyan border border-cyan-500/30">
                            {edu.period}
                          </span>
                          <span className="text-xs font-semibold text-emerald-400">{edu.grade}</span>
                        </div>

                        <h4 className="text-lg font-bold text-white dark:text-white light:text-slate-900 mb-1">
                          {edu.degree}
                        </h4>
                        <p className="text-sm font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 mb-3 flex items-center gap-1.5">
                          <Award className="w-4 h-4 text-accent-cyan" />
                          <span>{edu.institution} ({edu.location})</span>
                        </p>

                        <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed">
                          {edu.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}

        {/* Technical Skills Section */}
        {(activeTab === 'all' || activeTab === 'skills') && (
          <div className="mt-8 p-8 sm:p-10 rounded-3xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 shadow-card">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white dark:text-white light:text-slate-900">
                  Tingkat Kemahiran Teknis (Skills Matrix)
                </h3>
                <p className="text-xs text-slate-400">Penguasaan teknologi & toolkit pengembangan</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {skills.map((cat, i) => (
                <div key={i} className="space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-primary-400 pb-2 border-b border-slate-800/60">
                    {cat.category}
                  </h4>
                  <div className="space-y-4">
                    {cat.skills.map((sk, j) => (
                      <div key={j}>
                        <div className="flex justify-between text-xs font-semibold mb-1.5">
                          <span className="text-slate-300 dark:text-slate-300 light:text-slate-800">{sk.name}</span>
                          <span className="text-primary-400">{sk.level}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-800 dark:bg-slate-800 light:bg-slate-200 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-cyan transition-all duration-1000 ease-out"
                            style={{ width: `${sk.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
