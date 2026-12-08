import React, { useEffect, useMemo, useState } from 'react';
import { Download, Eye } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { DEFAULT_RESUME_PROFILE, ResumeSheet } from '../components/ResumeSheet';
import { useResumePreview } from '../components/ResumePreviewModal';
import { useToast } from '../components/Toast';
import { buildResumeData } from '../utils/resumeData';
import type { ResumeLayoutProfile } from '../utils/resumePdf';
import { handleResumeDownload } from '../utils/resume';

export const ResumePage: React.FC = () => {
  const resume = useMemo(() => buildResumeData(), []);
  const [profile, setProfile] = useState<ResumeLayoutProfile>(DEFAULT_RESUME_PROFILE);
  const { openPreview } = useResumePreview();
  const { showToast } = useToast();

  useEffect(() => {
    let cancelled = false;
    import('../utils/resumePdf').then(({ selectSinglePageLayout }) => {
      if (!cancelled) {
        setProfile(selectSinglePageLayout(resume));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [resume]);

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow="ATS Resume"
              title="One-Page A4 Curriculum Vitae"
              description="Dynamically generated from portfolioData.ts in a clean, single-column ATS-friendly format with selectable text and clickable links."
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:mb-12">
            <button
              type="button"
              onClick={openPreview}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/85 dark:bg-slate-900/70 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500/60 hover:text-blue-500 transition-colors"
            >
              <Eye className="h-4 w-4" />
              <span>Fullscreen Preview</span>
            </button>

            <button
              type="button"
              onClick={() => void handleResumeDownload(showToast)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:brightness-110 transition-all"
            >
              <Download className="h-4 w-4" />
              <span>Download ATS PDF</span>
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-slate-200/80 dark:bg-slate-950/70 p-3 sm:p-8 overflow-x-auto">
          <ResumeSheet resume={resume} profile={profile} />
        </div>
      </div>
    </section>
  );
};
