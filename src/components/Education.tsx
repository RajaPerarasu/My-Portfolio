import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, MapPin, CheckCircle2, ShieldCheck, Keyboard, MonitorCheck } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { EDUCATION_DATA, CERTIFICATIONS } from '../data/portfolioData';

export const Education: React.FC = () => {
  const getCertIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award':
        return <Award className="w-5 h-5 text-sky-400" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-5 h-5 text-indigo-400" />;
      case 'Keyboard':
        return <Keyboard className="w-5 h-5 text-teal-400" />;
      case 'MonitorCheck':
      default:
        return <MonitorCheck className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <section id="education" className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sky-400 font-semibold tracking-widest uppercase text-xs sm:text-sm px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 inline-block mb-3">
              Academic & Professional Credentials
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Education & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-400">Certifications</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto mt-4 rounded-full" />
          </div>
        </FadeIn>

        {/* Education Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Left Column: Academic & Training Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-sky-400" />
              <span>Academic & Technical Background</span>
            </h3>

            <div className="space-y-6 relative border-l-2 border-slate-800 ml-3 pl-6">
              {EDUCATION_DATA.map((item, index) => (
                <FadeIn key={item.id} direction="left" delay={0.15 * index}>
                  <div className="relative group">
                    {/* Timeline Node Dot */}
                    <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-sky-400 group-hover:bg-sky-400 group-hover:scale-125 transition-all shadow-md shadow-sky-500/50" />

                    <motion.div
                      whileHover={{ x: 6 }}
                      className="glass-card p-6 rounded-2xl border border-slate-800/80 hover:border-sky-400/40 transition-all duration-300"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="text-xs px-3 py-1 rounded-full bg-blue-500/20 text-sky-300 font-bold border border-blue-500/30 uppercase">
                          {item.type === 'degree' ? 'Degree' : 'Full Stack Boot Camp'}
                        </span>
                        <span className="text-xs text-sky-400 font-mono flex items-center gap-1.5 font-semibold">
                          <Calendar className="w-3.5 h-3.5" />
                          {item.period}
                        </span>
                      </div>

                      <h4 className="text-xl font-bold text-white mb-1 group-hover:text-sky-300 transition-colors">
                        {item.title}
                      </h4>

                      <div className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-slate-500" />
                        <span>{item.institution}</span>
                      </div>

                      <p className="text-slate-400 text-sm leading-relaxed mb-4">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/60">
                        {item.skillsAcquired.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-medium text-slate-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Right Column: Certifications Grid */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
              <span>Certifications</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {CERTIFICATIONS.map((cert, index) => (
                <FadeIn key={cert.id} direction="right" delay={0.1 * index}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass-card p-5 rounded-2xl border border-slate-800/80 hover:border-sky-400/40 transition-all flex items-start gap-4"
                  >
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-700/80 shrink-0">
                      {getCertIcon(cert.iconName)}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-base font-bold text-white hover:text-sky-300 transition-colors">
                          {cert.title}
                        </h4>
                        <span className="text-[11px] font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded-full border border-sky-500/20">
                          {cert.date}
                        </span>
                      </div>

                      <p className="text-xs text-slate-400 mb-2.5">{cert.issuer}</p>

                      <div className="flex flex-wrap gap-1">
                        {cert.skills.map((s) => (
                          <span
                            key={s}
                            className="px-2 py-0.5 rounded-md bg-slate-900 text-[10px] font-semibold text-slate-400 border border-slate-800"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </FadeIn>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
