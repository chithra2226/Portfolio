import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Smartphone, Sparkles } from 'lucide-react';
import { portfolioData, type SkillCategory } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const iconMap: Record<SkillCategory['iconName'], React.ReactNode> = {
  code: <Code2 className="h-5 w-5" />,
  layout: <Layout className="h-5 w-5" />,
  smartphone: <Smartphone className="h-5 w-5" />,
  sparkles: <Sparkles className="h-5 w-5" />,
};

export const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="py-14 sm:py-20 bg-slate-50/70 dark:bg-slate-950/50 border-y border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Languages, Frameworks & Focus Areas"
          description="Grounded in coursework, certifications, internship work, and hands-on projects—labeled by practical context rather than arbitrary percentages."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.skillCategories.map((category, categoryIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.45, delay: categoryIdx * 0.08 }}
              className="group rounded-3xl border border-slate-200/80 dark:border-slate-800/90 bg-white/85 dark:bg-slate-900/60 backdrop-blur-xl p-6 sm:p-8 shadow-sm hover:border-blue-500/40 transition-colors"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                  {iconMap[category.iconName]}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {category.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: categoryIdx * 0.06 + idx * 0.04 }}
                    whileHover={{ y: -2 }}
                    className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/70 px-4 py-2.5 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all"
                  >
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {skill.name}
                    </span>
                    <span className="mt-0.5 text-[11px] font-medium text-blue-600 dark:text-blue-400">
                      {skill.level}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
