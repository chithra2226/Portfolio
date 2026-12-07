import React from 'react';
import { motion } from 'framer-motion';
import { Award, Shield, Users } from 'lucide-react';
import { portfolioData, type AchievementItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const iconMap: Record<AchievementItem['iconName'], React.ReactNode> = {
  award: <Award className="h-5 w-5" />,
  users: <Users className="h-5 w-5" />,
  shield: <Shield className="h-5 w-5" />,
};

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements & Leadership"
          title="Discipline, Teamwork & Academic Distinction"
          description="Roles and recognitions that shaped my communication, coordination, and collaborative engineering mindset."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {portfolioData.achievements.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-3xl border border-slate-200/80 dark:border-slate-800/90 bg-white/85 dark:bg-slate-900/60 backdrop-blur-xl p-6 sm:p-7 shadow-sm hover:border-violet-500/40 transition-colors"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/20 mb-5">
                {iconMap[item.iconName]}
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-blue-600 dark:text-blue-400">
                {item.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
