import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Pricing from '@/components/Pricing';
import SkillsResume from '@/components/SkillsResume';
import Partners from '@/components/Partners';
import Testimonials from '@/components/Testimonials';
import Portfolio from '@/components/Portfolio';
import FAQContact from '@/components/FAQContact';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Kevin Setiawan — HR & IT Professional (Dark)',
  description: 'Dark theme portfolio of Kevin Setiawan — HR & IT Professional',
};

export default function HomeDarkPage() {
  return (
    <main className="dark">
      <Navbar />
      <Hero />
      <About />
      <Services />
      {/* Certifications Slider (swapped with Portfolio) */}
      <Pricing />
      {/* Career, Education & Leadership (side-by-side cards) */}
      <SkillsResume />
      {/* Professional Skills by Domain */}
      <Partners />
      {/* Professional Highlights - dinonaktifkan sementara (uncomment baris di bawah bila ingin diaktifkan kembali) */}
      {/* <Testimonials /> */}
      {/* Portfolio Section (swapped with Certifications) */}
      <Portfolio />
      <FAQContact />
      <Footer />
    </main>
  );
}
