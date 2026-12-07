import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Eye,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { isConfiguredUrl, portfolioData } from '../data/portfolioData';
import { useToast } from './Toast';
import { useResumePreview } from './ResumePreviewModal';
import { handleResumeDownload } from '../utils/resume';

export const Hero: React.FC = () => {
  const { showToast } = useToast();
  const { openPreview } = useResumePreview();
  const hasLinkedIn = isConfiguredUrl(portfolioData.linkedin);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-grid-pattern"
    >
      {/* Ambient Radial Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-blue-600/15 dark:bg-blue-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 h-[400px] w-[400px] rounded-full bg-violet-600/15 dark:bg-violet-600/20 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Introduction & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-600 dark:text-blue-300 mb-6">
              <Sparkles className="h-3.5 w-3.5 text-violet-500 dark:text-violet-400" />
              <span>Open to Software Developer Internships &amp; Opportunities</span>
            </div>

            <p className="text-base sm:text-lg font-medium text-slate-600 dark:text-slate-400">
              {portfolioData.personal.greeting}
            </p>

            <h1 className="mt-2 font-display text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              SINGAMMAL{' '}
              <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 bg-clip-text text-transparent">
                CHANDRASEKAR
              </span>
            </h1>

            <p className="mt-4 text-lg sm:text-xl font-semibold text-slate-800 dark:text-slate-200">
              {portfolioData.personal.headline}
            </p>

            <blockquote className="mt-5 max-w-2xl border-l-2 border-blue-500/60 pl-4 text-base sm:text-lg italic leading-relaxed text-slate-600 dark:text-slate-400">
              &ldquo;{portfolioData.personal.tagline}&rdquo;
            </blockquote>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-blue-500" />
                {portfolioData.personal.location}
              </span>
              <span className="hidden sm:inline text-slate-400 dark:text-slate-700">•</span>
              <span>B.E. CSE · CGPA {portfolioData.personal.cgpa}</span>
            </div>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/35 hover:brightness-110 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => void handleResumeDownload(showToast)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 backdrop-blur px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500/60 hover:text-blue-600 dark:hover:text-blue-400 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={openPreview}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 backdrop-blur px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-violet-500/60 hover:text-violet-600 dark:hover:text-violet-400 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Eye className="h-4 w-4" />
                <span>Preview Resume</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300/80 dark:border-slate-800 bg-transparent px-5 py-3 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Social Icons */}
            <div className="mt-8 flex items-center gap-3">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-500 mr-1">
                Connect
              </span>
              <a
                href={portfolioData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 hover:border-blue-500/60 hover:text-blue-500 hover:-translate-y-0.5 hover:scale-105 hover:shadow-md hover:shadow-blue-500/15 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Github className="h-4 w-4" />
              </a>

              {hasLinkedIn ? (
                <a
                  href={portfolioData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn Profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 hover:border-blue-500/60 hover:text-blue-500 hover:-translate-y-0.5 hover:scale-105 hover:shadow-md hover:shadow-blue-500/20 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    showToast(
                      'LinkedIn Profile Link Pending',
                      'Add your LinkedIn URL in src/data/portfolioData.ts to activate this link.',
                      'info'
                    )
                  }
                  aria-label="LinkedIn Profile (link pending configuration)"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-900/60 text-slate-500 dark:text-slate-400 hover:border-blue-500/50 hover:text-blue-500 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Linkedin className="h-4 w-4" />
                </button>
              )}

              <a
                href={`mailto:${portfolioData.email}`}
                aria-label="Email Me"
                title="Email Me"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 hover:border-violet-500/60 hover:text-violet-500 hover:-translate-y-0.5 hover:scale-105 hover:shadow-md hover:shadow-violet-500/20 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Clean Profile Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[290px] sm:max-w-[340px] lg:max-w-[390px] group">
              {/* Minimal soft ambient gradient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-blue-600/25 via-indigo-500/15 to-violet-600/25 blur-2xl opacity-80 transition-opacity duration-500 group-hover:opacity-100"
              />

              {/* Subtle decorative gradient circles */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-5 -right-5 h-20 w-20 rounded-full bg-gradient-to-br from-blue-500/25 to-violet-500/20 blur-md"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-5 -left-5 h-24 w-24 rounded-full bg-gradient-to-tr from-violet-500/20 to-blue-500/15 blur-md"
              />

              {/* Subtle gradient border & portrait frame */}
              <div className="relative rounded-[2rem] p-[2px] bg-gradient-to-br from-blue-500/60 via-indigo-500/35 to-violet-500/60 shadow-2xl shadow-slate-900/20 dark:shadow-black/60">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[calc(2rem-2px)] bg-slate-100 dark:bg-slate-900">
                  <img
                    src="/profile.jpg"
                    alt={`${portfolioData.personal.name} portrait`}
                    className="h-full w-full object-cover object-[50%_15%] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    loading="eager"
                  />
                  {/* Subtle edge vignette to blend smoothly into dark/light theme */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 dark:ring-white/10"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
