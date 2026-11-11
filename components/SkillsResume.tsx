import { skills, education } from '@/data/portfolioData';

interface SkillsResumeProps {
  dark?: boolean;
}

export default function SkillsResume({ dark = false }: SkillsResumeProps) {
  return (
    <section id="resume" className="skills-resume-section section-padding">
      <div className="container-custom">
        <div className="text-center max-w-[600px] mx-auto mb-12 sm:mb-16">
          <span className="section-label">CURRICULUM VITAE</span>
          <h2 className="section-title">See My Expertise</h2>
        </div>

        <div className="skills-resume-grid">
          {/* Column 1: Skills Bars */}
          <div className="skills-col">
            <h3 className="skills-col-title">
              My Expertise
            </h3>
            <p className="skills-col-desc">
              Continuous learning and perfecting my craftsmanship across key industry design and engineering standards.
            </p>

            <div className="skills-bars-list">
              {skills.map((skill) => (
                <div key={skill.name} className="skill-bar-item">
                  <div className="skill-bar-header">
                    <span>{skill.name}</span>
                    <span className="skill-bar-pct">{skill.percentage}%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div
                      className="skill-bar-fill"
                      style={{ width: `${skill.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Education / Timeline */}
          <div className="skills-col">
            <h3 className="skills-col-title">
              Education Background
            </h3>
            <p className="skills-col-desc">
              Academic credentials and career milestones that laid the foundation for technical and creative excellence.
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
                  <p className="timeline-desc">
                    {edu.description}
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
