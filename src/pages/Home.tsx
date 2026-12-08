import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  FileText,
  FolderGit2,
  GraduationCap,
  Mail,
  User,
} from 'lucide-react';
import { Hero } from '../components/Hero';

const QUICK_DESTINATIONS = [
  {
    to: '/about',
    title: 'About Me',
    description: 'Academic journey, career goal, and leadership roles.',
    icon: User,
  },
  {
    to: '/skills',
    title: 'Technical Skills',
    description: 'Java, Python, React.js, Flutter, Dart, and AI focus.',
    icon: Code2,
  },
  {
    to: '/projects',
    title: 'Featured Projects',
    description: 'Live demos & GitHub repositories across Flutter and React.',
    icon: FolderGit2,
  },
  {
    to: '/experience',
    title: 'Internship Experience',
    description: 'React Development Internship at Signpro Technologies.',
    icon: Briefcase,
  },
  {
    to: '/education',
    title: 'Education',
    description: 'B.E. CSE (8.89 CGPA) at Unnamalai Institute of Technology.',
    icon: GraduationCap,
  },
  {
    to: '/certifications',
    title: 'Certifications',
    description: 'NPTEL Java, AWS Academy, Great Learning & masterclasses.',
    icon: Award,
  },
  {
    to: '/resume',
    title: 'ATS Resume',
    description: 'View live A4 single-page resume & download instant PDF.',
    icon: FileText,
  },
  {
    to: '/contact',
    title: 'Contact Me',
    description: 'Send a message directly or connect via email, phone & LinkedIn.',
    icon: Mail,
  },
];

export const Home: React.FC = () => {
  return (
    <>
      <Hero />

      {/* Compact Hybrid Directory Strip */}
      <section className="py-14 border-t border-slate-200/70 dark:border-slate-800/70 bg-slate-50/70 dark:bg-slate-950/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                Explore Portfolio
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Jump Directly to Any Section
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Clean multi-page navigation with zero endless scrolling.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {QUICK_DESTINATIONS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group rounded-2xl border border-slate-200/80 dark:border-slate-800/90 bg-white/85 dark:bg-slate-900/60 p-5 flex items-start justify-between gap-3 hover:border-blue-500/50 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/5 transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all mt-1" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
