import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import SkillsResume from '@/components/SkillsResume';
import Partners from '@/components/Partners';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import FAQContact from '@/components/FAQContact';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Antux - Personal Portfolio (Dark) - Next.js Template',
  description: 'Dark theme of the Antux personal portfolio',
};

export default function HomeDarkPage() {
  return (
    <main className="dark">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <SkillsResume />
      <Partners />
      <Testimonials />
      <Pricing />
      <FAQContact />
      <Footer />
    </main>
  );
}
