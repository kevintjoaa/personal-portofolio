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
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&auto=format&fit=crop&q=80"
                alt="About Dalton"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 500px"
              />
            </div>
            {/* Sub/Floating Image */}
            <div className="about-image-sub">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80"
                alt="Dalton Portrait"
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
            I Can Design & Develop Anything You Need
          </h2>

          <p className="about-desc">
            Hello! I'm Dalton Grant, an enthusiastic digital creator, UI/UX designer, and frontend engineer. With over a decade in crafting brand identities and high-performing web platforms, I strive to make technology intuitive, elegant, and enjoyable.
          </p>

          <p className="about-desc">
            My approach blends creative strategy with rigorous engineering practices to deliver solutions that elevate user engagement and drive measurable business results.
          </p>

          {/* Stats Bar */}
          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-num">250+</span>
              <span className="stat-label">Projects Completed</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">98%</span>
              <span className="stat-label">Satisfied Clients</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">15+</span>
              <span className="stat-label">Design Awards</span>
            </div>
          </div>

          <div>
            <Link href="/contact" className="btn-dark">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
