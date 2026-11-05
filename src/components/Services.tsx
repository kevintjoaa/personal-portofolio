import React, { useState } from 'react';
import { Code2, Palette, Cpu, Smartphone, Layers, Database, ArrowRight, CheckCircle2, X } from 'lucide-react';
import { ServiceItem } from '../data/portfolioData';

interface ServicesProps {
  services: ServiceItem[];
}

const getServiceIcon = (icon: string) => {
  switch (icon) {
    case 'Code2':
      return <Code2 className="w-7 h-7" />;
    case 'Palette':
      return <Palette className="w-7 h-7" />;
    case 'Cpu':
      return <Cpu className="w-7 h-7" />;
    case 'Smartphone':
      return <Smartphone className="w-7 h-7" />;
    case 'Layers':
      return <Layers className="w-7 h-7" />;
    case 'Database':
      return <Database className="w-7 h-7" />;
    default:
      return <Code2 className="w-7 h-7" />;
  }
};

export const Services: React.FC<ServicesProps> = ({ services }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="py-20 sm:py-28 bg-slate-900/30 dark:bg-slate-950/40 light:bg-slate-50/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest font-bold text-primary-400 mb-2">
            LAYANAN & KOMPETENSI
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Solusi Rekayasa Perangkat Lunak Berkualitas Tinggi
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-cyan mx-auto rounded-full" />
        </div>

        {/* 6 Grid Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="group rounded-3xl p-7 bg-slate-900/80 dark:bg-slate-900/80 light:bg-white border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 hover:border-primary-500/50 transition-all duration-300 hover:-translate-y-1.5 shadow-card flex flex-col justify-between"
            >
              <div>
                {/* Icon & Category */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary-500/10 dark:bg-primary-500/15 text-primary-400 flex items-center justify-center group-hover:bg-primary-500 group-hover:text-white transition-all duration-300 shadow-glow">
                    {getServiceIcon(service.icon)}
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800/80 dark:bg-slate-800/80 light:bg-slate-100 text-slate-400 dark:text-slate-400 light:text-slate-600">
                    {service.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white dark:text-white light:text-slate-900 mb-3 group-hover:text-primary-400 transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 mb-6 leading-relaxed">
                  {service.shortDesc}
                </p>

                {/* Features Highlights */}
                <ul className="space-y-2 mb-6">
                  {service.features.slice(0, 3).map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-slate-300 dark:text-slate-300 light:text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent-cyan flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Trigger */}
              <button
                onClick={() => setSelectedService(service)}
                className="w-full pt-4 border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 flex items-center justify-between text-sm font-semibold text-primary-400 hover:text-primary-300 transition-colors"
              >
                <span>Pelajari Detail Layanan</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          ))}
        </div>

      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl rounded-3xl bg-slate-900 dark:bg-slate-900 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-primary-500/20 text-primary-400 flex items-center justify-center">
                {getServiceIcon(selectedService.icon)}
              </div>
              <div>
                <span className="text-xs font-semibold text-primary-400 uppercase tracking-wider">
                  {selectedService.category}
                </span>
                <h3 className="text-2xl font-bold text-white dark:text-white light:text-slate-900">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed mb-6">
              {selectedService.fullDesc}
            </p>

            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">
              Cakupan & Deliverables
            </h4>
            <div className="space-y-2.5 mb-6">
              {selectedService.features.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/40 border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span className="text-sm text-slate-200">{item}</span>
                </div>
              ))}
            </div>

            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">
              Tech Stack & Perangkat yang Digunakan
            </h4>
            <div className="flex flex-wrap gap-2 mb-8">
              {selectedService.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg text-xs font-semibold bg-primary-500/15 text-primary-300 border border-primary-500/30"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                onClick={() => setSelectedService(null)}
                className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white"
              >
                Tutup
              </button>
              <a
                href="#contact"
                onClick={() => setSelectedService(null)}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-primary-600 hover:bg-primary-500 shadow-glow"
              >
                Diskusikan Kebutuhan Ini
              </a>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
