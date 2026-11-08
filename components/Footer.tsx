import Link from 'next/link';

interface FooterProps {
  dark?: boolean;
}

export default function Footer({ dark = false }: FooterProps) {
  return (
    <footer
      className={`pt-24 md:pt-28 pb-10 border-t transition-colors duration-300 ${
        dark ? 'bg-[#120f12] text-white border-[#232323]' : 'bg-white text-brand-main border-[#ebebeb]'
      }`}
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
          {/* Col 1 - About */}
          <div className="lg:col-span-4">
            <div className="text-3xl font-bold mb-5 tracking-tight">Antux</div>
            <p className={`text-base leading-relaxed mb-6 max-w-[320px] ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-brand-accent hover:text-white hover:-translate-y-0.5 ${
                  dark ? 'bg-[#242424] text-white' : 'bg-[#f3f4f6] text-brand-main'
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-brand-accent hover:text-white hover:-translate-y-0.5 ${
                  dark ? 'bg-[#242424] text-white' : 'bg-[#f3f4f6] text-brand-main'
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
                className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-brand-accent hover:text-white hover:-translate-y-0.5 ${
                  dark ? 'bg-[#242424] text-white' : 'bg-[#f3f4f6] text-brand-main'
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2 - Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
            <ul className="flex flex-col gap-3 list-none p-0 m-0">
              <li>
                <Link href="/" className={`text-base transition-colors hover:text-brand-accent ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/service" className={`text-base transition-colors hover:text-brand-accent ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
                  Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className={`text-base transition-colors hover:text-brand-accent ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className={`text-base transition-colors hover:text-brand-accent ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 - Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xl font-semibold mb-6">Services</h3>
            <ul className="flex flex-col gap-3 list-none p-0 m-0">
              <li>
                <Link href="/services-details" className={`text-base transition-colors hover:text-brand-accent ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link href="/services-details" className={`text-base transition-colors hover:text-brand-accent ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
                  App Development
                </Link>
              </li>
              <li>
                <Link href="/services-details" className={`text-base transition-colors hover:text-brand-accent ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link href="/services-details" className={`text-base transition-colors hover:text-brand-accent ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
                  Web Design
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4 - Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-xl font-semibold mb-6">Contact</h3>
            <ul className="flex flex-col gap-4 list-none p-0 m-0">
              <li className={`flex items-start gap-3 text-base ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-brand-accent shrink-0 mt-1">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>123 Business Ave, New York, NY 10001</span>
              </li>
              <li className={`flex items-center gap-3 text-base ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-brand-accent shrink-0">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.59 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l1.09-.09a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <span>+1 (555) 123-4567</span>
              </li>
              <li className={`flex items-center gap-3 text-base ${dark ? 'text-[#a0a0a0]' : 'text-brand-muted'}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-brand-accent shrink-0">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <span>hello@dalton.design</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={`pt-8 border-t text-center text-[15px] ${dark ? 'border-[#232323] text-gray-500' : 'border-[#ebebeb] text-gray-400'}`}>
          <p>&copy; {new Date().getFullYear()} Antux. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
