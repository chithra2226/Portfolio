import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, FileText, X } from 'lucide-react';
import { buildResumeData } from '../utils/resumeData';
import type { ResumeLayoutProfile } from '../utils/resumePdf';
import { handleResumeDownload } from '../utils/resume';
import { useToast } from './Toast';
import { DEFAULT_RESUME_PROFILE, ResumeSheet } from './ResumeSheet';

interface ResumePreviewContextValue {
  isOpen: boolean;
  openPreview: () => void;
  closePreview: () => void;
}

const ResumePreviewContext = createContext<ResumePreviewContextValue | null>(null);

export const ResumePreviewProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [profile, setProfile] = useState<ResumeLayoutProfile>(DEFAULT_RESUME_PROFILE);
  const { showToast } = useToast();

  const openPreview = useCallback(() => setIsOpen(true), []);
  const closePreview = useCallback(() => setIsOpen(false), []);

  const resume = useMemo(() => (isOpen ? buildResumeData() : null), [isOpen]);

  useEffect(() => {
    if (!isOpen || !resume) return;

    let cancelled = false;
    import('../utils/resumePdf').then(({ selectSinglePageLayout }) => {
      if (!cancelled) {
        setProfile(selectSinglePageLayout(resume));
      }
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelled = true;
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, resume]);

  return (
    <ResumePreviewContext.Provider value={{ isOpen, openPreview, closePreview }}>
      {children}

      <AnimatePresence>
        {isOpen && resume && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePreview}
            className="fixed inset-0 z-50 flex flex-col bg-slate-950/80 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="resume-preview-title"
              className="mx-auto my-auto w-full max-w-4xl rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
            >
              {/* Modal Top Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900 px-4 sm:px-6 py-3.5 shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <h2
                      id="resume-preview-title"
                      className="text-sm sm:text-base font-bold text-white truncate"
                    >
                      A4 One-Page ATS Resume Preview — {resume.fullName}
                    </h2>
                    <p className="text-[11px] sm:text-xs text-slate-400 truncate">
                      210 × 297 mm Portrait · Single-column · Live synced from portfolioData.ts
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => void handleResumeDownload(showToast)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-md hover:brightness-110 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download PDF</span>
                  </button>

                  <button
                    type="button"
                    onClick={closePreview}
                    aria-label="Close resume preview"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs sm:text-sm font-medium text-slate-200 hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <X className="h-4 w-4" />
                    <span className="hidden sm:inline">Close</span>
                  </button>
                </div>
              </div>

              {/* Scrollable A4 Portrait White Sheet */}
              <div className="flex-1 overflow-y-auto bg-slate-200 dark:bg-slate-950/90 p-3 sm:p-7">
                <ResumeSheet resume={resume} profile={profile} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ResumePreviewContext.Provider>
  );
};

export function useResumePreview() {
  const ctx = useContext(ResumePreviewContext);
  if (!ctx) {
    throw new Error('useResumePreview must be used within ResumePreviewProvider');
  }
  return ctx;
}
