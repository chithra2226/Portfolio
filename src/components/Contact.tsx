import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Info,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { isConfiguredUrl, portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { useToast } from './Toast';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const Contact: React.FC = () => {
  const { showToast } = useToast();
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [statusNotice, setStatusNotice] = useState<{
    type: 'success' | 'error' | 'fallback';
    title: string;
    detail: string;
    mailtoHref?: string;
  } | null>(null);

  const emailjsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || '';
  const emailjsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() || '';
  const emailjsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || '';
  const isEmailJsConfigured = Boolean(
    emailjsServiceId && emailjsTemplateId && emailjsPublicKey
  );
  const hasLinkedIn = isConfiguredUrl(portfolioData.linkedin);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    } else if (data.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!data.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    } else if (data.subject.trim().length < 3) {
      nextErrors.subject = 'Subject must be at least 3 characters.';
    }

    if (!data.message.trim()) {
      nextErrors.message = 'Please enter your message.';
    } else if (data.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (
    field: keyof FormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (statusNotice) {
      setStatusNotice(null);
    }
  };

  const copyText = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      showToast(
        field === 'email' ? 'Email Copied' : 'Phone Number Copied',
        value,
        'success'
      );
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      showToast('Clipboard Unavailable', `Please copy manually: ${value}`, 'info');
    }
  };

  const buildMailtoHref = (data: FormValues) => {
    const body = `Name: ${data.name.trim()}\nEmail: ${data.email.trim()}\n\n${data.message.trim()}`;
    return `mailto:${portfolioData.email}?subject=${encodeURIComponent(
      data.subject.trim()
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatusNotice({
        type: 'error',
        title: 'Please check the form fields',
        detail: 'Fix the highlighted validation errors before submitting.',
      });
      return;
    }

    // Never falsely claim a message was sent if EmailJS env variables are missing
    if (!isEmailJsConfigured) {
      setStatusNotice({
        type: 'fallback',
        title: 'EmailJS Service Not Configured',
        detail:
          'EmailJS environment variables (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY) are not set in .env.local yet. Your message was not transmitted—please configure .env.local or send directly via your email app below.',
        mailtoHref: buildMailtoHref(values),
      });
      return;
    }

    setSubmitting(true);
    setStatusNotice(null);

    try {
      const response = await emailjs.send(
        emailjsServiceId,
        emailjsTemplateId,
        {
          user_name: values.name.trim(),
          user_email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        },
        {
          publicKey: emailjsPublicKey,
        }
      );

      if (response.status !== 200) {
        throw new Error(`EmailJS returned status ${response.status}`);
      }

      setStatusNotice({
        type: 'success',
        title: 'Message Sent Successfully',
        detail:
          'Thank you for reaching out! Your message has been delivered and I will get back to you soon.',
      });
      setValues({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      const detailMessage =
        error && typeof error === 'object' && 'text' in error && typeof error.text === 'string'
          ? `Email delivery failed (${error.text}). Please try again or use the direct email button below.`
          : 'There was a network or EmailJS service error sending your message. Please try again or use the direct email button below.';

      setStatusNotice({
        type: 'error',
        title: 'Unable to Send Message',
        detail: detailMessage,
        mailtoHref: buildMailtoHref(values),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-28 bg-slate-50/70 dark:bg-slate-950/50 border-t border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Connect & Build Together"
          description="Available for Software Developer internships, entry-level roles, and collaborative web or mobile projects."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="rounded-3xl border border-slate-200/80 dark:border-slate-800/90 bg-white/85 dark:bg-slate-900/60 backdrop-blur-xl p-6 sm:p-7 space-y-5 shadow-sm">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Name
                  </p>
                  <p className="mt-0.5 text-base font-bold text-slate-900 dark:text-white">
                    {portfolioData.personal.name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-slate-900 dark:text-white">
                    {portfolioData.personal.location}
                  </p>
                </div>
              </div>

              {/* Phone (tel:) */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-3.5">
                <a
                  href={`tel:${portfolioData.phone}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Phone (Click to call)
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors truncate">
                      {portfolioData.phoneDisplay}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyText(portfolioData.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  className="rounded-lg p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-500/10 transition-colors"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Email (mailto:) */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-3.5">
                <a
                  href={`mailto:${portfolioData.email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Email (Click to email)
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors truncate">
                      {portfolioData.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyText(portfolioData.email, 'email')}
                  aria-label="Copy email address"
                  className="rounded-lg p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-500/10 transition-colors"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Social & Email Action Buttons */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={portfolioData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:border-blue-500/60 hover:text-blue-500 hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-500/10 transition-all"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub Profile</span>
                </a>

                {hasLinkedIn ? (
                  <a
                    href={portfolioData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:border-blue-500/60 hover:text-blue-500 hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-500/15 transition-all"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn Profile</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        'LinkedIn Profile Link Pending',
                        'Add your real LinkedIn URL in src/data/portfolioData.ts to enable direct navigation.',
                        'info'
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/40 px-4 py-2.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:border-blue-500/50 hover:text-blue-500 transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn Pending</span>
                  </button>
                )}

                <a
                  href={`mailto:${portfolioData.email}`}
                  aria-label={`Email Me at ${portfolioData.email}`}
                  title={`Compose email to ${portfolioData.email}`}
                  className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:brightness-110 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30 transition-all"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Me</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 rounded-3xl border border-slate-200/80 dark:border-slate-800/90 bg-white/85 dark:bg-slate-900/60 backdrop-blur-xl p-6 sm:p-8 shadow-sm"
          >
            <div className="mb-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Send a Message
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Fill out the form below. All fields are validated before submission.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="e.g. Recruiter / Hiring Manager"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-xl border bg-slate-50/70 dark:bg-slate-950/70 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                      errors.name
                        ? 'border-rose-500 focus:ring-rose-500/30'
                        : 'border-slate-200 dark:border-slate-800 focus:border-blue-500 focus:ring-blue-500/30'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-500">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-xl border bg-slate-50/70 dark:bg-slate-950/70 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                      errors.email
                        ? 'border-rose-500 focus:ring-rose-500/30'
                        : 'border-slate-200 dark:border-slate-800 focus:border-blue-500 focus:ring-blue-500/30'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-500">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Internship / Software Developer Opportunity"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full rounded-xl border bg-slate-50/70 dark:bg-slate-950/70 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                    errors.subject
                      ? 'border-rose-500 focus:ring-rose-500/30'
                      : 'border-slate-200 dark:border-slate-800 focus:border-blue-500 focus:ring-blue-500/30'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-500">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Share details about the role, project, or collaboration..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full rounded-xl border bg-slate-50/70 dark:bg-slate-950/70 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all resize-y ${
                    errors.message
                      ? 'border-rose-500 focus:ring-rose-500/30'
                      : 'border-slate-200 dark:border-slate-800 focus:border-blue-500 focus:ring-blue-500/30'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-500">{errors.message}</p>
                )}
              </div>

              {/* Honest Status / Validation Banner */}
              {statusNotice && (
                <div
                  role="status"
                  className={`rounded-2xl border p-4 text-sm ${
                    statusNotice.type === 'success'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                      : statusNotice.type === 'error'
                        ? 'border-rose-500/30 bg-rose-500/10 text-rose-800 dark:text-rose-200'
                        : 'border-blue-500/30 bg-blue-500/10 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {statusNotice.type === 'success' ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500 mt-0.5" />
                    ) : statusNotice.type === 'error' ? (
                      <AlertCircle className="h-5 w-5 shrink-0 text-rose-500 mt-0.5" />
                    ) : (
                      <Info className="h-5 w-5 shrink-0 text-blue-500 mt-0.5" />
                    )}
                    <div className="space-y-2">
                      <p className="font-semibold">{statusNotice.title}</p>
                      <p className="text-xs sm:text-sm opacity-90 leading-relaxed">
                        {statusNotice.detail}
                      </p>
                      {statusNotice.mailtoHref && (
                        <a
                          href={statusNotice.mailtoHref}
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-110 transition-all"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Open in Default Email App</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
