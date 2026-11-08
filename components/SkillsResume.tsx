import { skills, education } from '@/data/portfolioData';

interface SkillsResumeProps {
  dark?: boolean;
}

export default function SkillsResume({ dark = false }: SkillsResumeProps) {
  return (
    <section id="resume" className={`section-padding transition-colors duration-300 ${dark ? 'bg-[#120f12]' : 'bg-[#ecf0f3]'}`}>
      <div className="container-custom">
        <div className="text-center max-w-[600px] mx-auto mb-12 sm:mb-16">
          <span className="section-label">TOP SKILLS</span>
          <h2 className="section-title">See My Expertise</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14">
          {/* Column 1: Skills Bars */}
          <div
            className={`p-8 sm:p-10 rounded-[30px] ${
              dark ? 'bg-[#1a1a1a] shadow-xl' : 'bg-white shadow-[0_0_9px_rgba(109,117,143,0.05)]'
            }`}
          >
            <h3 className={`text-2xl sm:text-3xl font-semibold mb-3 ${dark ? 'text-white' : 'text-brand-main'}`}>
              My Expertise
            </h3>
            <p className={`text-base mb-8 leading-relaxed ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
              Continuous learning and perfecting my craftsmanship across key industry design and engineering standards.
            </p>

            <div className="flex flex-col gap-6">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className={`flex justify-between mb-2 text-base font-semibold ${dark ? 'text-white' : 'text-brand-main'}`}>
                    <span>{skill.name}</span>
                    <span className="text-brand-accent">{skill.percentage}%</span>
                  </div>
                  <div className={`h-2 rounded-full overflow-hidden ${dark ? 'bg-[#2e2e2e]' : 'bg-[#e5e9ec]'}`}>
                    <div
                      className="h-full bg-brand-accent rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Education / Timeline */}
          <div
            className={`p-8 sm:p-10 rounded-[30px] ${
              dark ? 'bg-[#1a1a1a] shadow-xl' : 'bg-white shadow-[0_0_9px_rgba(109,117,143,0.05)]'
            }`}
          >
            <h3 className={`text-2xl sm:text-3xl font-semibold mb-3 ${dark ? 'text-white' : 'text-brand-main'}`}>
              Education Background
            </h3>
            <p className={`text-base mb-8 leading-relaxed ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
              Academic credentials and career milestones that laid the foundation for technical and creative excellence.
            </p>

            <div className={`relative pl-5 border-l-2 ${dark ? 'border-[#2e2e2e]' : 'border-[#e5e9ec]'}`}>
              {education.map((edu, idx) => (
                <div key={idx} className="relative pb-8 pl-5 last:pb-0">
                  {/* Dot */}
                  <div
                    className={`absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-brand-accent border-[3px] ${
                      dark ? 'border-[#1a1a1a]' : 'border-white'
                    }`}
                  />
                  <span className="inline-block text-[13px] font-bold text-brand-accent bg-brand-accent/15 px-2.5 py-1 rounded-full mb-2">
                    {edu.year}
                  </span>
                  <h4 className={`text-xl font-semibold mb-1 ${dark ? 'text-white' : 'text-brand-main'}`}>
                    {edu.degree}
                  </h4>
                  <span className="block text-sm font-medium text-gray-400 mb-2">
                    {edu.institution}
                  </span>
                  <p className={`text-[15px] leading-relaxed ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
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
