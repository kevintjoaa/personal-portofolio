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
      <Navbar dark={false} />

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
                  Client
                </span>
                <span className="project-meta-value">
                  Envato Market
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
                  3 Months
                </span>
              </div>
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Live URL
                </span>
                <a href="#" className="project-meta-link">
                  Visit Preview
                </a>
              </div>
            </div>

            {/* Description */}
            <div className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-semibold text-brand-main mb-4">
                Description
              </h2>
              <p className="about-desc">
                This project represents a comprehensive overhaul of user workflows, creating an intuitive dashboard experience designed to boost team efficiency. The primary focus was minimizing friction while retaining deep functionality and real-time synchronization across cross-functional departments.
              </p>
            </div>

            {/* Background */}
            <div className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-semibold text-brand-main mb-4">
                Background
              </h2>
              <p className="about-desc">
                The legacy system suffered from redundant clicks, slow load times, and an outdated visual hierarchy that frequently caused onboarding bottlenecks. Our objective was to reimagine the experience from the ground up, utilizing modern modular components, design tokens, and a cohesive design system.
              </p>
            </div>

            {/* Challenges */}
            <div className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-semibold text-brand-main mb-4">
                The Challenges
              </h2>
              <p className="about-desc mb-6">
                Consolidating multiple disconnected toolchains into a single, cohesive interface without overwhelming novice users required thorough usability research, multiple prototyping iterations, and tight collaboration with backend architects.
              </p>

              <div className="challenges-grid">
                <div className="challenge-card">
                  <div className="challenge-icon">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-brand-main mb-1.5">
                      Complex Information Architecture
                    </h4>
                    <p className="process-step-desc">
                      Simplifying over 50+ nested settings into clear, contextual panels.
                    </p>
                  </div>
                </div>

                <div className="challenge-card">
                  <div className="challenge-icon">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-brand-main mb-1.5">
                      Real-time Performance
                    </h4>
                    <p className="process-step-desc">
                      Ensuring low-latency UI updates during peak multi-user collaboration sessions.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Solution */}
            <div className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-semibold text-brand-main mb-4">
                The Solution
              </h2>
              <p className="about-desc">
                We delivered a high-performance web application constructed with Next.js, React, TypeScript, and Tailwind CSS. The responsive design adapts seamlessly across desktop, tablet, and mobile breakpoints, delivering sub-second response times and delightful micro-interactions.
              </p>
            </div>

            {/* Freelance CTA Banner */}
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
        </div>
      </div>

      <Footer dark={false} />
    </div>
  );
}
