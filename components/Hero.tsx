'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface HeroProps {
  dark?: boolean;
}

const roles = ['UI/UX Designer', 'Web Developer', 'Product Designer'];

export default function Hero({ dark = false }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={`pt-36 md:pt-44 pb-20 md:pb-28 transition-colors duration-300 ${dark ? 'bg-[#120f12]' : 'bg-[#ecf0f3]'}`}>
      <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7">
          <h1 className={`text-4xl sm:text-5xl lg:text-[65px] font-bold leading-[1.15] mb-4 ${dark ? 'text-white' : 'text-brand-main'}`}>
            Hey I'm <span className="text-brand-accent">Dalton</span>
          </h1>

          <h2 className={`text-2xl sm:text-3xl lg:text-[36px] font-semibold mb-6 flex items-center flex-wrap gap-3 ${dark ? 'text-white' : 'text-brand-main'}`}>
            I am a{' '}
            <span className="bg-brand-accent/15 text-brand-accent px-4 py-1 rounded-full text-xl sm:text-2xl lg:text-[28px] font-bold">
              {roles[roleIndex]}
            </span>
          </h2>

          <p className={`text-base sm:text-lg leading-relaxed mb-10 max-w-[540px] ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
            We craft digital experiences that combine modern aesthetic design with scalable, high-performance architecture. Transforming your complex ideas into seamless user interfaces.
          </p>

          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            <Link href="/contact" className="btn-dark group">
              <span>Hire Me Now</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="ml-2.5 transition-transform duration-200 group-hover:translate-x-1">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>

            <div className="flex items-center gap-3.5">
              <a
                href="#"
                aria-label="Facebook"
                className={`w-[50px] h-[50px] rounded-full flex items-center justify-center shadow-md transition-all duration-300 hover:bg-brand-accent hover:text-white hover:-translate-y-1 ${
                  dark ? 'bg-[#242424] text-white' : 'bg-white text-brand-main'
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className={`w-[50px] h-[50px] rounded-full flex items-center justify-center shadow-md transition-all duration-300 hover:bg-brand-accent hover:text-white hover:-translate-y-1 ${
                  dark ? 'bg-[#242424] text-white' : 'bg-white text-brand-main'
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              <a
                href="#"
                aria-label="Dribbble"
                className={`w-[50px] h-[50px] rounded-full flex items-center justify-center shadow-md transition-all duration-300 hover:bg-brand-accent hover:text-white hover:-translate-y-1 ${
                  dark ? 'bg-[#242424] text-white' : 'bg-white text-brand-main'
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Right Media */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative max-w-[480px] w-full">
            <div className="relative w-full h-[400px] sm:h-[480px] lg:h-[560px] rounded-[30px] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.12)]">
              <Image
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80"
                alt="Dalton Portfolio Hero"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 480px"
              />
            </div>
            {/* Experience Badge */}
            <div
              className={`absolute -bottom-4 -left-3 sm:-bottom-5 sm:-left-5 p-4 sm:p-6 rounded-[20px] shadow-xl flex flex-col ${
                dark ? 'bg-[#242424] text-white' : 'bg-white text-brand-main'
              }`}
            >
              <span className="text-2xl sm:text-3xl font-bold text-brand-accent leading-none">12+</span>
              <span className="text-xs sm:text-sm font-semibold mt-1">Years of Experience</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
