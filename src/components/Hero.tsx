import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  Sparkles,
  Terminal as TerminalIcon,
  CheckCircle2,
  Code,
  Database,
  Layers,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  return (
    <section
      id="hero"
      className="min-h-screen relative pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center justify-center overflow-hidden"
    >
      {/* Glow Orbs Backdrop */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-sky-500/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-sky-500/30 text-sky-400 text-xs sm:text-sm font-medium mb-6 shadow-inner backdrop-blur-md"
            >
              <span className="flex h-2 w-2 rounded-full bg-sky-400 animate-ping" />
              <Sparkles className="w-3.5 h-3.5 text-sky-300" />
              <span>Available for Full Stack Engineering Roles</span>
            </motion.div>

            {/* Main Greeting Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight mb-4"
            >
              Hi, I'm{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-300 glow-text-cyan">
                {PERSONAL_INFO.name}
              </span>
            </motion.h1>

            {/* Subheading Role & Tech Stack */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl lg:text-2xl font-semibold text-slate-300 mb-6 flex flex-wrap items-center gap-2"
            >
              <span className="text-sky-400">{PERSONAL_INFO.role}</span>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <span className="text-slate-400 text-base font-normal">
                Spring Boot | React | MySQL | REST APIs
              </span>
            </motion.div>

            {/* Paragraph Bio */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl mb-8"
            >
              {PERSONAL_INFO.bio}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
            >
              <a
                href="#projects"
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white gradient-btn shadow-xl shadow-blue-600/30 hover:scale-105 active:scale-95 transition-all text-sm sm:text-base group"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-sky-200" />
              </a>

              <button
                onClick={onOpenResume}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-slate-200 glass-card hover:bg-slate-800/80 hover:text-sky-400 border-slate-700/80 hover:border-sky-500/50 transition-all text-sm sm:text-base hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Download className="w-4 h-4 text-sky-400" />
                <span>Download Resume</span>
              </button>

              <a
                href="#contact"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium text-slate-300 hover:text-white bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all text-sm sm:text-base"
              >
                <Mail className="w-4 h-4 text-sky-400" />
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Highlights Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-10 pt-6 border-t border-slate-800/60 grid grid-cols-3 gap-4 w-full max-w-xl text-slate-400 text-xs sm:text-sm font-medium"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Java & Spring Boot</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                <span>React.js Frontend</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                <span>MySQL & REST APIs</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Code Illustration */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {/* Glass Code Editor Window */}
              <div className="glass-card rounded-2xl overflow-hidden border border-slate-700/60 shadow-2xl shadow-blue-900/30 animate-float">
                {/* Code Window Header */}
                <div className="bg-slate-900/90 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
                    <TerminalIcon className="w-3.5 h-3.5 text-sky-400" />
                    <span>DeveloperController.java</span>
                  </div>
                  <div className="w-12" />
                </div>

                {/* Code Editor Body */}
                <div className="p-5 font-mono text-xs sm:text-sm text-slate-300 space-y-2 bg-[#0B0F19]/90 leading-relaxed overflow-x-auto">
                  <div>
                    <span className="text-purple-400">@RestController</span>
                  </div>
                  <div>
                    <span className="text-purple-400">@RequestMapping</span>
                    <span className="text-slate-400">(</span>
                    <span className="text-emerald-400">"/api/v1/developer"</span>
                    <span className="text-slate-400">)</span>
                  </div>
                  <div>
                    <span className="text-blue-400">public class</span>{' '}
                    <span className="text-sky-300 font-bold">RajaPerarasuController</span>{' '}
                    <span className="text-slate-400 font-bold">{'{'}</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-purple-400">@GetMapping</span>
                    <span className="text-slate-400">(</span>
                    <span className="text-emerald-400">"/profile"</span>
                    <span className="text-slate-400">)</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-blue-400">public</span>{' '}
                    <span className="text-yellow-300">ResponseEntity</span>
                    <span className="text-slate-400">&lt;</span>
                    <span className="text-sky-300">DeveloperProfile</span>
                    <span className="text-slate-400">&gt;</span>{' '}
                    <span className="text-white">getProfile</span>
                    <span className="text-slate-400">()</span> {'{'}
                  </div>
                  <div className="pl-8 text-slate-400">
                    <span className="text-blue-400">return</span>{' '}
                    <span className="text-sky-300">ResponseEntity</span>.
                    <span className="text-yellow-300">ok</span>(
                  </div>
                  <div className="pl-12 text-slate-300">
                    <span className="text-blue-400">new</span>{' '}
                    <span className="text-sky-300">DeveloperProfile</span>(
                  </div>
                  <div className="pl-16 text-emerald-300">
                    "RAJAPERARASU R",
                  </div>
                  <div className="pl-16 text-emerald-300">
                    "Java Full Stack Developer",
                  </div>
                  <div className="pl-16 text-sky-400">
                    List.of("Java", "Spring Boot", "React", "MySQL")
                  </div>
                  <div className="pl-12 text-slate-400">)</div>
                  <div className="pl-8 text-slate-400">);</div>
                  <div className="pl-4 text-slate-400">{'}'}</div>
                  <div className="text-slate-400">{'}'}</div>
                </div>

                {/* Footer status line */}
                <div className="bg-slate-900/80 px-4 py-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>SPRING BOOT 3.2 • PORT 8080</span>
                  </div>
                  <span className="text-sky-400 font-semibold">STATUS 200 OK</span>
                </div>
              </div>

              {/* Orbiting Floating Badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 -left-6 glass-card px-3.5 py-2 rounded-xl border-sky-500/30 flex items-center gap-2.5 shadow-lg shadow-blue-500/20"
              >
                <div className="p-1.5 rounded-lg bg-orange-500/20 text-orange-400">
                  <Code className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Java & Spring</div>
                  <div className="text-[10px] text-slate-400">Backend Core</div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 -right-4 glass-card px-3.5 py-2 rounded-xl border-sky-500/30 flex items-center gap-2.5 shadow-lg shadow-sky-500/20"
              >
                <div className="p-1.5 rounded-lg bg-sky-500/20 text-sky-400">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">React.js</div>
                  <div className="text-[10px] text-slate-400">Modern Frontend</div>
                </div>
              </motion.div>

              <motion.div
                animate={{ x: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-1/2 -right-8 glass-card px-3 py-2 rounded-xl border-indigo-500/30 hidden sm:flex items-center gap-2 shadow-lg shadow-indigo-500/20"
              >
                <div className="p-1 rounded-lg bg-blue-500/20 text-blue-400">
                  <Database className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-200">MySQL DB</span>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
