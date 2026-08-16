import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Cpu, GraduationCap, Award, MapPin, Calendar, CheckCircle } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { PERSONAL_INFO, ABOUT_HIGHLIGHTS } from '../data/portfolioData';

export const About: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return <Layout className="w-6 h-6 text-sky-400" />;
      case 'Server':
        return <Server className="w-6 h-6 text-indigo-400" />;
      case 'Cpu':
      default:
        return <Cpu className="w-6 h-6 text-teal-400" />;
    }
  };

  return (
    <section id="about" className="py-20 lg:py-28 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sky-400 font-semibold tracking-widest uppercase text-xs sm:text-sm px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 inline-block mb-3">
              Get To Know Me
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-400">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto mt-4 rounded-full" />
          </div>
        </FadeIn>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-16">
          
          {/* Main Story & Education Badge */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <FadeIn direction="right" className="h-full">
              <div className="glass-card p-6 sm:p-8 rounded-2xl border-slate-800/80 h-full flex flex-col justify-between relative overflow-hidden">
                <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-sky-500/5 rounded-full blur-2xl" />

                <div>
                  <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                    <span>Java Full Stack Developer</span>
                    <span className="text-xs px-2.5 py-1 rounded-md bg-blue-500/20 text-sky-300 font-semibold border border-blue-500/30">
                      Madurai, TN
                    </span>
                  </h3>
                  
                  <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6 font-normal">
                    {PERSONAL_INFO.aboutContent}
                  </p>

                  <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8">
                    My foundation in commerce provides me with a keen understanding of business logic, data flow, and user requirements, enabling me to build technical solutions that solve real business problems effectively.
                  </p>
                </div>

                {/* Info Pills */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-800/80 text-sm">
                  <div className="flex items-center gap-3 text-slate-300">
                    <div className="p-2 rounded-lg bg-blue-500/10 text-sky-400">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Degree</div>
                      <div className="font-semibold text-white">B.Com (NMSSVN College)</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-slate-300">
                    <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Training</div>
                      <div className="font-semibold text-white">Kalvi Institute (2025-2026)</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-slate-300">
                    <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Location</div>
                      <div className="font-semibold text-white">Nagamalai, Madurai</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-slate-300">
                    <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Status</div>
                      <div className="font-semibold text-emerald-400 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                        Ready to Hire
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Quick Core Strengths Box */}
          <div className="lg:col-span-5">
            <FadeIn direction="left" className="h-full">
              <div className="glass-card p-6 sm:p-8 rounded-2xl border-slate-800/80 h-full flex flex-col justify-center bg-gradient-to-b from-slate-900/90 to-slate-900/40">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <span className="text-sky-400">⚡</span> Key Developer Attributes
                </h3>

                <ul className="space-y-4 text-slate-300 text-sm">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                    <span><strong>Clean Architecture:</strong> Structuring Spring Boot applications with layered MVC and REST standards.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                    <span><strong>Modern UI Engineering:</strong> Crafting component-based React interfaces with Tailwind CSS and Framer Motion.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                    <span><strong>Database Mastery:</strong> Designing relational schemas in MySQL with JPA/Hibernate entity relationships.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                    <span><strong>Agile Developer Workflow:</strong> Managing code repositories with Git, GitHub, Maven, and Postman API testing.</span>
                  </li>
                </ul>
              </div>
            </FadeIn>
          </div>

        </div>

        {/* 3 Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ABOUT_HIGHLIGHTS.map((card, idx) => (
            <FadeIn key={card.title} direction="up" delay={0.15 * idx}>
              <motion.div
                whileHover={{ y: -8 }}
                className={`glass-card p-6 rounded-2xl border ${card.borderColor} bg-gradient-to-br ${card.gradient} transition-all duration-300 relative group`}
              >
                <div className="w-12 h-12 rounded-xl bg-slate-900/90 border border-slate-700/80 flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 group-hover:border-sky-400/50 transition-all">
                  {getIcon(card.iconName)}
                </div>

                <h4 className="text-xl font-bold text-white mb-2 group-hover:text-sky-300 transition-colors">
                  {card.title}
                </h4>

                <p className="text-slate-400 text-sm leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
};
