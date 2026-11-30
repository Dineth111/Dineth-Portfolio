'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { contactFormSchema } from '@/lib/validation';
import { Reveal } from '@/components/MotionPrimitives';

export function Contact() {
  const { personal } = portfolioData;
  const reduce = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      project: '',
      message: '',
      honeypot: '',
    },
  });

  const formValues = watch();
  const currentSubject = encodeURIComponent(
    formValues.project
      ? `Portfolio Inquiry: ${formValues.project} — ${formValues.name || 'Visitor'}`
      : 'Portfolio Inquiry'
  );
  const currentBody = encodeURIComponent(
    `Hi Dineth,\n\nName: ${formValues.name || ''}\nEmail: ${formValues.email || ''}\nTopic: ${
      formValues.project || ''
    }\n\n${formValues.message || ''}`
  );
  const directGmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${personal.email}&su=${currentSubject}&body=${currentBody}`;
  const directMailtoHref = `mailto:${personal.email}?subject=${currentSubject}&body=${currentBody}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const onSubmit = async (data) => {
    setSubmissionStatus('idle');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Could not deliver message right now.');
      }

      setSubmissionStatus('success');
      reset();
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to send directly through the server.'
      );
      setSubmissionStatus('error');
    }
  };

  const inputBase =
    'w-full px-3.5 py-2.5 rounded-md bg-elevated border text-ink text-sm placeholder:text-ink-muted focus:outline-none focus:border-terracotta transition-colors';

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 px-5 sm:px-8 border-t border-line"
      aria-label="Contact"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Direct Channels */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-mono text-ink-muted uppercase tracking-wider">
                05 / Contact
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl tracking-tight text-ink leading-[1.08]">
                Have a project or role in <span className="italic text-terracotta">mind</span>?
              </h2>
              <p className="text-sm sm:text-[15px] text-ink-secondary leading-[1.7]">
                Open to software engineering collaborations, ERP &amp; full-stack consulting, and mobile product builds. Reach out directly or send a note here.
              </p>
            </div>

            <div className="border-t border-line divide-y divide-line text-sm">
              {/* Email */}
              <div className="py-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                    Email
                  </div>
                  <a
                    href={`mailto:${personal.email}`}
                    className="font-medium text-ink hover:text-terracotta transition-colors truncate block mt-0.5"
                  >
                    {personal.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1.5 rounded-md border border-line hover:border-line-strong bg-surface/60 text-xs font-mono text-ink-secondary hover:text-ink inline-flex items-center gap-1.5 shrink-0 transition-colors"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={13} className="text-terracotta" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} /> Copy
                    </>
                  )}
                </button>
              </div>

              {/* Phone & WhatsApp */}
              <div className="py-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                    Phone / WhatsApp
                  </div>
                  <div className="font-medium text-ink mt-0.5">{personal.whatsapp}</div>
                </div>
                <a
                  href={personal.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono text-terracotta hover:underline"
                >
                  Message <ArrowUpRight size={13} />
                </a>
              </div>

              {/* Location & Response */}
              <div className="py-4 grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                    Based in
                  </div>
                  <div className="text-ink font-medium mt-0.5">{personal.location}</div>
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                    Response
                  </div>
                  <div className="text-ink font-medium mt-0.5">{personal.responseTime}</div>
                </div>
              </div>

              {/* Profiles */}
              <div className="py-4 flex items-center gap-5 text-xs font-mono text-ink-secondary">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-terracotta transition-colors"
                >
                  GitHub <ArrowUpRight size={13} />
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-terracotta transition-colors"
                >
                  LinkedIn <ArrowUpRight size={13} />
                </a>
                <a
                  href={personal.gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-terracotta transition-colors"
                >
                  Gmail <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right: Clean Bordered Form */}
          <Reveal delay={0.1} className="lg:col-span-7 p-6 sm:p-8 rounded-xl border border-line bg-surface/50 shadow-sm">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              {/* Spam Honeypot */}
              <input
                type="text"
                {...register('honeypot')}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-ink mb-1.5">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    {...register('name')}
                    className={`${inputBase} ${errors.name ? 'border-red-500' : 'border-line'}`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-ink mb-1.5">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    {...register('email')}
                    className={`${inputBase} ${errors.email ? 'border-red-500' : 'border-line'}`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="project" className="block text-xs font-medium text-ink mb-1.5">
                  Subject
                </label>
                <input
                  id="project"
                  type="text"
                  placeholder="Software role, mobile app build, web project..."
                  {...register('project')}
                  className={`${inputBase} ${errors.project ? 'border-red-500' : 'border-line'}`}
                />
                {errors.project && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.project.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-medium text-ink mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Share a quick overview of what you're working on..."
                  {...register('message')}
                  className={`${inputBase} resize-none ${errors.message ? 'border-red-500' : 'border-line'}`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.message.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <motion.button
                  whileHover={reduce ? undefined : { y: -1 }}
                  whileTap={reduce ? undefined : { scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-ink text-paper hover:bg-terracotta hover:text-white disabled:opacity-60 text-sm font-medium transition-colors shadow-sm"
                >
                  {isSubmitting ? 'Sending...' : 'Send message'}
                  <Send size={14} />
                </motion.button>

                <div className="flex items-center gap-3 text-xs font-mono text-ink-muted">
                  <a
                    href={directGmailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-terracotta transition-colors inline-flex items-center gap-1"
                  >
                    <Mail size={12} /> Gmail
                  </a>
                  <span>·</span>
                  <a
                    href={directMailtoHref}
                    className="hover:text-terracotta transition-colors"
                  >
                    Mail app
                  </a>
                </div>
              </div>

              {submissionStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-md border border-line-strong bg-paper text-xs space-y-2"
                >
                  <div className="flex items-center gap-2 font-semibold text-ink">
                    <CheckCircle2 size={16} className="text-terracotta shrink-0" />
                    Message sent to {personal.email}
                  </div>
                  <p className="text-ink-secondary">
                    Thanks for reaching out—I&apos;ll get back to you within 24 hours.
                  </p>
                </motion.div>
              )}

              {submissionStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-md border border-terracotta/40 bg-terracotta-soft text-xs space-y-2.5"
                >
                  <div className="flex items-center gap-2 font-semibold text-ink">
                    <AlertCircle size={16} className="text-terracotta shrink-0" />
                    Direct email fallback ready
                  </div>
                  <p className="text-ink-secondary">
                    {errorMessage} Your draft is preserved—send it directly via Gmail or your email client:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={directGmailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded bg-ink text-paper hover:bg-terracotta hover:text-white font-medium transition-colors"
                    >
                      Open in Gmail ↗
                    </a>
                    <a
                      href={directMailtoHref}
                      className="px-3 py-1.5 rounded border border-line-strong bg-paper text-ink font-medium"
                    >
                      Open Mail App
                    </a>
                  </div>
                </motion.div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
