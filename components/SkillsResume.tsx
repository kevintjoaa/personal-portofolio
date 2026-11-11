import { skillCategories, experiences, education, organizations } from '@/data/portfolioData';

interface SkillsResumeProps {
  dark?: boolean;
}

export default function SkillsResume({ dark = false }: SkillsResumeProps) {
  return (
    <section id="resume" className="skills-resume-section section-padding">
      <div className="container-custom">
        <div className="text-center max-w-[600px] mx-auto mb-12 sm:mb-16">
          <span className="section-label">CURRICULUM VITAE</span>
          <h2 className="section-title">Experience &amp; Skills</h2>
        </div>

        <div className="skills-resume-grid">
          {/* Column 1: Skills by Category */}
          <div className="skills-col">
            <h3 className="skills-col-title">
              Professional Skills
            </h3>
            <p className="skills-col-desc">
              Organized competencies across Human Resources, Information Technology, and Graphic Design developed through academic training, internships, and ventures.
            </p>

            <div className="skills-category-list">
              {skillCategories.map((group) => (
                <div key={group.category} className="skill-category-card">
                  <h4 className="skill-category-title">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{group.category}</span>
                  </h4>
                  <div className="skill-badge-wrap">
                    {group.skills.map((skill) => (
                      <span key={skill} className="skill-badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Experience, Education & Leadership */}
          <div className="skills-col">
            {/* Work Experience */}
            <h3 className="skills-col-title">
              Work Experience
            </h3>
            <p className="skills-col-desc">
              Professional career milestones across full-stack software development, talent recruitment, and business management.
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

            {/* Education */}
            <h3 className="skills-col-title" style={{ marginTop: '40px' }}>
              Education
            </h3>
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
                  <p className="timeline-desc">
                    {edu.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Organization & Leadership */}
            <h3 className="skills-col-title" style={{ marginTop: '40px' }}>
              Organization &amp; Leadership
            </h3>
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
    </section>
  );
}
