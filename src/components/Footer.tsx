import React from 'react';
import { ArrowUp, Heart, Sparkles } from 'lucide-react';
import { PersonalInfo } from '../data/portfolioData';

interface FooterProps {
  personal: PersonalInfo;
}

export const Footer: React.FC<FooterProps> = ({ personal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 py-14 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight text-white mb-4"
            >
              <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary-600 to-accent-cyan flex items-center justify-center text-white shadow-glow">
                <Sparkles className="w-4 h-4" />
              </span>
              <span>
                {personal.name.split(' ')[0]}<span className="text-primary-500">.</span>
              </span>
            </a>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed mb-6">
              Portofolio profesional lamaran kerja Software Engineer & UI/UX Specialist. Berorientasi pada kualitas kode, inovasi desain, dan nilai nyata bagi perusahaan.
            </p>
            <p className="text-xs text-slate-500">
              Tersedia untuk kesempatan kerja full-time di Indonesia maupun internasional (remote).
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Navigasi Cepat
            </h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <a href="#home" className="hover:text-primary-400 transition-colors">Home</a>
              <a href="#about" className="hover:text-primary-400 transition-colors">Tentang Saya</a>
              <a href="#services" className="hover:text-primary-400 transition-colors">Layanan</a>
              <a href="#resume" className="hover:text-primary-400 transition-colors">Resume & CV</a>
              <a href="#portfolio" className="hover:text-primary-400 transition-colors">Portofolio</a>
              <a href="#testimonials" className="hover:text-primary-400 transition-colors">Testimoni</a>
              <a href="#blog" className="hover:text-primary-400 transition-colors">Publikasi</a>
              <a href="#contact" className="hover:text-primary-400 transition-colors">Kontak</a>
            </div>
          </div>

          {/* Contact Direct Recap */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Hubungi Langsung
            </h4>
            <p className="text-sm text-slate-300 font-semibold mb-1">{personal.email}</p>
            <p className="text-sm text-slate-400 mb-4">{personal.phone}</p>
            <a
              href="#contact"
              className="inline-block px-4 py-2 rounded-xl text-xs font-semibold bg-primary-600/20 text-primary-300 border border-primary-500/30 hover:bg-primary-600 hover:text-white transition-colors"
            >
              Kirim Pesan Sekarang &rarr;
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="flex items-center gap-1">
            <span>&copy; {new Date().getFullYear()} {personal.name}. Dibuat dengan</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>menggunakan React & Tailwind CSS.</span>
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-primary-500 transition-colors"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
