import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, Layers, Sparkles, Terminal } from 'lucide-react';
import type { Project } from '../types';
import { GithubIcon } from './SocialIcons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative w-full max-w-4xl glass-card rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col bg-[#0F172A]"
        >
          {/* Top Bar Header */}
          <div className="bg-slate-900/90 px-6 py-4 border-b border-slate-800 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <span className="text-xs px-3 py-1 rounded-full bg-blue-500/20 text-sky-300 font-bold border border-blue-500/30 uppercase">
                {project.category}
              </span>
              <span className="text-slate-400 text-xs font-mono hidden sm:inline">• {project.role}</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-sky-400" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
            
            {/* Project Image Banner */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 group shadow-2xl">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 sm:h-80 md:h-96 object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-2 drop-shadow-md">
                  {project.title}
                </h2>
                <p className="text-sky-300 text-sm sm:text-base font-medium max-w-2xl">
                  {project.tagline}
                </p>
              </div>
            </div>

            {/* Action Links Bar */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white gradient-btn shadow-lg shadow-blue-600/30 hover:scale-105 active:scale-95 transition-all text-sm"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View Source Code</span>
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sky-300 glass-card hover:bg-slate-800 hover:text-white border-slate-700 hover:border-sky-400 transition-all text-sm"
                >
                  <ExternalLink className="w-4 h-4 text-sky-400" />
                  <span>Live Preview / Repo</span>
                </a>
              )}
            </div>

            {/* Detailed Description */}
            <div>
              <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-sky-400" />
                Project Overview
              </h3>
              <p className="text-slate-300 text-base leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Key Features List */}
            <div>
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                Key Technical Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {project.features.map((feature, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-3 text-sm text-slate-300"
                  >
                    <span className="w-2 h-2 rounded-full bg-sky-400 mt-2 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture Stack */}
            {project.architecture && (
              <div>
                <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-indigo-400" />
                  Layered Architecture
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.architecture.map((layer, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 flex items-center gap-2"
                    >
                      <Terminal className="w-3.5 h-3.5 text-sky-400" />
                      <span>{layer}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack Pills */}
            <div>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3.5 py-1.5 rounded-xl bg-sky-500/10 text-sky-300 border border-sky-500/20 text-xs font-bold shadow-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Footer */}
          <div className="bg-slate-900/90 px-6 py-4 border-t border-slate-800 flex justify-end shrink-0">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl text-sm font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
            >
              Close Details
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
