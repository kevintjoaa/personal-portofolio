import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Resume } from './components/Resume';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { Blog } from './components/Blog';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { portfolioData } from './data/portfolioData';
import { ArrowUp } from 'lucide-react';

export const App: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#0b0f19] dark:bg-[#0b0f19] light:bg-[#ffffff] text-slate-100 dark:text-slate-100 light:text-slate-900 transition-colors duration-300 font-sans selection:bg-primary-500 selection:text-white relative">
        
        {/* Navigation Bar */}
        <Navbar name={portfolioData.personal.name} />

        {/* Main Content Sections */}
        <main>
          <Hero personal={portfolioData.personal} />
          <About personal={portfolioData.personal} />
          <Services services={portfolioData.services} />
          <Resume
            experiences={portfolioData.experiences}
            educations={portfolioData.educations}
            skills={portfolioData.skills}
          />
          <Portfolio projects={portfolioData.projects} />
          <Process steps={portfolioData.processSteps} />
          <Testimonials testimonials={portfolioData.testimonials} />
          <Blog posts={portfolioData.blogPosts} />
          <Contact personal={portfolioData.personal} />
        </main>

        {/* Footer */}
        <Footer personal={portfolioData.personal} />

        {/* Floating Back To Top Button */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="fixed bottom-6 right-6 z-40 p-3.5 rounded-2xl bg-primary-600 text-white shadow-glow hover:bg-primary-500 transition-all duration-300 hover:-translate-y-1 focus:outline-none"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

      </div>
    </ThemeProvider>
  );
};

export default App;
