'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import {
  Mail,
  Copy,
  Check,
  AlertCircle,
  CheckCircle2,
  Send,
  Github,
  Linkedin,
  MessageCircle,
  MapPin,
  Clock,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { contactFormSchema } from '@/lib/validation';
import { Reveal } from '@/components/MotionPrimitives';
import { MagneticButton } from '@/components/MagneticButton';

export function Contact() {
  const { personal } = portfolioData;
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

  const socialButtons = [
    { label: 'GitHub', href: personal.github, icon: Github },
    { label: 'LinkedIn', href: personal.linkedin, icon: Linkedin },
    { label: 'WhatsApp', href: personal.whatsappUrl, icon: MessageCircle },
    { label: 'Gmail', href: personal.gmailUrl, icon: Mail },
  ];

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 px-5 sm:px-8 border-t border-line bg-surface/35"
      aria-label="Contact"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Direct Channels */}
          <Reveal className="lg:col-span-5 space-y-7">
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

            <div className="space-y-3">
              {/* Email Card */}
              <div className="p-4 rounded-xl bg-paper border border-line flex items-center justify-between gap-3">
                <a
                  href={`mailto:${personal.email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-terracotta-soft text-terracotta flex items-center justify-center shrink-0">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                      Email
                    </div>
                    <div className="text-sm font-medium text-ink group-hover:text-terracotta transition-colors truncate">
                      {personal.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg border border-line hover:border-terracotta bg-surface text-ink-secondary hover:text-terracotta transition-colors shrink-0"
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copiedEmail ? <Check size={15} className="text-terracotta" /> : <Copy size={15} />}
                </button>
              </div>

              {/* WhatsApp Card */}
              <a
                href={personal.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-paper border border-line hover:border-terracotta/50 flex items-center justify-between gap-3 group transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-terracotta-soft text-terracotta flex items-center justify-center shrink-0">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                      WhatsApp Direct
                    </div>
                    <div className="text-sm font-medium text-ink group-hover:text-terracotta transition-colors">
                      {personal.whatsapp}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-mono text-terracotta">Chat →</span>
              </a>

              {/* Location & Response */}
              <div className="p-4 rounded-xl bg-paper border border-line grid grid-cols-2 gap-4 text-xs">
                <div className="flex items-start gap-2.5">
                  <MapPin size={15} className="text-terracotta shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] font-mono uppercase text-ink-muted">Based in</div>
                    <div className="font-medium text-ink mt-0.5">{personal.location}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock size={15} className="text-terracotta shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] font-mono uppercase text-ink-muted">Response</div>
                    <div className="font-medium text-ink mt-0.5">{personal.responseTime}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Icon Row */}
            <div className="pt-2 flex items-center gap-2.5">
              {socialButtons.map(({ label, href, icon: Icon }) => (
                <motion.a
                  key={label}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-paper hover:bg-terracotta border border-line hover:border-terracotta flex items-center justify-center text-ink-secondary hover:text-white transition-colors shadow-xs"
                  aria-label={label}
                  title={label}
                >
                  <Icon size={17} />
                </motion.a>
              ))}
            </div>
          </Reveal>

          {/* Right: Clean Bordered Form */}
          <Reveal delay={0.12} className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-line bg-paper shadow-sm">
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
                <MagneticButton
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-ink text-paper hover:bg-terracotta hover:text-white disabled:opacity-60 text-sm font-medium transition-colors shadow-sm"
                >
                  {isSubmitting ? 'Sending...' : 'Send message'}
                  <Send size={14} />
                </MagneticButton>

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
                  className="p-4 rounded-md border border-line-strong bg-surface text-xs space-y-2"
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
