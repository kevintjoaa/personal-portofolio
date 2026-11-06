import { Link } from 'react-router-dom'
import { projects } from '../data/portfolioData'
import './Portfolio.css'

interface PortfolioProps {
  dark?: boolean;
}

export default function Portfolio({ dark = false }: PortfolioProps) {
  return (
    <section className={`portfolio section ${dark ? 'portfolio--dark' : ''}`} id="portfolio">
      <div className="container">
        <div className="portfolio__header">
          <span className="section-label">PORTFOLIO</span>
          <h2 className="section-title">My Recent Work</h2>
        </div>

        <div className="portfolio__grid">
          {projects.map((project) => (
            <div key={project.id} className={`portfolio-card ${project.tall ? 'portfolio-card--tall' : ''}`}>
              <div className="portfolio-card__img-container">
                <img src={project.image} alt={project.title} className="portfolio-card__img" />
                <Link to={`/project-details/${project.id}`} className="portfolio-card__btn" aria-label={`View ${project.title}`}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="7" y1="17" x2="17" y2="7"/>
                    <polyline points="7 7 17 7 17 17"/>
                  </svg>
                </Link>
              </div>

              <div className="portfolio-card__content">
                <div className="portfolio-card__categories">
                  {project.categories.join(' • ')}
                </div>
                <h3 className="portfolio-card__title">
                  <Link to={`/project-details/${project.id}`}>{project.title}</Link>
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="portfolio__footer">
          <Link to="/projects" className="btn-outline portfolio__load-more">
            Load More Projects
          </Link>
        </div>
      </div>
    </section>
  )
}
