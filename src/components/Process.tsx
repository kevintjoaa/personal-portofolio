import React from 'react';
import { Search, PenTool, Code, Rocket } from 'lucide-react';
import { WorkProcessStep } from '../data/portfolioData';

interface ProcessProps {
  steps: WorkProcessStep[];
}

const getStepIcon = (icon: string) => {
  switch (icon) {
    case 'Search':
      return <Search className="w-6 h-6" />;
    case 'PenTool':
      return <PenTool className="w-6 h-6" />;
    case 'Code':
      return <Code className="w-6 h-6" />;
    case 'Rocket':
      return <Rocket className="w-6 h-6" />;
    default:
      return <Code className="w-6 h-6" />;
  }
};

export const Process: React.FC<ProcessProps> = ({ steps }) => {
  return (
    <section className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest font-bold text-primary-400 mb-2">
            ALUR KERJA
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Metodologi Kerja Terstruktur & Efisien
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-cyan mx-auto rounded-full" />
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, index) => (
            <div
              key={index}
              className="relative p-7 rounded-3xl bg-slate-900/70 dark:bg-slate-900/70 light:bg-white border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 shadow-card hover:border-primary-500/40 transition-all group"
            >
              {/* Step Number Monogram */}
              <div className="text-4xl font-black text-slate-800 dark:text-slate-800 light:text-slate-200 group-hover:text-primary-500/40 transition-colors mb-4">
                {item.step}
              </div>

              <div className="w-12 h-12 rounded-2xl bg-primary-500/10 text-primary-400 flex items-center justify-center mb-5 group-hover:bg-primary-500 group-hover:text-white transition-all shadow-glow">
                {getStepIcon(item.icon)}
              </div>

              <h3 className="text-lg font-bold text-white dark:text-white light:text-slate-900 mb-2">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
