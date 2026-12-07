import React from 'react';
import { motion } from 'framer-motion';
import { Compass, GraduationCap, Layers, Target } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Driven by Curiosity & Clean Engineering"
          description="Turning academic foundations and hands-on development into reliable, user-focused web and mobile applications."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 rounded-3xl border border-slate-200/80 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/50 backdrop-blur-xl p-7 sm:p-9 shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                <GraduationCap className="h-4 w-4" />
                <span>{portfolioData.personal.degreeSummary}</span>
              </div>

              {portfolioData.about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-[17px] leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Career Goal Callout */}
            <div className="mt-8 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 via-indigo-500/5 to-violet-500/10 p-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/15 text-blue-600 dark:text-blue-400">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                    Career Goal
                  </h3>
                  <p className="mt-1 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
                    {portfolioData.about.careerGoal}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Bento Highlights */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Highlighted CGPA Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="sm:col-span-2 rounded-3xl border border-blue-500/25 bg-gradient-to-br from-slate-900 to-slate-950 dark:from-slate-900/90 dark:to-[#080d1a] p-7 text-white shadow-xl relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-500/20 blur-2xl"
              />
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-300">
                Academic Standing
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                  8.89
                </span>
                <span className="text-lg font-medium text-slate-400">/ 10 CGPA</span>
              </div>
              <p className="mt-2 text-sm text-slate-300">
                {portfolioData.personal.college}
              </p>
            </motion.div>

            {/* Primary Stack Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="rounded-3xl border border-slate-200/80 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/50 backdrop-blur-xl p-6 flex flex-col justify-between"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <Layers className="h-5 w-5" />
              </div>
              <div className="mt-5">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Core Stack
                </p>
                <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                  Java · React · Flutter
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Cross-platform web & mobile solutions
                </p>
              </div>
            </motion.div>

            {/* Exploration Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="rounded-3xl border border-slate-200/80 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/50 backdrop-blur-xl p-6 flex flex-col justify-between"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
                <Compass className="h-5 w-5" />
              </div>
              <div className="mt-5">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Industry Exposure
                </p>
                <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                  React Internship
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Signpro Technologies · Kovilpatti
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
