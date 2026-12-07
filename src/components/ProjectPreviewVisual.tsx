import React from 'react';
import { Bot, Database, MapPin, Receipt, Wrench } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectPreviewVisualProps {
  project: ProjectItem;
}

/**
 * Renders either a real project screenshot (when imageUrl is configured)
 * or a crisp, bespoke UI mockup illustrating the project's actual domain.
 */
export const ProjectPreviewVisual: React.FC<ProjectPreviewVisualProps> = ({
  project,
}) => {
  if (project.imageUrl) {
    return (
      <img
        src={project.imageUrl}
        alt={`${project.name} screenshot`}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  if (project.previewTheme === 'flutter') {
    return (
      <div className="relative h-full w-full bg-gradient-to-br from-slate-900 via-[#0d1832] to-slate-950 p-5 flex items-center justify-center overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-blue-500/20 blur-2xl"
        />
        {/* Mobile Frame Mockup */}
        <div className="relative w-52 rounded-2xl border border-slate-700/80 bg-slate-900/95 p-3 shadow-2xl">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
            <div className="flex items-center gap-1.5">
              <Wrench className="h-3.5 w-3.5 text-sky-400" />
              <span className="text-[10px] font-semibold text-slate-200">
                Garage Invoice
              </span>
            </div>
            <span className="rounded bg-sky-500/20 px-1.5 py-0.5 text-[9px] font-mono text-sky-300">
              Flutter
            </span>
          </div>

          <div className="space-y-1.5 text-[10px]">
            <div className="flex justify-between rounded-lg bg-slate-800/80 px-2.5 py-1.5 text-slate-300">
              <span>Service Inspection</span>
              <span className="font-mono text-sky-300">Item #1</span>
            </div>
            <div className="flex justify-between rounded-lg bg-slate-800/80 px-2.5 py-1.5 text-slate-300">
              <span>Oil &amp; Filter Change</span>
              <span className="font-mono text-sky-300">Item #2</span>
            </div>
            <div className="flex items-center justify-between pt-1.5 border-t border-slate-800 text-slate-200 font-semibold">
              <span className="inline-flex items-center gap-1">
                <Receipt className="h-3 w-3 text-emerald-400" />
                Total Invoice
              </span>
              <span className="text-emerald-400 font-mono">Itemized</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewTheme === 'react') {
    return (
      <div className="relative h-full w-full bg-gradient-to-br from-slate-900 via-[#121633] to-slate-950 p-5 flex items-center justify-center overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-violet-500/20 blur-2xl"
        />
        {/* Web CRUD Window Mockup */}
        <div className="relative w-full max-w-[260px] rounded-xl border border-slate-700/80 bg-slate-900/95 p-3 shadow-2xl">
          <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-800">
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-rose-500/80" />
              <span className="h-2 w-2 rounded-full bg-amber-400/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-blue-300">
              <Database className="h-3 w-3" />
              ReactPro · Students
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/80 px-2.5 py-1.5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-blue-400" />
                <span className="text-[10px] text-slate-300">Student Directory</span>
              </div>
              <span className="text-[9px] font-mono text-emerald-400">CRUD</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/80 px-2.5 py-1.5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-violet-400" />
                <span className="text-[10px] text-slate-300">Router &amp; Axios API</span>
              </div>
              <span className="text-[9px] font-mono text-blue-400">Live</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // CityMate AI theme
  return (
    <div className="relative h-full w-full bg-gradient-to-br from-slate-900 via-[#0e1b35] to-[#191233] p-5 flex items-center justify-center overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 30% 35%, #3b82f6 1px, transparent 1px), radial-gradient(circle at 70% 65%, #8b5cf6 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />
      <div className="relative w-full max-w-[260px] rounded-xl border border-blue-500/30 bg-slate-900/95 p-3.5 shadow-2xl">
        <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-800">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white">
            <Bot className="h-3.5 w-3.5 text-violet-400" />
            CityMate AI
          </span>
          <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[9px] font-semibold text-amber-300">
            Ongoing
          </span>
        </div>

        <div className="rounded-lg bg-slate-950/80 border border-slate-800 p-2.5 space-y-2">
          <div className="flex items-center gap-2 text-[10px] text-slate-300">
            <MapPin className="h-3.5 w-3.5 text-blue-400 shrink-0" />
            <span>Nearby recommendations &amp; map routing</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[9px] font-mono text-slate-400">
              AI Assistant + Maps API
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
