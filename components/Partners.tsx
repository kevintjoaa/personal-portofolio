'use client';

import { getLocalizedSkillCategories } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface PartnersProps {
  dark?: boolean;
}

export default function Partners({ dark = false }: PartnersProps) {
  const { language, t } = useLanguage();
  const skillCategories = getLocalizedSkillCategories(language);

  const getCategoryIcon = (category: string) => {
    const lower = category.toLowerCase();
    if (lower.includes('human') || lower.includes('hr') || lower.includes('talenta') || lower.includes('sumber daya')) {
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    }
    if (lower.includes('tech') || lower.includes('tekno') || lower.includes('web') || lower.includes('it')) {
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    }
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="13.5" cy="6.5" r=".5" />
        <circle cx="17.5" cy="10.5" r=".5" />
        <circle cx="8.5" cy="7.5" r=".5" />
        <circle cx="6.5" cy="12.5" r=".5" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
      </svg>
    );
  };

  const categorySubtitles: Record<string, string> = {
    'Human Resources & Talent Management':
      language === 'id'
        ? 'Rekrutmen talenta, penapisan kandidat, orientasi personel, dan manajemen operasional tim harian.'
        : 'Talent recruitment, candidate screening, personnel onboarding, and day-to-day team operational management.',
    'Human Resources & Manajemen Talenta':
      language === 'id'
        ? 'Rekrutmen talenta, penapisan kandidat, orientasi personel, dan manajemen operasional tim harian.'
        : 'Talent recruitment, candidate screening, personnel onboarding, and day-to-day team operational management.',
    'Human Resources':
      language === 'id'
        ? 'Rekrutmen talenta, penapisan kandidat, orientasi personel, dan manajemen operasional tim harian.'
        : 'Talent recruitment, candidate screening, personnel onboarding, and day-to-day team operational management.',
    'Information Technology':
      language === 'id'
        ? 'Pengembangan aplikasi web full stack, logika backend, rekayasa basis data relasional, dan jaringan komputer.'
        : 'Full stack web application development, backend logic, relational database engineering, and computer networking.',
    'Teknologi Informasi':
      language === 'id'
        ? 'Pengembangan aplikasi web full stack, logika backend, rekayasa basis data relasional, dan jaringan komputer.'
        : 'Full stack web application development, backend logic, relational database engineering, and computer networking.',
    'Graphic Design & Multimedia':
      language === 'id'
        ? 'Branding visual, percetakan komersial format besar, desain busana kustom, dan produksi multimedia digital.'
        : 'Visual branding, commercial large-format printing, custom apparel design, and digital multimedia production.',
    'Desain Grafis & Multimedia':
      language === 'id'
        ? 'Branding visual, percetakan komersial format besar, desain busana kustom, dan produksi multimedia digital.'
        : 'Visual branding, commercial large-format printing, custom apparel design, and digital multimedia production.',
  };

  return (
    <section id="skills" className="partners-section section-padding">
      <div className="container-custom">
        <div className="partners-header">
          <span className="section-label">
            {t('skills.label', 'PROFESSIONAL SKILLS')}
          </span>
          <h2 className="section-title">
            {t('skills.title', 'Core Competencies & Technical Stack')}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-3">
            {t(
              'skills.desc',
              'Structured into three distinct domains reflecting real academic and hands-on professional execution.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {skillCategories.map((group) => (
            <div
              key={group.category}
              className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-primary)] shadow-[var(--shadow-card)] flex flex-col justify-between transition-all duration-300 hover:border-[var(--color-accent)] hover:shadow-lg"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-accent-bg)] text-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
                    {getCategoryIcon(group.category)}
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent)] block">
                      {t('skills.domain', 'Domain')}
                    </span>
                    <h3 className="text-xl font-bold text-[var(--text-primary)]">
                      {group.category}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                  {group.subtitle || categorySubtitles[group.category] || ''}
                </p>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-primary)] transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[var(--border-primary)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>
                  {group.skills.length} {t('skills.key_competencies', 'Key Competencies')}
                </span>
                <span className="text-[var(--color-accent)] font-semibold flex items-center gap-1">
                  {t('skills.verified_skills', 'Verified Skills')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
