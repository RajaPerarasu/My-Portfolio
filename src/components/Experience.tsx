import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FolderGit2, Layers, Smartphone, Workflow, Sparkles } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { HIGHLIGHT_STATS } from '../data/portfolioData';

// Helper component for animated number counting
const CounterNumber: React.FC<{ value: number; suffix: string }> = ({ value, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const duration = 1500; // ms
    const increment = Math.max(1, Math.floor(end / (duration / 16)));

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
      {count}
      <span className="text-sky-400 font-black">{suffix}</span>
    </span>
  );
};

export const Experience: React.FC = () => {
  const getStatIcon = (iconName: string) => {
    switch (iconName) {
      case 'FolderGit2':
        return <FolderGit2 className="w-8 h-8 text-sky-400" />;
      case 'Layers':
        return <Layers className="w-8 h-8 text-indigo-400" />;
      case 'Smartphone':
        return <Smartphone className="w-8 h-8 text-cyan-400" />;
      case 'Workflow':
      default:
        return <Workflow className="w-8 h-8 text-teal-400" />;
    }
  };

  return (
    <section id="highlights" className="py-20 lg:py-28 relative overflow-hidden bg-slate-950/80 border-y border-slate-800/80">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sky-400 font-semibold tracking-widest uppercase text-xs sm:text-sm px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 inline-block mb-3">
              Key Achievements & Milestones
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Developer <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-400">Highlights</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto mt-4 rounded-full" />
          </div>
        </FadeIn>

        {/* 4 Counter Stat Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HIGHLIGHT_STATS.map((stat, idx) => (
            <FadeIn key={stat.id} direction="up" delay={0.1 * idx}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-card p-8 rounded-2xl border border-slate-800/80 hover:border-sky-400/50 transition-all duration-300 text-center flex flex-col items-center justify-between group shadow-xl hover:shadow-sky-500/15"
              >
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700/80 mb-6 shadow-inner group-hover:scale-110 group-hover:border-sky-400/50 transition-transform">
                  {getStatIcon(stat.iconName)}
                </div>

                <div className="mb-2">
                  <CounterNumber value={stat.number} suffix={stat.suffix} />
                </div>

                <h3 className="text-lg font-bold text-slate-200 mb-2 group-hover:text-sky-300 transition-colors">
                  {stat.label}
                </h3>

                <p className="text-slate-400 text-xs leading-relaxed max-w-xs">
                  {stat.description}
                </p>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        {/* Dynamic Highlight Callout Banner */}
        <FadeIn direction="up" delay={0.4}>
          <div className="mt-12 glass-card p-6 sm:p-8 rounded-2xl border border-sky-500/30 bg-gradient-to-r from-blue-950/40 via-slate-900/80 to-slate-950/90 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="p-3.5 rounded-xl bg-gradient-to-tr from-blue-600 to-sky-400 text-white shadow-lg shrink-0">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-1">
                  Ready to Contribute to Impactful Engineering Teams
                </h4>
                <p className="text-xs sm:text-sm text-slate-300">
                  Bringing hands-on expertise in Spring Boot REST controllers, React single-page UI, MySQL schema optimization, and clean Java backend logic.
                </p>
              </div>
            </div>

            <a
              href="#contact"
              className="px-6 py-3 rounded-xl font-bold text-white gradient-btn shadow-lg shadow-blue-600/30 hover:scale-105 active:scale-95 transition-all text-xs sm:text-sm whitespace-nowrap shrink-0"
            >
              Get In Touch
            </a>
          </div>
        </FadeIn>

      </div>
    </section>
  );
};
