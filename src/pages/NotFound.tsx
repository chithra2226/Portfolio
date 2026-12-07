import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export const NotFound: React.FC = () => {
  useTheme();

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-grid-pattern">
      <div className="max-w-md w-full text-center rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl p-8 sm:p-10 shadow-2xl">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/25">
          <Compass className="h-7 w-7" />
        </div>

        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-slate-900 dark:text-white">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          The page you are looking for doesn&apos;t exist or has been moved. Return to Singammal Chandrasekar&apos;s portfolio to explore projects and skills.
        </p>

        <Link
          to="/"
          className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 hover:brightness-110 transition-all"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    </div>
  );
};
