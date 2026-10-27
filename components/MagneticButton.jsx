'use client';

import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function MagneticButton({
  children,
  className = '',
  href,
  onClick,
  type = 'button',
  download,
  target,
  rel,
  ariaLabel,
}) {
  const buttonRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !buttonRef.current) return;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * 0.28;
    const y = (e.clientY - (top + height / 2)) * 0.28;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const content = (
    <motion.div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', damping: 20, stiffness: 220, mass: 0.4 }}
      className={`relative inline-flex items-center justify-center cursor-pointer transition-all ${className}`}
    >
      {children}
    </motion.div>
  );

  if (href) {
    const isInternal = href.startsWith('#') || href.startsWith('/');
    const effectiveTarget = target || (isInternal ? undefined : '_blank');
    const effectiveRel = rel || (isInternal ? undefined : 'noopener noreferrer');

    return (
      <a
        href={href}
        download={download}
        target={effectiveTarget}
        rel={effectiveRel}
        aria-label={ariaLabel}
        className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-full"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-full text-left"
    >
      {content}
    </button>
  );
}
