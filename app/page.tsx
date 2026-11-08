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

export default function HomePage() {
  return (
    <main>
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
