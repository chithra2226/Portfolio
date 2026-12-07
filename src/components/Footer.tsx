import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { isConfiguredUrl, portfolioData } from '../data/portfolioData';
import { useToast } from './Toast';

export const Footer: React.FC = () => {
  const { showToast } = useToast();
  const currentYear = new Date().getFullYear();
  const hasLinkedIn = isConfiguredUrl(portfolioData.linkedin);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#050811]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-200/70 dark:border-slate-800/80">
          {/* Brand */}
          <div>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-sm font-extrabold text-white">
                SC
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                SC<span className="text-blue-500">.</span>
              </span>
            </button>
            <p className="mt-2.5 max-w-sm text-sm text-slate-600 dark:text-slate-400">
              {portfolioData.personal.name} — {portfolioData.personal.headline}
            </p>
          </div>

          {/* Quick Navigation */}
          <nav aria-label="Footer Quick Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {portfolioData.navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Social & Back to Top */}
          <div className="flex items-center gap-2.5">
            <a
              href={portfolioData.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-blue-500/60 hover:text-blue-500 hover:-translate-y-0.5 hover:scale-105 hover:shadow-md hover:shadow-blue-500/15 transition-all"
            >
              <Github className="h-4 w-4" />
            </a>

            {hasLinkedIn ? (
              <a
                href={portfolioData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-blue-500/60 hover:text-blue-500 hover:-translate-y-0.5 hover:scale-105 hover:shadow-md hover:shadow-blue-500/15 transition-all"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() =>
                  showToast(
                    'LinkedIn Profile Link Pending',
                    'Update linkedin in src/data/portfolioData.ts to enable this link.',
                    'info'
                  )
                }
                aria-label="LinkedIn (pending configuration)"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 hover:border-blue-500/50 hover:text-blue-500 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </button>
            )}

            <a
              href={`mailto:${portfolioData.email}`}
              aria-label="Email Me"
              title="Email Me"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-violet-500/60 hover:text-violet-500 hover:-translate-y-0.5 hover:scale-105 hover:shadow-md hover:shadow-violet-500/15 transition-all"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500/50 hover:text-blue-500 transition-colors"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-500">
          <p>
            &copy; {currentYear} {portfolioData.personal.name}. All rights reserved.
          </p>
          <a
            href={`mailto:${portfolioData.email}`}
            className="hover:text-blue-500 transition-colors"
          >
            {portfolioData.email}
          </a>
        </div>
      </div>
    </footer>
  );
};
