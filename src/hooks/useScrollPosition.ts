'use client';

import { useState, useEffect } from 'react';
import { debounce } from '@/lib/utils';

/**
 * Custom hook to track scroll position
 * Optimized with debouncing for performance
 * Essential for navbar glassmorphism effect
 */
export function useScrollPosition() {
  const [scrollY, setScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') return;

    const handleScroll = debounce(() => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      setIsScrolled(currentScrollY > 50); // Threshold for navbar transition
    }, 10); // 10ms debounce for smooth performance

    // Set initial scroll position
    handleScroll();

    // Add scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Cleanup
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { scrollY, isScrolled };
}
