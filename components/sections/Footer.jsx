'use client';

import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export function Footer() {
  const { personal, navigation } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-16 sm:py-20 px-4 sm:px-8 bg-[#010410] dark:bg-[#010410] light:bg-slate-900 text-slate-300 border-t border-white/10 dark:border-white/10 light:border-slate-800 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-12 pb-12 border-b border-white/10">
          {/* Col 1: Brand & Bio */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-black shadow-[0_0_15px_rgba(16,185,129,0.4)]">
                D
              </div>
              <span className="text-2xl font-black tracking-tight uppercase text-white">
                Dineth <span className="text-emerald-500">Sanjula</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 font-light max-w-sm leading-relaxed">
              IT Undergraduate & Full-Stack Developer specializing in high-performance web applications and native/cross-platform mobile apps.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
                {personal.availabilityStatus}
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-[0.25em] text-white">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {navigation.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-400 hover:text-emerald-400 transition-colors py-1 uppercase tracking-wider font-semibold"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Col 3: Social & Back-to-top */}
          <div className="md:col-span-3 space-y-4 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-black uppercase tracking-[0.25em] text-white mb-3">
                Connect
              </h4>
              <div className="flex gap-2.5">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-emerald-600 hover:text-white border border-white/10 flex items-center justify-center text-slate-300 transition-colors"
                  aria-label="GitHub Profile"
                >
                  <Github size={18} />
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-emerald-600 hover:text-white border border-white/10 flex items-center justify-center text-slate-300 transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={personal.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-emerald-600 hover:text-white border border-white/10 flex items-center justify-center text-slate-300 transition-colors"
                  aria-label="WhatsApp Contact"
                >
                  <MessageSquare size={18} />
                </a>
                <a
                  href={`mailto:${personal.email}`}
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-emerald-600 hover:text-white border border-white/10 flex items-center justify-center text-slate-300 transition-colors"
                  aria-label="Direct Email"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>

            {/* Back to top button */}
            <div>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-400 hover:text-emerald-400 py-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
              >
                Back To Top
                <div className="w-8 h-8 rounded-lg bg-white/5 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-all">
                  <ArrowUp size={16} />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 uppercase tracking-widest font-semibold">
          <p>© {new Date().getFullYear()} Dineth Sanjula Weerakkody. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Designed & Engineered with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
