import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { projects } from '@/data/portfolioData';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface PageProps {
  params: {
    id: string;
  };
}

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id.toString(),
  }));
}

export default function ProjectDetailsPage({ params }: PageProps) {
  const project = projects.find((p) => p.id === Number(params.id)) || projects[0];

  if (!project) {
    notFound();
  }

  return (
    <div>
      <Navbar />

      {/* Page Header */}
      <div className="page-header">
        <div className="container-custom">
          <span className="section-label">CASE STUDY</span>
          <h1 className="section-title">
            {project.title}
          </h1>
          <div className="breadcrumbs">
            <Link href="/" className="footer-link">
              Home
            </Link>
            <span className="breadcrumbs-sep">/</span>
            <Link href="/projects" className="footer-link">
              Projects
            </Link>
            <span className="breadcrumbs-sep">/</span>
            <span className="breadcrumbs-current">{project.title}</span>
          </div>
        </div>
      </div>

      <div className="section-padding">
        <div className="container-custom">
          {/* Main Showcase Image */}
          <div className="project-banner">
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1320px"
            />
          </div>

          <div className="project-details-panel">
            {/* Project Meta Bar */}
            <div className="project-meta-bar">
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Organization
                </span>
                <span className="project-meta-value">
                  {project.organization || 'Professional Project'}
                </span>
              </div>
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Category
                </span>
                <span className="project-meta-value">
                  {project.categories.join(', ')}
                </span>
              </div>
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Duration
                </span>
                <span className="project-meta-value">
                  {project.duration || 'Completed'}
                </span>
              </div>
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Technologies / Focus
                </span>
                <span className="project-meta-value">
                  {project.technologies ? project.technologies.join(', ') : 'Professional Operations'}
                </span>
              </div>
            </div>

            {/* Description */}
            {project.description && (
              <div className="mb-10">
                <h2 className="text-2xl sm:text-3xl font-semibold text-brand-main mb-4">
                  Overview
                </h2>
                <p className="about-desc">
                  {project.description}
                </p>
              </div>
            )}

            {/* Background */}
            {project.background && (
              <div className="mb-10">
                <h2 className="text-2xl sm:text-3xl font-semibold text-brand-main mb-4">
                  Background &amp; Context
                </h2>
                <p className="about-desc">
                  {project.background}
                </p>
              </div>
            )}

            {/* Challenges */}
            {project.challenges && project.challenges.length > 0 && (
              <div className="mb-10">
                <h2 className="text-2xl sm:text-3xl font-semibold text-brand-main mb-4">
                  Key Challenges &amp; Objectives
                </h2>
                <div className="challenges-grid">
                  {project.challenges.map((challenge, cIdx) => (
                    <div key={cIdx} className="challenge-card">
                      <div className="challenge-icon">
                        ✓
                      </div>
                      <div>
                        <h4 className="text-base font-semibold text-brand-main mb-1.5">
                          Focus Area {cIdx + 1}
                        </h4>
                        <p className="process-step-desc">
                          {challenge}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Solution */}
            {project.solution && (
              <div className="mb-10">
                <h2 className="text-2xl sm:text-3xl font-semibold text-brand-main mb-4">
                  Results &amp; Key Deliverables
                </h2>
                <p className="about-desc">
                  {project.solution}
                </p>
              </div>
            )}

            {/* CTA Banner */}
            <div className="freelance-banner">
              <div>
                <h3 className="freelance-banner-title">
                  Interested in Working Together?
                </h3>
                <p className="freelance-banner-desc">
                  Open for opportunities in Human Resources, Full Stack Web Development, and Graphic Design.
                </p>
              </div>
              <Link href="/contact" className="freelance-banner-btn">
                Contact Me
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
