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
    <div className="min-h-screen bg-[#ecf0f3] text-[#04000b]">
      <Navbar dark={false} />

      {/* Page Header */}
      <div className="pt-36 md:pt-40 pb-14 bg-white border-b border-[#ebebeb]">
        <div className="container-custom">
          <span className="section-label">CASE STUDY</span>
          <h1 className="text-4xl sm:text-5xl lg:text-[55px] font-bold text-brand-main mb-3">
            {project.title}
          </h1>
          <div className="flex items-center gap-2.5 text-base text-brand-muted">
            <Link href="/" className="text-brand-main font-medium hover:text-brand-accent">
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <Link href="/projects" className="text-brand-main font-medium hover:text-brand-accent">
              Projects
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-brand-accent font-semibold">{project.title}</span>
          </div>
        </div>
      </div>

      <div className="section-padding">
        <div className="container-custom">
          {/* Main Showcase Image */}
          <div className="relative w-full h-[360px] sm:h-[480px] lg:h-[600px] rounded-[30px] overflow-hidden shadow-lg mb-12">
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1320px"
            />
          </div>

          <div className="bg-white p-8 sm:p-12 lg:p-16 rounded-[30px] shadow-[0_0_9px_rgba(109,117,143,0.05)]">
            {/* Project Meta Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-10 mb-10 border-b border-[#ebebeb]">
              <div>
                <span className="text-xs font-semibold uppercase text-gray-400 tracking-wider block mb-1.5">
                  Client
                </span>
                <span className="text-lg font-semibold text-brand-main">
                  Envato Market
                </span>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase text-gray-400 tracking-wider block mb-1.5">
                  Category
                </span>
                <span className="text-lg font-semibold text-brand-main">
                  {project.categories.join(', ')}
                </span>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase text-gray-400 tracking-wider block mb-1.5">
                  Duration
                </span>
                <span className="text-lg font-semibold text-brand-main">
                  3 Months
                </span>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase text-gray-400 tracking-wider block mb-1.5">
                  Live URL
                </span>
                <a href="#" className="text-lg font-semibold text-brand-accent hover:underline">
                  Visit Preview
                </a>
              </div>
            </div>

            {/* Description */}
            <div className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-semibold text-brand-main mb-4">
                Description
              </h2>
              <p className="text-base sm:text-[17px] text-brand-muted leading-relaxed">
                This project represents a comprehensive overhaul of user workflows, creating an intuitive dashboard experience designed to boost team efficiency. The primary focus was minimizing friction while retaining deep functionality and real-time synchronization across cross-functional departments.
              </p>
            </div>

            {/* Background */}
            <div className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-semibold text-brand-main mb-4">
                Background
              </h2>
              <p className="text-base sm:text-[17px] text-brand-muted leading-relaxed">
                The legacy system suffered from redundant clicks, slow load times, and an outdated visual hierarchy that frequently caused onboarding bottlenecks. Our objective was to reimagine the experience from the ground up, utilizing modern modular components, design tokens, and a cohesive design system.
              </p>
            </div>

            {/* Challenges */}
            <div className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-semibold text-brand-main mb-4">
                The Challenges
              </h2>
              <p className="text-base sm:text-[17px] text-brand-muted leading-relaxed mb-6">
                Consolidating multiple disconnected toolchains into a single, cohesive interface without overwhelming novice users required thorough usability research, multiple prototyping iterations, and tight collaboration with backend architects.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-[20px] bg-[#f8fafc] border border-[#edf2f7] flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-brand-accent/15 text-brand-accent flex items-center justify-center font-bold shrink-0">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-brand-main mb-1.5">
                      Complex Information Architecture
                    </h4>
                    <p className="text-[15px] text-brand-muted leading-relaxed">
                      Simplifying over 50+ nested settings into clear, contextual panels.
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-[20px] bg-[#f8fafc] border border-[#edf2f7] flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-brand-accent/15 text-brand-accent flex items-center justify-center font-bold shrink-0">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-brand-main mb-1.5">
                      Real-time Performance
                    </h4>
                    <p className="text-[15px] text-brand-muted leading-relaxed">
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
              <p className="text-base sm:text-[17px] text-brand-muted leading-relaxed">
                We delivered a high-performance web application constructed with Next.js, React, TypeScript, and Tailwind CSS. The responsive design adapts seamlessly across desktop, tablet, and mobile breakpoints, delivering sub-second response times and delightful micro-interactions.
              </p>
            </div>

            {/* Freelance CTA Banner */}
            <div className="mt-14 p-8 sm:p-12 rounded-[30px] bg-brand-dark text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                  Hello 👋 I'm available for freelance work
                </h3>
                <p className="text-base text-gray-400">
                  Have an exciting project you want to kick off? Let's discuss your timeline and vision.
                </p>
              </div>
              <Link href="/contact" className="inline-flex items-center justify-center bg-brand-accent text-brand-main font-semibold px-8 h-[55px] rounded-full hover:bg-yellow-400 transition-colors whitespace-nowrap shrink-0">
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
