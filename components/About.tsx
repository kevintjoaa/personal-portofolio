import Link from 'next/link';
import Image from 'next/image';

interface AboutProps {
  dark?: boolean;
}

export default function About({ dark = false }: AboutProps) {
  return (
    <section id="about" className="about-section section-padding">
      <div className="container-custom about-container">
        {/* Media Column (Overlapping Images) */}
        <div className="about-media">
          <div className="about-image-stack">
            {/* Main Image */}
            <div className="about-image-main">
              <Image
                src="/assets/foto-profil.jpg"
                alt="Kevin Setiawan"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 500px"
              />
            </div>
            {/* Sub/Floating Image */}
            <div className="about-image-sub">
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&auto=format&fit=crop&q=80"
                alt="Kevin at Work"
                fill
                className="object-cover"
                sizes="240px"
              />
            </div>
          </div>
        </div>

        {/* Content Column */}
        <div className="about-content">
          <span className="section-label">ABOUT ME</span>
          <h2 className="section-title">
            An HR &amp; IT Professional Based in Madiun, Indonesia
          </h2>

          <p className="about-desc">
            I am an Informatics Engineering graduate from Universitas PGRI Madiun with a GPA of 3.84/4.00. My IT experience includes a Full Stack Web Developer internship at PT Industri Kereta Api (Persero), where I developed seven main features of the Paperless Inspection application using Laravel, Livewire, and MySQL.
          </p>

          <p className="about-desc">
            I also have experience in Human Resources through founding and managing LUXO Management, where I screened nearly 100 candidates and recruited 15 host talents. My background further spans entrepreneurship, graphic design, digital content production, and organizational leadership.
          </p>

          {/* Stats Bar */}
          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-num">7</span>
              <span className="stat-label">Features at PT INKA</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">15+</span>
              <span className="stat-label">Talents Recruited</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">150+</span>
              <span className="stat-label">Design Projects</span>
            </div>
          </div>

          <div>
            <Link href="/contact" className="btn-dark">
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
