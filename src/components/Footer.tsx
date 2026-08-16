import React from 'react';
import { ArrowUp, Mail, Code2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-[#080C14] border-t border-slate-800/80 pt-16 pb-12 relative overflow-hidden text-slate-400 text-sm">
      {/* Background Accent Lines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-sky-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-800/60 items-center">
          
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-3">
            <a href="#hero" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-sky-400 p-[1px] shadow-lg shadow-blue-500/20">
                <div className="w-full h-full bg-[#0B0F19] rounded-[11px] flex items-center justify-center">
                  <Code2 className="w-4 h-4 text-sky-400" />
                </div>
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                {PERSONAL_INFO.name}
                <span className="text-sky-400">.</span>
              </span>
            </a>

            <p className="text-slate-400 text-xs sm:text-sm max-w-md leading-relaxed">
              Java Full Stack Developer specializing in Spring Boot, React, MySQL, and REST APIs. Committed to building scalable enterprise solutions.
            </p>
          </div>

          {/* Navigation Quick Links */}
          <div className="md:col-span-3 flex flex-col gap-2 text-xs">
            <span className="font-bold text-slate-200 uppercase tracking-wider mb-1">Quick Links</span>
            <a href="#about" className="hover:text-sky-400 transition-colors">About Me</a>
            <a href="#skills" className="hover:text-sky-400 transition-colors">Technical Skills</a>
            <a href="#projects" className="hover:text-sky-400 transition-colors">Featured Projects</a>
            <a href="#education" className="hover:text-sky-400 transition-colors">Education & Credentials</a>
            <a href="#contact" className="hover:text-sky-400 transition-colors">Contact Information</a>
          </div>

          {/* Social Icons & Back To Top */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between gap-4">
            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-sky-400 hover:border-sky-400 hover:scale-110 transition-all"
                title="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-sky-400 hover:border-sky-400 hover:scale-110 transition-all"
                title="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-sky-400 hover:border-sky-400 hover:scale-110 transition-all"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-sky-400 hover:border-sky-400 transition-all group cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform text-sky-400" />
            </button>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 <strong className="text-slate-300">RAJAPERARASU R</strong> • Java Full Stack Developer
          </div>
          <div className="flex items-center gap-1">
            Built with React, TypeScript, Spring Boot Standards & Tailwind CSS
          </div>
        </div>

      </div>
    </footer>
  );
};
