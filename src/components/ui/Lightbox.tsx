'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect } from 'react';

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  image: string;
  title: string;
  category: string;
  year?: number;
  currentIndex: number;
  totalImages: number;
  onNext: () => void;
  onPrev: () => void;
}

/**
 * Premium Lightbox Modal - Immersive full-screen image viewer
 * Features:
 * - Full-screen overlay with backdrop blur
 * - Image zoom and pan (future enhancement)
 * - Keyboard navigation (ESC, Arrow keys)
 * - Smooth Framer Motion animations
 * - Previous/Next navigation
 * - Image details overlay
 * - Click outside to close
 */
export function Lightbox({
  isOpen,
  onClose,
  image,
  title,
  category,
  year,
  currentIndex,
  totalImages,
  onNext,
  onPrev,
}: LightboxProps) {
  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    // Prevent body scroll when lightbox is open
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-charcoal/98 backdrop-blur-xl z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />

          {/* Lightbox Container */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
            {/* Close Button */}
            <motion.button
              className="absolute top-4 right-4 sm:top-8 sm:right-8 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:border-gold transition-all z-10"
              onClick={onClose}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </motion.button>

            {/* Image Container */}
            <motion.div
              className="relative max-w-7xl w-full h-full flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Main Image */}
              <div className="relative w-full h-full max-h-[80vh] rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src={image}
                  alt={title}
                  fill
                  className="object-contain"
                  sizes="100vw"
                  priority
                />

                {/* Image info overlay */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal via-charcoal/90 to-transparent p-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <div className="inline-block px-3 py-1 rounded-full bg-gold/20 border border-gold/30 mb-3">
                        <span className="text-xs font-medium text-gold uppercase tracking-wider">
                          {category}
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-playfair font-bold text-white">
                        {title}
                      </h3>
                      {year && (
                        <p className="text-white/60 mt-1">{year}</p>
                      )}
                    </div>

                    {/* Counter */}
                    <div className="text-white/60 text-sm">
                      {currentIndex + 1} / {totalImages}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Navigation Buttons */}
              {totalImages > 1 && (
                <>
                  {/* Previous */}
                  <motion.button
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:border-gold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={(e) => {
                      e.stopPropagation();
                      onPrev();
                    }}
                    whileHover={{ scale: 1.1, x: -4 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </motion.button>

                  {/* Next */}
                  <motion.button
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:border-gold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNext();
                    }}
                    whileHover={{ scale: 1.1, x: 4 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </motion.button>
                </>
              )}
            </motion.div>

            {/* Instructions hint */}
            <motion.div
              className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 text-white/40 text-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <span className="hidden sm:inline">Press ESC to close</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline">Use arrow keys to navigate</span>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
