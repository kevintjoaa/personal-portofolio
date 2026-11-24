'use client';

import { useState } from 'react';
import {
  getLocalizedExperiences,
  getLocalizedEducation,
  getLocalizedOrganizations,
  Education,
} from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';
import CertificateModal from './CertificateModal';

interface SkillsResumeProps {
  dark?: boolean;
}

export default function SkillsResume({ dark = false }: SkillsResumeProps) {
  const { language, t } = useLanguage();
  const [expandedExpIds, setExpandedExpIds] = useState<Record<number, boolean>>({});
  const [selectedDiploma, setSelectedDiploma] = useState<Education | null>(null);
  const [selectedTranscript, setSelectedTranscript] = useState<Education | null>(null);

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
                    <p className="timeline-desc mb-3">
                      {edu.description}
                    </p>

                    {(edu.fileUrl || edu.transcriptUrl) && (
                      <div className="mt-3 flex flex-col items-start gap-2">
                        {edu.fileUrl && (
                          <button
                            type="button"
                            onClick={() => setSelectedDiploma(edu)}
                            className="edu-diploma-btn"
                            title={language === 'id' ? 'Lihat Ijazah Sarjana' : "View Bachelor's Degree Diploma"}
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                              <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            <span>{t('resume.view_diploma', 'Lihat Ijazah')}</span>
                          </button>
                        )}

                        {edu.transcriptUrl && (
                          <button
                            type="button"
                            onClick={() => setSelectedTranscript(edu)}
                            className="edu-diploma-btn"
                            title={language === 'id' ? 'Lihat Transkrip Nilai Akademik' : "View Academic Transcript"}
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                              <polyline points="14 2 14 8 20 8" />
                              <line x1="16" y1="13" x2="8" y2="13" />
                              <line x1="16" y1="17" x2="8" y2="17" />
                              <polyline points="10 9 9 9 8 9" />
                            </svg>
                            <span>{t('resume.view_transcript', 'Lihat Transkrip Nilai')}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 3: Organization */}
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
                  {t('resume.org_title', 'Organization')}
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

      {/* Bachelor's Degree Diploma Preview Modal */}
      {selectedDiploma && (
        <CertificateModal
          isOpen={Boolean(selectedDiploma)}
          onClose={() => setSelectedDiploma(null)}
          title={selectedDiploma.degree}
          issuer={selectedDiploma.institution}
          date={selectedDiploma.year}
          pdfUrl={selectedDiploma.fileUrl}
          category={language === 'id' ? 'Ijazah Sarjana' : "Bachelor's Degree"}
        />
      )}

      {/* Academic Transcript Preview Modal */}
      {selectedTranscript && (
        <CertificateModal
          isOpen={Boolean(selectedTranscript)}
          onClose={() => setSelectedTranscript(null)}
          title={
            language === 'id'
              ? `Transkrip Nilai Akademik — ${selectedTranscript.degree}`
              : `Academic Transcript — ${selectedTranscript.degree}`
          }
          issuer={selectedTranscript.institution}
          date={selectedTranscript.year}
          pdfUrl={selectedTranscript.transcriptUrl}
          category={language === 'id' ? 'Transkrip Nilai' : 'Academic Transcript'}
        />
      )}
    </section>
  );
}
