import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Services from '../components/Services'
import Footer from '../components/Footer'

export default function ServicePage() {
  useEffect(() => {
    document.body.classList.remove('dark-mode')
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="service-page">
      <Navbar dark={false} />

      <div className="page-header">
        <div className="container">
          <span className="section-label">ALL SERVICES</span>
          <h1 className="page-header__title">Quality Services</h1>
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span className="breadcrumbs__sep">/</span>
            <span className="breadcrumbs__current">Services</span>
          </div>
        </div>
      </div>

      <Services dark={false} />

      <div className="container" style={{ paddingBottom: '100px' }}>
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

      <Footer dark={false} />
    </div>
  )
}
