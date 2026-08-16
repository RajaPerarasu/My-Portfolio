import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Server,
  Database,
  Wrench,
  Search,
  Sparkles,
  Cpu,
} from 'lucide-react';
import { FadeIn } from './FadeIn';
import { SKILLS } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Backend', 'Frontend', 'Database', 'Tools & Platforms'];

  const filteredSkills = SKILLS.filter((skill) => {
    const matchesCategory = activeCategory === 'All' || skill.category === activeCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Backend':
        return <Server className="w-4 h-4 text-indigo-400" />;
      case 'Frontend':
        return <Code2 className="w-4 h-4 text-sky-400" />;
      case 'Database':
        return <Database className="w-4 h-4 text-teal-400" />;
      case 'Tools & Platforms':
        return <Wrench className="w-4 h-4 text-amber-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-sky-300" />;
    }
  };

  return (
    <section id="skills" className="py-20 lg:py-28 relative overflow-hidden bg-slate-950/40">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-sky-400 font-semibold tracking-widest uppercase text-xs sm:text-sm px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 inline-block mb-3">
              Capabilities & Toolkit
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-400">Skills</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto mt-4 rounded-full" />
          </div>
        </FadeIn>

        {/* Filter Controls & Search */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
            
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-lg shadow-blue-500/30 scale-105'
                      : 'glass-card text-slate-300 hover:text-white hover:bg-slate-800/80 border-slate-800'
                  }`}
                >
                  {getCategoryIcon(cat)}
                  <span>{cat}</span>
                </button>
              ))}
            </div>

            {/* Live Search Input */}
            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search skills (e.g. Java, React)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-all"
              />
            </div>

          </div>
        </FadeIn>

        {/* Animated Skill Pill Badges Grid */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <AnimatePresence>
            {filteredSkills.map((skill, index) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                whileHover={{ y: -6, scale: 1.05 }}
                className="glass-card p-4 rounded-xl border border-slate-800/80 hover:border-sky-400/50 hover:shadow-xl hover:shadow-sky-500/15 transition-all group flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 group-hover:border-sky-500/40 text-sky-400 group-hover:scale-110 transition-transform">
                    {getCategoryIcon(skill.category)}
                  </div>
                  {skill.featured && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-sky-300 font-bold border border-blue-500/30">
                      CORE
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-200 group-hover:text-sky-300 transition-colors mb-1">
                    {skill.name}
                  </h4>
                  <p className="text-[11px] text-slate-400">{skill.category}</p>
                </div>

                {/* Proficiency Progress Bar */}
                <div className="mt-3 pt-2 border-t border-slate-800/60">
                  <div className="flex justify-between items-center text-[10px] text-slate-400 mb-1">
                    <span>Proficiency</span>
                    <span className="text-sky-400 font-bold">{skill.proficiency}%</span>
                  </div>
                  <div className="w-full bg-slate-800/80 h-1.5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.proficiency}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.1 }}
                      className="h-full bg-gradient-to-r from-blue-500 to-sky-400 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Featured Tech Pill Badges Stack Overview */}
        <FadeIn direction="up" delay={0.3}>
          <div className="mt-12 p-6 glass-card rounded-2xl border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-blue-950/20 via-slate-900/60 to-slate-950/80">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-blue-600/20 border border-blue-500/30 text-sky-400 shrink-0">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">Full Stack Integration Tech Stack</h4>
                <p className="text-xs text-slate-400">Java Spring Boot backend REST architecture connected to modern React SPA & MySQL RDBMS.</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              {['Java 17+', 'Spring Boot 3', 'React.js', 'MySQL', 'REST APIs', 'Maven', 'Git'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-700/80 text-xs font-semibold text-sky-300 hover:border-sky-400 transition-colors shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
};
