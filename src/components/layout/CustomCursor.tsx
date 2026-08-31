'use client';

import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export function CustomCursor() {
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs
  const springX = useSpring(mouseX, { stiffness: 450, damping: 28 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 28 });

  useEffect(() => {
    // Only enable on desktop pointer devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    document.body.classList.add('has-custom-cursor');

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Check for custom cursor text
      const cursorTarget = target.closest('[data-cursor-text]') as HTMLElement | null;
      if (cursorTarget) {
        setCursorText(cursorTarget.getAttribute('data-cursor-text'));
        setIsHovered(true);
      } else {
        setCursorText(null);
        // Check for general interactive elements
        const interactive = target.closest('a, button, input, textarea, select, [role="button"]');
        setIsHovered(Boolean(interactive));
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-50 flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
      style={{
        x: springX,
        y: springY,
      }}
    >
      {cursorText ? (
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          className="bg-gold text-obsidian px-3 py-1.5 rounded-full font-mono text-[10px] font-bold tracking-wider uppercase whitespace-nowrap shadow-2xl flex items-center gap-1.5"
        >
          {cursorText}
        </motion.div>
      ) : (
        <motion.div
          animate={{
            width: isHovered ? 48 : 8,
            height: isHovered ? 48 : 8,
            backgroundColor: isHovered ? 'rgba(200, 169, 107, 0.15)' : '#C8A96B',
            borderColor: isHovered ? '#C8A96B' : 'transparent',
            borderWidth: isHovered ? 1 : 0,
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="rounded-full flex items-center justify-center backdrop-blur-xs"
        />
      )}
    </motion.div>
  );
}
