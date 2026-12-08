import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { Experience } from '../components/Experience';

export const ExperiencePage: React.FC = () => {
  return (
    <>
      <Experience />

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl rounded-3xl border border-blue-500/25 bg-gradient-to-br from-blue-600/10 via-white/90 to-violet-600/10 dark:from-blue-950/30 dark:via-slate-900/70 dark:to-violet-950/30 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Want to see these skills in action?
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Explore my deployed Flutter and React applications or review my ATS resume.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:brightness-110 transition-all"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/resume"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500/60 transition-colors"
              >
                <FileText className="h-4 w-4" />
                <span>View Resume</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
