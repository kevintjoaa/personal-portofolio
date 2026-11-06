import { Link } from 'react-router-dom'
import './About.css'

interface AboutProps {
  dark?: boolean;
}

export default function About({ dark = false }: AboutProps) {
  return (
    <section className={`about section ${dark ? 'about--dark' : ''}`} id="about">
      <div className="container about__container">
        <div className="about__media">
          <div className="about__img-stack">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&auto=format&fit=crop&q=80"
              alt="About Dalton"
              className="about__img about__img--main"
            />
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80"
              alt="Dalton Portrait"
              className="about__img about__img--sub"
            />
          </div>
        </div>

        <div className="about__content">
          <span className="section-label">ABOUT ME</span>
          <h2 className="section-title">
            I Can Design & Develop Anything You Need
          </h2>
          <p className="about__text">
            Hello! I'm Dalton Grant, an enthusiastic digital creator, UI/UX designer, and frontend engineer. With over a decade in crafting brand identities and high-performing web platforms, I strive to make technology intuitive, elegant, and enjoyable.
          </p>
          <p className="about__text">
            My approach blends creative strategy with rigorous engineering practices to deliver solutions that elevate user engagement and drive measurable business results.
          </p>

          <div className="about__stats">
            <div className="about__stat-item">
              <span className="about__stat-num">250+</span>
              <span className="about__stat-label">Projects Completed</span>
            </div>
            <div className="about__stat-item">
              <span className="about__stat-num">98%</span>
              <span className="about__stat-label">Satisfied Clients</span>
            </div>
            <div className="about__stat-item">
              <span className="about__stat-num">15+</span>
              <span className="about__stat-label">Design Awards</span>
            </div>
          </div>

          <div className="about__actions">
            <Link to="/contact" className="btn-dark">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
