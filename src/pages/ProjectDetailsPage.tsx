import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { projects } from '../data/portfolioData'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './ProjectDetailsPage.css'

export default function ProjectDetailsPage() {
  const { id } = useParams<{ id: string }>()

  useEffect(() => {
    document.body.classList.remove('dark-mode')
    window.scrollTo(0, 0)
  }, [id])

  const project = projects.find((p) => p.id === Number(id)) || projects[0]

  return (
    <div className="project-details-page">
      <Navbar dark={false} />

      {/* Banner */}
      <div className="page-header">
        <div className="container">
          <span className="section-label">CASE STUDY</span>
          <h1 className="page-header__title">{project.title}</h1>
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span className="breadcrumbs__sep">/</span>
            <Link to="/projects">Projects</Link>
            <span className="breadcrumbs__sep">/</span>
            <span className="breadcrumbs__current">{project.title}</span>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="container">
          {/* Main Showcase Image */}
          <div className="project-details__banner-wrap">
            <img src={project.image} alt={project.title} className="project-details__banner" />
          </div>

          <div className="project-details__container">
            {/* Project Meta Bar */}
            <div className="project-meta">
              <div className="project-meta__item">
                <span className="project-meta__label">Client</span>
                <span className="project-meta__value">Envato Market</span>
              </div>
              <div className="project-meta__item">
                <span className="project-meta__label">Category</span>
                <span className="project-meta__value">{project.categories.join(', ')}</span>
              </div>
              <div className="project-meta__item">
                <span className="project-meta__label">Duration</span>
                <span className="project-meta__value">3 Months</span>
              </div>
              <div className="project-meta__item">
                <span className="project-meta__label">Live URL</span>
                <a href="#" className="project-meta__link">Visit Preview</a>
              </div>
            </div>

            {/* Description & Overview */}
            <div className="project-details__section">
              <h2 className="project-details__heading">Description</h2>
              <p className="project-details__paragraph">
                This project represents a comprehensive overhaul of user workflows, creating an intuitive dashboard experience designed to boost team efficiency. The primary focus was minimizing friction while retaining deep functionality and real-time synchronization across cross-functional departments.
              </p>
            </div>

            {/* Background */}
            <div className="project-details__section">
              <h2 className="project-details__heading">Background</h2>
              <p className="project-details__paragraph">
                The legacy system suffered from redundant clicks, slow load times, and an outdated visual hierarchy that frequently caused onboarding bottlenecks. Our objective was to reimagine the experience from the ground up, utilizing modern modular components, design tokens, and a cohesive design system.
              </p>
            </div>

            {/* Challenges */}
            <div className="project-details__section">
              <h2 className="project-details__heading">The Challenges</h2>
              <p className="project-details__paragraph">
                Consolidating multiple disconnected toolchains into a single, cohesive interface without overwhelming novice users required thorough usability research, multiple prototyping iterations, and tight collaboration with backend architects.
              </p>

              <div className="project-challenges-grid">
                <div className="challenge-item">
                  <span className="challenge-item__icon">✓</span>
                  <div>
                    <h4 className="challenge-item__title">Complex Information Architecture</h4>
                    <p className="challenge-item__desc">Simplifying over 50+ nested settings into clear, contextual panels.</p>
                  </div>
                </div>
                <div className="challenge-item">
                  <span className="challenge-item__icon">✓</span>
                  <div>
                    <h4 className="challenge-item__title">Real-time Performance</h4>
                    <p className="challenge-item__desc">Ensuring low-latency UI updates during peak multi-user collaboration sessions.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Solution */}
            <div className="project-details__section">
              <h2 className="project-details__heading">The Solution</h2>
              <p className="project-details__paragraph">
                We delivered a high-performance web application constructed with React, TypeScript, and optimized asset pipelines. The responsive design adapts seamlessly across desktop, tablet, and mobile breakpoints, delivering sub-second response times and delightful micro-interactions.
              </p>
            </div>

            {/* CTA */}
            <div className="freelance-cta">
              <div className="freelance-cta__text">
                <h3>Hello 👋 I'm available for freelance work</h3>
                <p>Have an exciting project you want to kick off? Let's discuss your timeline and vision.</p>
              </div>
              <Link to="/contact" className="btn-dark freelance-cta__btn">
                Hire Me Now
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer dark={false} />
    </div>
  )
}
