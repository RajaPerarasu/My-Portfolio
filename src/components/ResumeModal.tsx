import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Mail, Phone, MapPin, Award, Briefcase, GraduationCap, Code } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO, PROJECTS, EDUCATION_DATA, CERTIFICATIONS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrintDownload = () => {
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.5 },
    });
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative w-full max-w-4xl glass-card rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col bg-[#0F172A]"
        >
          {/* Header Controls */}
          <div className="bg-slate-900/90 px-6 py-4 border-b border-slate-800 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
              <h3 className="text-sm sm:text-base font-bold text-white">
                RAJAPERARASU_R_Resume.pdf (Interactive Document)
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrintDownload}
                className="flex items-center gap-2 px-4 py-1.5 rounded-xl text-xs font-bold text-white gradient-btn shadow-md hover:scale-105 transition-all cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Download PDF</span>
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5 text-sky-400" />
              </button>
            </div>
          </div>

          {/* Printable Resume Document View */}
          <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-[#0B0F19] text-slate-200">
            
            {/* Header Block */}
            <div className="border-b border-slate-800 pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-1">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-sky-400 font-bold text-lg">{PERSONAL_INFO.role}</p>
                <p className="text-slate-400 text-xs mt-1 max-w-xl">{PERSONAL_INFO.tagline}</p>
              </div>

              <div className="text-xs space-y-1.5 text-slate-400 border-l-2 border-sky-500/40 pl-4">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-sky-400" />
                  <span>{PERSONAL_INFO.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-sky-400" />
                  <span>{PERSONAL_INFO.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-sky-400" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>

            {/* Professional Summary */}
            <div>
              <h2 className="text-base font-bold text-sky-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Code className="w-4 h-4" /> Professional Summary
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {PERSONAL_INFO.bio}
              </p>
            </div>

            {/* Technical Skills Grid */}
            <div>
              <h2 className="text-base font-bold text-sky-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Technical Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <strong className="text-white block mb-1">Backend Engineering:</strong>
                  <span className="text-slate-400">Java, Core Java, OOPs, Spring Boot, Spring MVC, Spring Framework, REST APIs, JDBC, JPA, Maven, JSON</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <strong className="text-white block mb-1">Frontend Engineering:</strong>
                  <span className="text-slate-400">HTML5, CSS3, JavaScript (ES6+), React.js, Bootstrap, Responsive Mobile-First Design</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <strong className="text-white block mb-1">Database Systems:</strong>
                  <span className="text-slate-400">MySQL, SQL Relational Database Management (RDBMS), Query Optimization</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <strong className="text-white block mb-1">Developer Tools:</strong>
                  <span className="text-slate-400">Git, GitHub, Postman API Testing, IntelliJ IDEA, VS Code, Node.js</span>
                </div>
              </div>
            </div>

            {/* Featured Projects Summary */}
            <div>
              <h2 className="text-base font-bold text-sky-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Code className="w-4 h-4" /> Key Projects
              </h2>
              <div className="space-y-4">
                {PROJECTS.slice(0, 3).map((proj) => (
                  <div key={proj.id} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs">
                    <div className="flex justify-between items-center mb-1">
                      <h3 className="font-bold text-white text-sm">{proj.title}</h3>
                      <span className="text-[10px] text-sky-400 font-mono">{proj.category}</span>
                    </div>
                    <p className="text-slate-300 mb-2">{proj.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {proj.tech.map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Certifications */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h2 className="text-base font-bold text-sky-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" /> Education
                </h2>
                <div className="space-y-3 text-xs">
                  {EDUCATION_DATA.map((edu) => (
                    <div key={edu.id} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                      <div className="font-bold text-white">{edu.title}</div>
                      <div className="text-sky-300">{edu.institution}</div>
                      <div className="text-slate-400">{edu.period}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-base font-bold text-sky-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4" /> Certifications
                </h2>
                <div className="space-y-2 text-xs">
                  {CERTIFICATIONS.map((cert) => (
                    <div key={cert.id} className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 flex justify-between items-center">
                      <span className="font-semibold text-slate-200">{cert.title}</span>
                      <span className="text-sky-400 text-[10px]">{cert.issuer}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Modal Footer */}
          <div className="bg-slate-900/90 px-6 py-4 border-t border-slate-800 flex justify-between items-center shrink-0">
            <span className="text-xs text-slate-500 font-mono">© 2026 RAJAPERARASU R</span>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
            >
              Close Preview
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
