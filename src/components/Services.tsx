import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Server, Layout, Database, CheckCircle2, ArrowRight } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { SERVICES } from '../data/portfolioData';

export const Services: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers':
        return <Layers className="w-7 h-7 text-sky-400" />;
      case 'Server':
        return <Server className="w-7 h-7 text-indigo-400" />;
      case 'Layout':
        return <Layout className="w-7 h-7 text-cyan-400" />;
      case 'Database':
      default:
        return <Database className="w-7 h-7 text-teal-400" />;
    }
  };

  return (
    <section id="services" className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sky-400 font-semibold tracking-widest uppercase text-xs sm:text-sm px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 inline-block mb-3">
              Specialized Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              What I <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-400">Do</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg mt-3">
              Delivering high-quality end-to-end software development services tailored for modern business needs.
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto mt-4 rounded-full" />
          </div>
        </FadeIn>

        {/* 4 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, index) => (
            <FadeIn key={service.id} direction="up" delay={0.1 * index}>
              <motion.div
                whileHover={{ y: -8 }}
                className="glass-card p-8 rounded-2xl border border-slate-800/80 hover:border-sky-400/40 transition-all duration-300 group h-full flex flex-col justify-between relative overflow-hidden"
              >
                {/* Subtle Card Glow */}
                <div className="absolute -top-12 -right-12 w-36 h-36 bg-sky-500/10 rounded-full blur-2xl group-hover:bg-sky-400/20 transition-all" />

                <div>
                  {/* Icon Badge */}
                  <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-700/80 flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 group-hover:border-sky-400/50 transition-all">
                    {getIcon(service.iconName)}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-sky-300 transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-base leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="space-y-2.5 mb-6">
                    <div className="text-xs font-semibold text-sky-400 uppercase tracking-wider mb-2">
                      Key Deliverables
                    </div>
                    {service.deliverables.map((item) => (
                      <div key={item} className="flex items-center gap-2.5 text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Link */}
                <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-mono">SERVICE 0{index + 1}</span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-400 hover:text-sky-300 transition-colors group-hover:translate-x-1 duration-200"
                  >
                    <span>Discuss Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </motion.div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
};
