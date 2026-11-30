'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export function Footer() {
  const { personal, navigation } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { label: 'GitHub', href: personal.github, icon: Github, external: true },
    { label: 'LinkedIn', href: personal.linkedin, icon: Linkedin, external: true },
    { label: 'WhatsApp', href: personal.whatsappUrl, icon: MessageCircle, external: true },
    { label: 'Email', href: `mailto:${personal.email}`, icon: Mail, external: false },
  ];

  return (
    <footer className="py-14 sm:py-16 px-5 sm:px-8 border-t border-line bg-paper text-ink-secondary">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-line">
          {/* Col 1: Brand & Summary */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#home"
              className="font-serif text-2xl sm:text-3xl tracking-tight text-ink hover:text-terracotta transition-colors inline-block"
            >
              Dineth <span className="italic text-terracotta">Sanjula</span>
            </a>
            <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed max-w-sm">
              Associate Software Engineer at Raxwo Pvt Ltd &amp; IT undergraduate at SLIIT Kandy building scalable MERN ERP platforms, mobile apps, and AI tools.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="w-2 h-2 rounded-full bg-terracotta" />
              <span className="text-[11px] font-mono text-ink-muted">
                {personal.location}
              </span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-ink">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {navigation.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-ink-secondary hover:text-terracotta transition-colors py-1 font-medium"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Col 3: Social Icons & Back to Top */}
          <div className="md:col-span-3 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-ink">
                Connect
              </h4>
              <div className="flex items-center gap-2.5">
                {socialLinks.map(({ label, href, icon: Icon, external }) => (
                  <motion.a
                    key={label}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="w-10 h-10 rounded-xl bg-surface hover:bg-terracotta border border-line hover:border-terracotta flex items-center justify-center text-ink-secondary hover:text-white transition-colors"
                    aria-label={label}
                    title={label}
                  >
                    <Icon size={17} />
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 text-xs font-mono text-ink-secondary hover:text-terracotta transition-colors group"
              >
                <span>Back to top</span>
                <span className="w-8 h-8 rounded-lg bg-surface group-hover:bg-terracotta border border-line group-hover:border-terracotta flex items-center justify-center text-ink group-hover:text-white transition-colors">
                  <ArrowUp size={14} />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-ink-muted">
          <p>© {new Date().getFullYear()} {personal.fullName}. All rights reserved.</p>
          <p>Kuliyapitiya &amp; Colombo, Sri Lanka</p>
        </div>
      </div>
    </footer>
  );
}
