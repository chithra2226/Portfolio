import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Calendar,
  ExternalLink,
  Eye,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  Maximize2,
  QrCode,
  Sparkles,
  X,
} from 'lucide-react';
import {
  isConfiguredUrl,
  portfolioData,
  type ShowcaseCertificateItem,
} from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export const Certifications: React.FC = () => {
  const [previewImageCert, setPreviewImageCert] =
    useState<ShowcaseCertificateItem | null>(null);

  useEffect(() => {
    if (!previewImageCert) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPreviewImageCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewImageCert]);

  return (
    <section
      id="certifications"
      className="py-14 sm:py-20 bg-slate-50/70 dark:bg-slate-950/50 border-y border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications & Training"
          title="Credentials, Courses & Technical Programs"
          description="Organized credentials across proctored certifications, technical courses, domain masterclasses, and hands-on student development programs."
        />

        <div className="space-y-12">
          {portfolioData.certificationCategories.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.4, delay: catIdx * 0.05 }}
            >
              {/* Category Heading */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800/80 pb-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/15 to-violet-600/15 text-blue-600 dark:text-blue-400">
                    <FolderOpen className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                  {category.items.length}{' '}
                  {category.items.length === 1 ? 'Certificate' : 'Certificates'}
                </span>
              </div>

              {/* Cards Grid */}
              <div
                className={`grid grid-cols-1 gap-6 ${
                  category.items.length > 1 ? 'md:grid-cols-2' : 'md:grid-cols-2'
                }`}
              >
                {category.items.map((cert, idx) => {
                  const hasVerificationUrl = isConfiguredUrl(cert.verificationUrl);
                  const isImage = cert.fileType === 'image';

                  return (
                    <motion.article
                      key={cert.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className="group rounded-3xl border border-slate-200/80 dark:border-slate-800/90 bg-white/85 dark:bg-slate-900/60 backdrop-blur-xl p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:border-blue-500/40 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300"
                    >
                      <div>
                        {/* Card Top Badges */}
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                            <Award className="h-3.5 w-3.5" />
                            {cert.certificateType}
                          </span>

                          <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:text-slate-400">
                            {isImage ? (
                              <ImageIcon className="h-3 w-3 text-violet-500" />
                            ) : (
                              <FileText className="h-3 w-3 text-blue-500" />
                            )}
                            {isImage ? 'Image' : 'PDF'}
                          </span>
                        </div>

                        {/* Title & Organization */}
                        <h4 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">
                          {cert.title}
                        </h4>
                        <p className="mt-1.5 text-sm font-semibold text-violet-600 dark:text-violet-400">
                          {cert.organizationLabel}: {cert.issuer}
                        </p>

                        {/* Date / Duration Pill */}
                        {cert.dateValue && (
                          <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                            <Calendar className="h-3.5 w-3.5 text-blue-500" />
                            <span>
                              {cert.dateLabel ? `${cert.dateLabel}: ` : ''}
                              {cert.dateValue}
                            </span>
                          </div>
                        )}

                        {/* Key Metadata Grid */}
                        {cert.metaRows && cert.metaRows.length > 0 && (
                          <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {cert.metaRows.map((row) => (
                              <div
                                key={row.label}
                                className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/80 dark:bg-slate-950/50 px-3 py-2"
                              >
                                <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                                  {row.label}
                                </dt>
                                <dd className="mt-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                                  {row.value}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        )}

                        {/* Certificate ID / Roll Number */}
                        {cert.certificateId && (
                          <div className="mt-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-950/40 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                              {cert.certificateIdLabel ?? 'Certificate ID'}
                            </span>
                            <code className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200 select-all">
                              {cert.certificateId}
                            </code>
                          </div>
                        )}

                        {/* Inline PDF Document Preview */}
                        {!isImage && cert.showPreview && (
                          <a
                            href={cert.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${cert.title} PDF certificate in a new tab`}
                            className="mt-4 block w-full overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 relative group/pdf focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                          >
                            <iframe
                              src={`${cert.fileUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                              title={`${cert.title} PDF preview`}
                              loading="lazy"
                              tabIndex={-1}
                              className="h-44 w-full pointer-events-none border-0 bg-white"
                            />
                            <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm transition-transform duration-200 group-hover/pdf:scale-105">
                              <ExternalLink className="h-3 w-3" />
                              Open PDF
                            </span>
                          </a>
                        )}

                        {/* Inline Image Preview for Image Certificates */}
                        {isImage && (
                          <button
                            type="button"
                            onClick={() => setPreviewImageCert(cert)}
                            aria-label={`Preview ${cert.title} certificate image`}
                            className="mt-4 block w-full overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 text-left relative group/img focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                          >
                            <img
                              src={cert.fileUrl}
                              alt={`${cert.title} certificate from ${cert.issuer}`}
                              loading="lazy"
                              className="h-44 w-full object-cover object-center transition-transform duration-300 group-hover/img:scale-[1.02]"
                            />
                            <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                              <Maximize2 className="h-3 w-3" />
                              Preview
                            </span>
                          </button>
                        )}

                        {/* NPTEL QR Verification Note */}
                        {cert.verificationNote && (
                          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-blue-500/20 bg-blue-500/5 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            <QrCode className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                            <span>{cert.verificationNote}</span>
                          </div>
                        )}
                      </div>

                      {/* Card Actions */}
                      <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-wrap gap-2.5">
                        {isImage ? (
                          <button
                            type="button"
                            onClick={() => setPreviewImageCert(cert)}
                            className="inline-flex flex-1 min-w-[150px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white hover:brightness-110 transition-all"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>View Certificate</span>
                          </button>
                        ) : (
                          <a
                            href={cert.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 min-w-[150px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white hover:brightness-110 transition-all"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>View Certificate</span>
                          </a>
                        )}

                        {hasVerificationUrl && (
                          <a
                            href={cert.verificationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 min-w-[150px] items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/60 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>{cert.verificationLabel ?? 'Verify Credential'}</span>
                          </a>
                        )}
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Training Exposure Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4 }}
          className="mt-10 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/75 dark:bg-slate-900/50 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-400">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Additional Training Exposure
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Domains covered through workshops and guided technical sessions
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {portfolioData.trainingExposure.map((domain) => (
              <span
                key={domain}
                className="rounded-xl border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300"
              >
                {domain}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Image Certificate Preview Modal */}
      <AnimatePresence>
        {previewImageCert && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-image-preview-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewImageCert(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800 px-5 py-4 sm:px-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                    {previewImageCert.certificateType} · {previewImageCert.issuer}
                  </p>
                  <h3
                    id="cert-image-preview-title"
                    className="mt-0.5 text-base sm:text-lg font-bold text-slate-900 dark:text-white"
                  >
                    {previewImageCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewImageCert(null)}
                  aria-label="Close certificate preview"
                  className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="max-h-[70vh] overflow-auto bg-slate-100 dark:bg-slate-950 p-3 sm:p-5 flex items-center justify-center">
                <img
                  src={previewImageCert.fileUrl}
                  alt={`${previewImageCert.title} certificate`}
                  className="max-h-[62vh] w-auto rounded-xl object-contain shadow-md"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 dark:border-slate-800 px-5 py-3.5 sm:px-6">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {previewImageCert.dateLabel}: {previewImageCert.dateValue}
                </span>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPreviewImageCert(null)}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    Close
                  </button>
                  <a
                    href={previewImageCert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white hover:brightness-110 transition-all"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open Full-Size Image</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
