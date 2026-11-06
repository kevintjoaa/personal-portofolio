import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/portfolioData'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    document.body.classList.remove('dark-mode')
    window.scrollTo(0, 0)
  }, [])

  const categories = ['All', 'UI/UX Design', 'Web Design', 'App Development', 'Digital Marketing']

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter((p) => p.categories.includes(filter))

  return (
    <div className="projects-page">
      <Navbar dark={false} />

      <div className="page-header">
        <div className="container">
          <span className="section-label">PORTFOLIO</span>
          <h1 className="page-header__title">Recent Works & Case Studies</h1>
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span className="breadcrumbs__sep">/</span>
            <span className="breadcrumbs__current">Portfolio</span>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="container">
          {/* Category Filter Tabs */}
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '50px', flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  padding: '10px 24px',
                  borderRadius: '30px',
                  fontWeight: 600,
                  fontSize: '15px',
                  backgroundColor: filter === cat ? '#ffae00' : '#ffffff',
                  color: filter === cat ? '#ffffff' : '#04000b',
                  border: filter === cat ? 'none' : '1px solid #e2e8f0',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="portfolio__grid">
            {filteredProjects.map((project) => (
              <div key={project.id} className="portfolio-card">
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
        </div>
      </div>

      <Footer dark={false} />
    </div>
  )
}
