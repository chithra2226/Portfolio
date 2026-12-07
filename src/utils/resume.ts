import type { ToastVariant } from '../components/Toast';

type NotifyFn = (title: string, message?: string, variant?: ToastVariant) => void;

/**
 * Dynamically loads the PDF generator and creates an ATS-friendly PDF resume
 * directly from portfolioData.ts without requiring a static PDF file.
 */
export async function handleResumeDownload(notify: NotifyFn): Promise<void> {
  try {
    const { generateAndDownloadResumePdf } = await import('./resumePdf');
    const filename = generateAndDownloadResumePdf();
    notify(
      'Resume Generated & Downloaded',
      `${filename} has been created from your latest portfolio data.`,
      'success'
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unable to generate PDF resume.';
    notify('Resume Generation Failed', message, 'warning');
  }
}
