'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Mail,
  MessageSquare,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Github,
  Linkedin,
  Clock,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { contactFormSchema } from '@/lib/validation';
import { MagneticButton } from '@/components/MagneticButton';

export function Contact() {
  const { personal } = portfolioData;
  const shouldReduceMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback
    }
  };

  const onSubmit = async (data) => {
    setSubmissionStatus('idle');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to deliver message.');
      }

      setSubmissionStatus('success');
      reset();
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to send message. Please reach out to dinethsanjula647@gmail.com directly.';
      setErrorMessage(msg);
      setSubmissionStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-36 px-4 sm:px-8 relative bg-slate-100/70 dark:bg-[#020617] text-slate-900 dark:text-slate-100 transition-colors overflow-hidden"
      aria-label="Contact Section"
    >
      {/* Radial ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.08),transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16 sm:mb-24">
          <motion.span
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-emerald-500 text-xs font-black uppercase tracking-[0.5em] block mb-3"
          >
            Start a Conversation
          </motion.span>
          <motion.h2
            initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-tight uppercase text-slate-950 dark:text-white"
          >
            Let&apos;s Build <span className="text-emerald-500 italic">Together</span>
            <span className="text-emerald-500">.</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Direct Contact Info & Availability */}
          <div className="lg:col-span-5 glass-card p-8 sm:p-10 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-white/[0.02] shadow-2xl flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 block mb-2">
                Direct Channels
              </span>
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-slate-950 dark:text-white mb-4 italic">
                Get In Touch
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-light leading-relaxed mb-8">
                Available for full-time engineering positions, freelance software contracts, and technical consulting.
              </p>

              <div className="space-y-4">
                {/* Email with Click to Copy */}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 flex items-center justify-between group transition-all text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  aria-label="Copy email address"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
                      <Mail size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Email Address</p>
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white truncate">
                        {personal.email}
                      </p>
                    </div>
                  </div>
                  <div className="text-slate-400 group-hover:text-emerald-500 ml-2 shrink-0">
                    {copiedEmail ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
                  </div>
                </button>

                {/* WhatsApp Direct */}
                <a
                  href={personal.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 flex items-center justify-between group transition-all text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-500 shrink-0">
                      <MessageSquare size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">WhatsApp Direct</p>
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                        {personal.whatsapp}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 group-hover:underline">
                    Chat &rarr;
                  </span>
                </a>

                {/* Location */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Location Base</p>
                    <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                      {personal.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Operating Availability and SLA */}
            <div className="pt-8 mt-8 border-t border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <Clock size={15} className="text-emerald-500" />
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-500 dark:text-slate-400">
                  Availability & Response
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[10px] uppercase text-slate-500 dark:text-slate-400 block font-semibold">Active Hours</span>
                  <span className="font-bold text-slate-900 dark:text-white">{personal.workingHours}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-slate-500 dark:text-slate-400 block font-semibold">Response Time</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">{personal.responseTime}</span>
                </div>
              </div>

              {/* Social links */}
              <div className="pt-6 flex items-center gap-3">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  aria-label="GitHub Profile"
                >
                  <Github size={16} />
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={16} />
                </a>
                <span className="text-[10px] uppercase font-bold text-slate-500 ml-auto">
                  Status: <span className="text-emerald-600 dark:text-emerald-400">{personal.availabilityStatus}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form with Validation */}
          <div className="lg:col-span-7 glass-card p-8 sm:p-12 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-white/[0.02] shadow-2xl flex flex-col justify-between">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
              {/* Spam Honeypot Field */}
              <input
                type="text"
                {...register('honeypot')}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid sm:grid-cols-2 gap-6">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                    Your Name <span className="text-emerald-500">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Dineth Sanjula"
                    {...register('name')}
                    className={`w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border ${
                      errors.name ? 'border-red-500/80' : 'border-slate-300 dark:border-white/10'
                    } text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-500`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-500 dark:text-red-400 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                    Your Email <span className="text-emerald-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="dineth@example.com"
                    {...register('email')}
                    className={`w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border ${
                      errors.email ? 'border-red-500/80' : 'border-slate-300 dark:border-white/10'
                    } text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-500`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-500 dark:text-red-400 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Project Type */}
              <div>
                <label htmlFor="project" className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                  Project or Purpose <span className="text-emerald-500">*</span>
                </label>
                <input
                  id="project"
                  type="text"
                  placeholder="e.g. Mobile App Development, Full-Stack Portal, Job Opportunity"
                  {...register('project')}
                  className={`w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border ${
                    errors.project ? 'border-red-500/80' : 'border-slate-300 dark:border-white/10'
                  } text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-500`}
                />
                {errors.project && (
                  <p className="mt-1.5 text-xs text-red-500 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.project.message}
                  </p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                  Project Details / Message <span className="text-emerald-500">*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell me about your timeline, tech stack, and goals..."
                  {...register('message')}
                  className={`w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border ${
                    errors.message ? 'border-red-500/80' : 'border-slate-300 dark:border-white/10'
                  } text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-500 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.message.message}
                  </p>
                )}
              </div>

              {/* Submission Button */}
              <div>
                <MagneticButton
                  type="submit"
                  className={`w-full py-4 rounded-xl text-white font-black text-xs uppercase tracking-[0.25em] flex items-center justify-center gap-2.5 transition-all shadow-xl ${
                    isSubmitting
                      ? 'bg-emerald-700 opacity-70 cursor-not-allowed'
                      : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/30'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Transmit Message <Send size={15} />
                    </>
                  )}
                </MagneticButton>
              </div>

              {/* Success Notification */}
              {submissionStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-400 text-xs font-semibold"
                >
                  <CheckCircle2 size={18} className="shrink-0" />
                  <span>
                    Thank you! Your message has been delivered. I will respond to your email within 24 hours.
                  </span>
                </motion.div>
              )}

              {/* Error Notification */}
              {submissionStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-3 text-red-400 text-xs font-semibold"
                >
                  <AlertCircle size={18} className="shrink-0" />
                  <span>{errorMessage}</span>
                </motion.div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
