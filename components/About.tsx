import Link from 'next/link';
import Image from 'next/image';

interface AboutProps {
  dark?: boolean;
}

export default function About({ dark = false }: AboutProps) {
  return (
    <section id="about" className={`section-padding transition-colors duration-300 ${dark ? 'bg-[#1a1a1a]' : 'bg-white'}`}>
      <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Media Column (Overlapping Images) */}
        <div className="lg:col-span-5 relative">
          <div className="relative pb-10 pr-10 max-w-[500px] mx-auto lg:max-w-none">
            {/* Main Image */}
            <div className="relative w-full h-[360px] sm:h-[480px] rounded-[30px] overflow-hidden shadow-[0_15px_35px_rgba(0,0,0,0.08)]">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&auto=format&fit=crop&q=80"
                alt="About Dalton"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 500px"
              />
            </div>
            {/* Sub/Floating Image */}
            <div
              className={`absolute bottom-0 right-0 w-[180px] h-[180px] sm:w-[240px] sm:h-[240px] rounded-[25px] overflow-hidden shadow-2xl border-4 sm:border-8 ${
                dark ? 'border-[#1a1a1a]' : 'border-white'
              }`}
            >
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
        <div className="lg:col-span-7">
          <span className="section-label">ABOUT ME</span>
          <h2 className="section-title">
            I Can Design & Develop Anything You Need
          </h2>

          <p className={`text-base sm:text-[17px] leading-relaxed mb-5 ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
            Hello! I'm Dalton Grant, an enthusiastic digital creator, UI/UX designer, and frontend engineer. With over a decade in crafting brand identities and high-performing web platforms, I strive to make technology intuitive, elegant, and enjoyable.
          </p>

          <p className={`text-base sm:text-[17px] leading-relaxed mb-6 ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
            My approach blends creative strategy with rigorous engineering practices to deliver solutions that elevate user engagement and drive measurable business results.
          </p>

          {/* Stats Bar */}
          <div className={`flex flex-col sm:flex-row gap-6 sm:gap-10 my-8 py-6 border-y ${dark ? 'border-[#2e2e2e]' : 'border-[#ebebeb]'}`}>
            <div>
              <span className="text-3xl sm:text-4xl font-bold text-brand-accent leading-none block">250+</span>
              <span className={`text-sm font-semibold mt-1.5 block ${dark ? 'text-gray-200' : 'text-brand-main'}`}>Projects Completed</span>
            </div>
            <div>
              <span className="text-3xl sm:text-4xl font-bold text-brand-accent leading-none block">98%</span>
              <span className={`text-sm font-semibold mt-1.5 block ${dark ? 'text-gray-200' : 'text-brand-main'}`}>Satisfied Clients</span>
            </div>
            <div>
              <span className="text-3xl sm:text-4xl font-bold text-brand-accent leading-none block">15+</span>
              <span className={`text-sm font-semibold mt-1.5 block ${dark ? 'text-gray-200' : 'text-brand-main'}`}>Design Awards</span>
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
