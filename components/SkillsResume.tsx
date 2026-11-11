import { experiences, education, organizations } from '@/data/portfolioData';

interface SkillsResumeProps {
  dark?: boolean;
}

export default function SkillsResume({ dark = false }: SkillsResumeProps) {
  return (
    <section id="resume" className="skills-resume-section section-padding">
      <div className="container-custom">
        <div className="text-center max-w-[650px] mx-auto mb-12 sm:mb-16">
          <span className="section-label">CURRICULUM VITAE</span>
          <h2 className="section-title">Career, Education &amp; Leadership</h2>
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
                  Work Experience
                </h3>
              </div>
              <p className="skills-col-desc">
                Hands-on professional milestones across software development, recruitment, and business management.
              </p>

              <div className="timeline">
                {experiences.map((exp) => (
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
                    <ul className="timeline-desc list-disc list-inside space-y-1">
                      {exp.description.map((point, pIdx) => (
                        <li key={pIdx}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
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
                  Education
                </h3>
              </div>
              <p className="skills-col-desc">
                Formal academic foundation and computer science credentials completed with distinction.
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

                    {/* Highlighted Academic Details */}
                    {/* <div className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-primary)] space-y-2">
                      <div className="flex justify-between items-center text-sm font-semibold">
                        <span className="text-[var(--text-secondary)]">Academic Standing:</span>
                        <span className="text-[var(--color-accent)]">GPA 3.84 / 4.00 (SKL)</span>
                      </div>
                      <div className="flex justify-between items-center text-sm font-semibold">
                        <span className="text-[var(--text-secondary)]">Status:</span>
                        <span className="text-[var(--text-primary)]">Graduated</span>
                      </div>
                      <div className="pt-2 border-t border-[var(--border-primary)]">
                        <span className="text-xs uppercase tracking-wider font-bold text-[var(--color-accent)] block mb-1.5">
                          Core Relevant Coursework:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {[
                            'Programming',
                            'Web Development',
                            'Full Stack Development',
                            'Database Management',
                            'Software Engineering',
                            'Graphic Design',
                            'Multimedia',
                            'Computer Networks',
                            'Internet of Things',
                          ].map((course) => (
                            <span
                              key={course}
                              className="text-xs px-2 py-0.5 rounded-md bg-[var(--color-accent-bg)] text-[var(--text-primary)]"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div> */}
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
                  Organization &amp; Leadership
                </h3>
              </div>
              <p className="skills-col-desc">
                Extracurricular leadership roles directing student bodies, executive committees, and community initiatives.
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
