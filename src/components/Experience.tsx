import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Internship & Industry Practice"
          description="Applying frontend engineering fundamentals in a real-world development environment."
        />

        <div className="relative max-w-4xl">
          {/* Timeline vertical line */}
          <div
            aria-hidden="true"
            className="absolute left-5 sm:left-7 top-3 bottom-3 w-px bg-gradient-to-b from-blue-500 via-violet-500/60 to-transparent"
          />

          <div className="space-y-8">
            {portfolioData.experience.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative pl-14 sm:pl-20"
              >
                {/* Timeline node */}
                <div className="absolute left-1 sm:left-3 top-6 flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/25 ring-4 ring-white dark:ring-[#060913]">
                  <Briefcase className="h-4 w-4" />
                </div>

                <div className="rounded-3xl border border-slate-200/80 dark:border-slate-800/90 bg-white/85 dark:bg-slate-900/60 backdrop-blur-xl p-6 sm:p-8 shadow-sm hover:border-blue-500/40 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-base font-semibold text-blue-600 dark:text-blue-400">
                        {exp.company} – {exp.location}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300">
                        <Calendar className="h-3.5 w-3.5" />
                        Duration: {exp.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        <MapPin className="h-3.5 w-3.5" />
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                    {exp.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-500 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2 pt-5 border-t border-slate-200/70 dark:border-slate-800/80">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-950/70 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
