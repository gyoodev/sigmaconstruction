'use client';

import React, { useEffect, useCallback, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ProjectGalleryItem } from '@/lib/types/project';

export interface LightboxProps {
  images: ProjectGalleryItem[];
  currentIndex?: number;
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (index: number) => void;
}

export function Lightbox({
  images,
  currentIndex,
  initialIndex = 0,
  isOpen,
  onClose,
  onNavigate,
}: LightboxProps) {
  const [internalIndex, setInternalIndex] = useState(currentIndex ?? initialIndex);

  useEffect(() => {
    if (currentIndex !== undefined) {
      setInternalIndex(currentIndex);
    } else if (initialIndex !== undefined) {
      setInternalIndex(initialIndex);
    }
  }, [currentIndex, initialIndex]);

  const activeIndex = currentIndex !== undefined ? currentIndex : internalIndex;
  const currentImage = images[activeIndex] || images[0];

  const handleNavigate = useCallback(
    (idx: number) => {
      setInternalIndex(idx);
      onNavigate?.(idx);
    },
    [onNavigate]
  );

  const handlePrev = useCallback(() => {
    if (images.length === 0) return;
    const prevIdx = (activeIndex - 1 + images.length) % images.length;
    handleNavigate(prevIdx);
  }, [activeIndex, images.length, handleNavigate]);

  const handleNext = useCallback(() => {
    if (images.length === 0) return;
    const nextIdx = (activeIndex + 1) % images.length;
    handleNavigate(nextIdx);
  }, [activeIndex, images.length, handleNavigate]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen || !currentImage) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-obsidian/95 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10 select-none"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between z-10 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3 font-mono text-xs text-gold">
            <span className="w-2 h-2 rounded-full bg-gold" />
            <span>
              ARCHITECTURAL SPECIFICATION ARCHIVE [{activeIndex + 1} / {images.length}]
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 bg-charcoal hover:bg-gold hover:text-obsidian text-offwhite transition-colors border border-white/10"
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Center Main Image & Navigation Arrows */}
        <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
          {images.length > 1 && (
            <button
              onClick={handlePrev}
              className="absolute left-2 sm:left-6 z-20 p-3 bg-charcoal/80 hover:bg-gold hover:text-obsidian text-offwhite border border-white/10 backdrop-blur-md transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          <motion.div
            key={currentImage.id || activeIndex}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3 }}
            className="relative max-w-5xl max-h-[70vh] w-full h-full flex items-center justify-center"
          >
            <Image
              src={currentImage.url}
              alt={currentImage.caption || 'Project visual'}
              fill
              className="object-contain"
              sizes="(max-width: 1280px) 100vw, 1280px"
              priority
            />
          </motion.div>

          {images.length > 1 && (
            <button
              onClick={handleNext}
              className="absolute right-2 sm:right-6 z-20 p-3 bg-charcoal/80 hover:bg-gold hover:text-obsidian text-offwhite border border-white/10 backdrop-blur-md transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* Bottom Caption & Thumbnail Strip */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-4 z-10">
          <p className="font-mono text-xs text-offwhite tracking-wide">
            {currentImage.caption || 'Structural detail view'}
          </p>

          <div className="flex items-center gap-2 overflow-x-auto max-w-md py-1">
            {images.map((img, idx) => (
              <button
                key={img.id || idx}
                onClick={() => handleNavigate(idx)}
                className={`relative w-12 h-8 flex-shrink-0 border transition-all ${
                  idx === activeIndex ? 'border-gold scale-105 opacity-100' : 'border-white/20 opacity-50 hover:opacity-80'
                }`}
              >
                <Image src={img.url} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
