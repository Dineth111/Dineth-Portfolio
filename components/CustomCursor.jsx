'use client';

import { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isEnabled, setIsEnabled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const isTouch =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches;

    if (isTouch || shouldReduceMotion) {
      setIsEnabled(false);
      return;
    }

    setIsEnabled(true);

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button')
      ) {
        setIsHovering(true);
        setCursorText('OPEN');
      } else if (target.closest('.project-card') || target.closest('[data-cursor="view"]')) {
        setIsHovering(true);
        setCursorText('VIEW');
      } else {
        setIsHovering(false);
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [shouldReduceMotion]);

  if (!isEnabled) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 rounded-full pointer-events-none z-[10000] mix-blend-difference hidden md:flex items-center justify-center text-[9px] font-black tracking-widest uppercase select-none transition-opacity duration-300"
      animate={{
        x: position.x - (isHovering ? 36 : 7),
        y: position.y - (isHovering ? 36 : 7),
        width: isHovering ? 72 : 14,
        height: isHovering ? 72 : 14,
        backgroundColor: isHovering ? 'rgba(16, 185, 129, 0.95)' : '#ffffff',
        opacity: position.x < 0 ? 0 : 1,
      }}
      transition={{ type: 'spring', damping: 25, stiffness: 300, mass: 0.4 }}
    >
      {isHovering && <span className="text-black font-extrabold">{cursorText}</span>}
    </motion.div>
  );
}
