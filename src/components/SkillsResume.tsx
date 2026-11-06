import { skills, education } from '../data/portfolioData'
import './SkillsResume.css'

interface SkillsResumeProps {
  dark?: boolean;
}

export default function SkillsResume({ dark = false }: SkillsResumeProps) {
  return (
    <section className={`skills-resume section ${dark ? 'skills-resume--dark' : ''}`} id="resume">
      <div className="container">
        <div className="skills-resume__header">
          <span className="section-label">TOP SKILLS</span>
          <h2 className="section-title">See My Expertise</h2>
        </div>

        <div className="skills-resume__grid">
          {/* Column 1: Skills Bars */}
          <div className="skills-resume__col">
            <h3 className="skills-resume__col-title">My Expertise</h3>
            <p className="skills-resume__col-desc">
              Continuous learning and perfecting my craftsmanship across key industry design and engineering standards.
            </p>

            <div className="skills-resume__bars">
              {skills.map((skill) => (
                <div key={skill.name} className="skill-bar">
                  <div className="skill-bar__header">
                    <span className="skill-bar__name">{skill.name}</span>
                    <span className="skill-bar__pct">{skill.percentage}%</span>
                  </div>
                  <div className="skill-bar__track">
                    <div
                      className="skill-bar__fill"
                      style={{ width: `${skill.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Education / Timeline */}
          <div className="skills-resume__col">
            <h3 className="skills-resume__col-title">Education Background</h3>
            <p className="skills-resume__col-desc">
              Academic credentials and career milestones that laid the foundation for technical and creative excellence.
            </p>

            <div className="timeline">
              {education.map((edu, idx) => (
                <div key={idx} className="timeline__item">
                  <div className="timeline__dot" />
                  <div className="timeline__content">
                    <span className="timeline__year">{edu.year}</span>
                    <h4 className="timeline__degree">{edu.degree}</h4>
                    <span className="timeline__institution">{edu.institution}</span>
                    <p className="timeline__desc">{edu.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
