import React from 'react';
import { User, Mail, Phone, MapPin, Globe, CheckCircle, Code, ShieldCheck, Zap } from 'lucide-react';
import { PersonalInfo } from '../data/portfolioData';

interface AboutProps {
  personal: PersonalInfo;
}

export const About: React.FC<AboutProps> = ({ personal }) => {
  return (
    <section id="about" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest font-bold text-primary-400 mb-2">
            TENTANG SAYA
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Mengubah Ide Menjadi Realitas Digital yang Andal
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-cyan mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Narrative Bio */}
          <div className="lg:col-span-7">
            <h3 className="text-2xl font-bold mb-6 text-slate-100 dark:text-slate-100 light:text-slate-800">
              Pengembang Web Berorientasi Hasil dengan Passion Tinggi pada Kualitas
            </h3>

            <div className="space-y-4 text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed mb-8">
              {personal.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Core Values / Strengths Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="p-4 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary-500/10 text-primary-400">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white dark:text-white light:text-slate-800">Clean Architecture</h4>
                  <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600">Kode modular, teruji, dan scalable.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-accent-cyan/10 text-accent-cyan">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white dark:text-white light:text-slate-800">Web Performance</h4>
                  <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600">Skor Lighthouse 95+ & optimal.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white dark:text-white light:text-slate-800">User Centric</h4>
                  <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600">Desain intuitif & aksesibilitas WCAG.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white dark:text-white light:text-slate-800">Reliable & Agile</h4>
                  <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600">Komitmen deadline & kolaborasi tim.</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl font-semibold text-white bg-primary-600 hover:bg-primary-500 shadow-glow transition-all"
              >
                Kirim Penawaran Kerja
              </a>
            </div>
          </div>

          {/* Right Personal Metadata Card */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-50 border border-slate-800/90 dark:border-slate-800/90 light:border-slate-200 shadow-card">
              <h4 className="text-lg font-bold text-white dark:text-white light:text-slate-900 mb-6 pb-4 border-b border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 flex items-center gap-2">
                <User className="w-5 h-5 text-primary-400" />
                <span>Informasi Pribadi & Kontak</span>
              </h4>

              <div className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-slate-800/40">
                  <span className="text-xs sm:text-sm font-medium text-slate-400 flex items-center gap-2">
                    <User className="w-4 h-4 text-slate-500" /> Nama Lengkap:
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white dark:text-white light:text-slate-800">
                    {personal.name}
                  </span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-slate-800/40">
                  <span className="text-xs sm:text-sm font-medium text-slate-400 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-slate-500" /> Email:
                  </span>
                  <a
                    href={`mailto:${personal.email}`}
                    className="text-xs sm:text-sm font-semibold text-primary-400 hover:underline truncate max-w-[200px]"
                  >
                    {personal.email}
                  </a>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-slate-800/40">
                  <span className="text-xs sm:text-sm font-medium text-slate-400 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-slate-500" /> Telepon:
                  </span>
                  <a
                    href={`tel:${personal.phone.replace(/[^0-9+]/g, '')}`}
                    className="text-xs sm:text-sm font-semibold text-white dark:text-white light:text-slate-800 hover:text-primary-400"
                  >
                    {personal.phone}
                  </a>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-slate-800/40">
                  <span className="text-xs sm:text-sm font-medium text-slate-400 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-500" /> Lokasi:
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white dark:text-white light:text-slate-800 text-right">
                    {personal.location.split('(')[0]}
                  </span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-slate-800/40">
                  <span className="text-xs sm:text-sm font-medium text-slate-400 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-slate-500" /> Bahasa:
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white dark:text-white light:text-slate-800">
                    ID, EN
                  </span>
                </div>

                <div className="flex items-center justify-between py-2">
                  <span className="text-xs sm:text-sm font-medium text-slate-400 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" /> Status:
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    Available for Hire
                  </span>
                </div>
              </div>

              <div className="mt-8 p-4 rounded-xl bg-primary-500/10 border border-primary-500/20 text-center">
                <p className="text-xs text-primary-300 font-medium">
                  💡 Siap bergabung segera untuk posisi Frontend Engineer / Full-Stack Developer.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
