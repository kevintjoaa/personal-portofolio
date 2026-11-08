import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Services from '@/components/Services';
import Footer from '@/components/Footer';

export default function ServicePage() {
  return (
    <div>
      <Navbar dark={false} />

      <div className="page-header">
        <div className="container-custom">
          <span className="section-label">ALL SERVICES</span>
          <h1 className="section-title">
            Quality Services
          </h1>
          <div className="breadcrumbs">
            <Link href="/" className="footer-link">
              Home
            </Link>
            <span className="breadcrumbs-sep">/</span>
            <span className="breadcrumbs-current">Services</span>
          </div>
        </div>
      </div>

      <Services dark={false} />

      <div className="container-custom pb-24">
        <div className="freelance-banner">
          <div>
            <h3 className="freelance-banner-title">
              Hello 👋 I'm available for freelance work
            </h3>
            <p className="freelance-banner-desc">
              Have an exciting project you want to kick off? Let's discuss your timeline and vision.
            </p>
          </div>
          <Link href="/contact" className="freelance-banner-btn">
            Hire Me Now
          </Link>
        </div>
      </div>

      <Footer dark={false} />
    </div>
  );
}
