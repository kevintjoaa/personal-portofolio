'use client';

import { useState } from 'react';
import {
  getLocalizedExperiences,
  getLocalizedEducation,
  getLocalizedOrganizations,
} from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface SkillsResumeProps {
  dark?: boolean;
}

export default function SkillsResume({ dark = false }: SkillsResumeProps) {
  const { language, t } = useLanguage();
  const [expandedExpIds, setExpandedExpIds] = useState<Record<number, boolean>>({});

  const toggleExp = (id: number) => {
    setExpandedExpIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const experiences = getLocalizedExperiences(language);
  const education = getLocalizedEducation(language);
  const organizations = getLocalizedOrganizations(language);

  return (
    <section id="resume" className="skills-resume-section section-padding">
      <div className="container-custom">
        <div className="text-center max-w-[650px] mx-auto mb-12 sm:mb-16">
          <span className="section-label">
            {t('resume.label', 'CURRICULUM VITAE')}
          </span>
          <h2 className="section-title">
            {t('resume.title', 'Career, Education & Leadership')}
          </h2>
        </div>

        <div className="skills-resume-grid">
          {/* Card 1: Work Experience */}
          <div className="skills-col flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-bg)] text-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                </div>
                <h3 className="skills-col-title" style={{ marginBottom: 0 }}>
                  {t('resume.work_title', 'Work Experience')}
                </h3>
              </div>
              <p className="skills-col-desc">
                {t(
                  'resume.work_desc',
                  'Hands-on professional milestones across software development, recruitment, and business management.'
                )}
              </p>

              <div className="timeline">
                {experiences.map((exp) => {
                  const isExpanded = !!expandedExpIds[exp.id];
                  const hasDetails = exp.description && exp.description.length > 0;

                  return (
                    <div key={exp.id} className="timeline-item">
                      <div className="timeline-dot" />
                      <span className="timeline-year">
                        {exp.period}
                      </span>
                      <h4 className="timeline-degree">
                        {exp.role}
                      </h4>
                      <span className="timeline-institution">
                        {exp.company} — {exp.location}
                      </span>

                      {hasDetails && (
                        <div className="mt-2">
                          <button
                            type="button"
                            onClick={() => toggleExp(exp.id)}
                            className="exp-toggle-btn"
                            aria-expanded={isExpanded}
                            aria-label={isExpanded ? t('resume.hide_details', 'Hide Details') : t('resume.show_details', 'Show Details')}
                          >
                            <span>
                              {isExpanded
                                ? t('resume.hide_details', 'Hide Details')
                                : t('resume.show_details', 'Show Details')}
                            </span>
                            <svg
                              className={`exp-toggle-icon ${isExpanded ? 'rotated' : ''}`}
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="6 9 12 15 18 9" />
                            </svg>
                          </button>

                          {isExpanded && (
                            <ul className="timeline-desc timeline-bullets">
                              {exp.description.map((point, pIdx) => (
                                <li key={pIdx}>{point}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Card 2: Education */}
          <div className="skills-col flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-bg)] text-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                </div>
                <h3 className="skills-col-title" style={{ marginBottom: 0 }}>
                  {t('resume.edu_title', 'Education')}
                </h3>
              </div>
              <p className="skills-col-desc">
                {t(
                  'resume.edu_desc',
                  'Formal academic foundation and computer science credentials completed with distinction.'
                )}
              </p>

              <div className="timeline">
                {education.map((edu, idx) => (
                  <div key={idx} className="timeline-item">
                    <div className="timeline-dot" />
                    <span className="timeline-year">
                      {edu.year}
                    </span>
                    <h4 className="timeline-degree">
                      {edu.degree}
                    </h4>
                    <span className="timeline-institution">
                      {edu.institution}
                    </span>
                    <p className="timeline-desc mb-4">
                      {edu.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 3: Organization & Leadership */}
          <div className="skills-col flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-bg)] text-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h3 className="skills-col-title" style={{ marginBottom: 0 }}>
                  {t('resume.org_title', 'Organization & Leadership')}
                </h3>
              </div>
              <p className="skills-col-desc">
                {t(
                  'resume.org_desc',
                  'Extracurricular leadership roles directing student bodies, executive committees, and community initiatives.'
                )}
              </p>

              <div className="timeline">
                {organizations.map((org) => (
                  <div key={org.id} className="timeline-item">
                    <div className="timeline-dot" />
                    <span className="timeline-year">
                      {org.period}
                    </span>
                    <h4 className="timeline-degree">
                      {org.role}
                    </h4>
                    <span className="timeline-institution">
                      {org.organization}
                    </span>
                    <p className="timeline-desc">
                      {org.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
