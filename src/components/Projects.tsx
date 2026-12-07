import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  Github,
  Layers,
  X,
} from 'lucide-react';
import {
  isConfiguredUrl,
  portfolioData,
  type ProjectItem,
} from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { ProjectPreviewVisual } from './ProjectPreviewVisual';

const FILTER_OPTIONS = ['All', 'Flutter', 'React', 'TypeScript', 'AI & Maps'];

export const Projects: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    if (selectedFilter === 'All') return portfolioData.projects;
    return portfolioData.projects.filter(
      (project) =>
        project.filterTags.includes(selectedFilter) ||
        project.technologies.some((t) =>
          t.toLowerCase().includes(selectedFilter.toLowerCase())
        )
    );
  }, [selectedFilter]);

  return (
    <section
      id="projects"
      className="py-24 sm:py-28 bg-slate-50/70 dark:bg-slate-950/50 border-y border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow="Featured Projects"
              title="Practical Software Built From Scratch"
              description="Web and mobile applications solving real workflows—from garage service billing to AI-assisted local city navigation."
            />
          </div>

          {/* Technology Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter projects by technology"
            className="flex flex-wrap items-center gap-2 lg:mb-12"
          >
            {FILTER_OPTIONS.map((filter) => {
              const active = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    active
                      ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-blue-500/20'
                      : 'border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:border-blue-500/50'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const hasLiveDemo = isConfiguredUrl(project.liveDemoUrl);
              const hasGithub = isConfiguredUrl(project.githubUrl);

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16 } }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className="group flex flex-col rounded-3xl border border-slate-200/80 dark:border-slate-800/90 bg-white/90 dark:bg-slate-900/65 backdrop-blur-xl overflow-hidden shadow-sm hover:border-blue-500/45 hover:shadow-xl hover:shadow-blue-500/5 transition-all"
                >
                  {/* Visual Preview / Screenshot Area */}
                  <div className="relative h-52 w-full overflow-hidden border-b border-slate-200/70 dark:border-slate-800">
                    <ProjectPreviewVisual project={project} />

                    {/* Status Badge */}
                    <span
                      className={`absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-md ${
                        project.status === 'Ongoing'
                          ? 'bg-amber-500/20 text-amber-200 border border-amber-400/30'
                          : project.status === 'Live'
                            ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                            : 'bg-blue-500/20 text-blue-200 border border-blue-400/30'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          project.status === 'Ongoing'
                            ? 'bg-amber-400 animate-pulse'
                            : project.status === 'Live'
                              ? 'bg-emerald-400'
                              : 'bg-blue-400'
                        }`}
                      />
                      {project.status}
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveModalProject(project)}
                      aria-label={`Inspect ${project.name} details`}
                      className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-slate-950/70 hover:bg-slate-950 text-slate-200 border border-white/15 px-2.5 py-1 text-[11px] font-medium backdrop-blur-md transition-colors"
                    >
                      <Eye className="h-3 w-3" />
                      <span>Details</span>
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 dark:text-blue-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 flex-1">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-600 dark:text-slate-400"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-500 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Project Action Buttons */}
                    <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {hasGithub ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950/60 px-3.5 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-blue-500/60 hover:text-blue-500 hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-500/10 transition-all"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>GitHub Repository</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          aria-disabled="true"
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/40 px-3.5 py-2.5 text-xs font-medium text-slate-400 dark:text-slate-500 cursor-not-allowed"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Repository Coming Soon</span>
                        </button>
                      )}

                      {hasLiveDemo ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-3.5 py-2.5 text-xs font-semibold text-white shadow-sm hover:brightness-110 hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-500/25 transition-all"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>{project.ctaLabel}</span>
                        </a>
                      ) : (
                        <span
                          title={`${project.ctaLabel} is not deployed yet`}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-100/80 dark:bg-slate-800/60 px-3.5 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 cursor-default"
                        >
                          <Clock className="h-3.5 w-3.5 text-amber-500" />
                          <span>{project.ctaLabel}: Coming Soon</span>
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 p-10 text-center">
            <Layers className="h-8 w-8 mx-auto text-slate-400 mb-3" />
            <p className="text-sm text-slate-600 dark:text-slate-400">
              No projects match the selected technology filter.
            </p>
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              className="w-full max-w-xl rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
            >
              <div className="relative h-48 border-b border-slate-200 dark:border-slate-800">
                <ProjectPreviewVisual project={activeModalProject} />
                <button
                  type="button"
                  onClick={() => setActiveModalProject(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/80 text-white hover:bg-slate-900 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    Status: {activeModalProject.status}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeModalProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-blue-500/10 px-2 py-0.5 text-[11px] font-semibold text-blue-600 dark:text-blue-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <h3
                  id="modal-project-title"
                  className="text-2xl font-bold text-slate-900 dark:text-white"
                >
                  {activeModalProject.name}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {activeModalProject.description}
                </p>

                <h4 className="mt-5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Features
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {activeModalProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-500 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {(isConfiguredUrl(activeModalProject.githubUrl) ||
                  isConfiguredUrl(activeModalProject.liveDemoUrl)) && (
                  <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-3">
                    {isConfiguredUrl(activeModalProject.githubUrl) && (
                      <a
                        href={activeModalProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-blue-500/60 hover:text-blue-500 transition-all"
                      >
                        <Github className="h-4 w-4" />
                        <span>GitHub Repository</span>
                      </a>
                    )}
                    {isConfiguredUrl(activeModalProject.liveDemoUrl) && (
                      <a
                        href={activeModalProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:brightness-110 transition-all"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>{activeModalProject.ctaLabel}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
