import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Services from '@/components/Services';
import Footer from '@/components/Footer';

export default function ServicePage() {
  return (
    <div className="min-h-screen bg-[#ecf0f3] text-[#04000b]">
      <Navbar dark={false} />

      <div className="pt-36 md:pt-40 pb-14 bg-white border-b border-[#ebebeb]">
        <div className="container-custom">
          <span className="section-label">ALL SERVICES</span>
          <h1 className="text-4xl sm:text-5xl lg:text-[55px] font-bold text-brand-main mb-3">
            Quality Services
          </h1>
          <div className="flex items-center gap-2.5 text-base text-brand-muted">
            <Link href="/" className="text-brand-main font-medium hover:text-brand-accent">
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-brand-accent font-semibold">Services</span>
          </div>
        </div>
      </div>

      <Services dark={false} />

      <div className="container-custom pb-24">
        <div className="p-8 sm:p-12 rounded-[30px] bg-brand-dark text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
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

      <Footer dark={false} />
    </div>
  );
}
