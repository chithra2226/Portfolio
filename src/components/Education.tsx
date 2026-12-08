import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          description="Strong academic foundation in Computer Science and Engineering with consistent performance."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {portfolioData.education.map((edu, idx) => {
            const isPrimary = idx === 0;
            return (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`rounded-3xl border p-6 sm:p-7 flex flex-col justify-between transition-colors ${
                  isPrimary
                    ? 'border-blue-500/35 bg-gradient-to-br from-blue-600/10 via-white/90 to-violet-600/10 dark:from-blue-950/40 dark:via-slate-900/70 dark:to-violet-950/30 shadow-lg shadow-blue-500/5'
                    : 'border-slate-200/80 dark:border-slate-800/90 bg-white/85 dark:bg-slate-900/60 backdrop-blur-xl shadow-sm hover:border-blue-500/35'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                        isPrimary
                          ? 'bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-md shadow-blue-500/20'
                          : 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20'
                      }`}
                    >
                      {isPrimary ? (
                        <GraduationCap className="h-5 w-5" />
                      ) : idx === 1 ? (
                        <BookOpen className="h-5 w-5" />
                      ) : (
                        <Award className="h-5 w-5" />
                      )}
                    </div>

                    <span className="rounded-full border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-950/70 px-3 py-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-blue-600 dark:text-blue-400">
                    {edu.institution}
                  </p>

                  {(edu.department || edu.currentYear) && (
                    <dl className="mt-3.5 grid grid-cols-1 gap-2">
                      {edu.department && (
                        <div className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white/75 dark:bg-slate-950/50 px-3 py-2">
                          <dt className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Department
                          </dt>
                          <dd className="mt-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                            {edu.department}
                          </dd>
                        </div>
                      )}
                      {edu.currentYear && (
                        <div className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white/75 dark:bg-slate-950/50 px-3 py-2">
                          <dt className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Current Year
                          </dt>
                          <dd className="mt-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                            {edu.currentYear}
                          </dd>
                        </div>
                      )}
                    </dl>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {edu.details}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {edu.scoreLabel}
                  </span>
                  <span className="text-base font-bold text-slate-900 dark:text-white">
                    {edu.scoreValue}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
