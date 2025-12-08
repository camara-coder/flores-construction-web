'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Play } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SITE_CONFIG } from '@/lib/constants';
import {
  staggerContainerVariants,
  staggerItemVariants,
  fadeInVariants,
} from '@/lib/animations';
import { useEffect, useRef } from 'react';

/**
 * Award-winning Hero section - The WOW factor
 * Features:
 * - Full-screen video background with fallback
 * - Cinematic dark gradient overlay
 * - Staggered text animations on load
 * - Parallax scroll effect
 * - Animated scroll indicator
 * - Premium typography with Playfair Display
 * - CTA with hover animations
 */
export function Hero() {
  const { scrollY } = useScroll();
  const videoRef = useRef<HTMLVideoElement>(null);

  // Parallax effect: content moves slower than scroll
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  // Ensure video plays
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.error('Video autoplay failed:', error);
      });
    }
  }, []);

  const handleScrollToWork = () => {
    const portfolioSection = document.querySelector('#portfolio');
    if (portfolioSection) {
      portfolioSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleScrollDown = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden bg-charcoal"
    >
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        {/* Video element with fallback image */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover z-10"
          poster="/photos/hero/1.jpg"
        >
          <source
            src="/photos/hero/hero-video.mp4"
            type="video/mp4"
          />
          {/* Fallback for browsers that don't support video */}
        </video>

        {/* Fallback background image (shown if video doesn't load) */}
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat z-0"
          style={{
            backgroundImage: 'url(/photos/hero/1.jpg)',
          }}
        />

        {/* Cinematic gradient overlay - dark to darker for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/75 via-charcoal/85 to-charcoal/95 z-20" />

        {/* Additional vignette effect for depth */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-charcoal/20 to-charcoal/70 z-20" />
      </div>

      {/* Hero Content - Centered with parallax */}
      <motion.div
        className="relative z-30 h-full flex items-center justify-center"
        style={{ y, opacity }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Animated content container with stagger effect */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Pre-title badge */}
            {/* <motion.div variants={staggerItemVariants} className="inline-block">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 backdrop-blur-sm">
                <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                <span className="text-sm font-medium text-gold tracking-wide">
                  AWARD-WINNING CRAFTSMANSHIP
                </span>
              </div>
            </motion.div> */}

            {/* Main Headline - The Showstopper */}
            <motion.h1
              variants={staggerItemVariants}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-playfair font-bold text-white leading-tight"
            >
              <span className="block">{SITE_CONFIG.name}</span>
              <span className="block mt-2 bg-gradient-to-r from-gold via-orange to-gold bg-300% bg-clip-text text-transparent animate-gradient">
                Excellence
              </span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              variants={staggerItemVariants}
              className="text-xl sm:text-2xl md:text-3xl text-white/90 font-light max-w-3xl mx-auto leading-relaxed"
            >
              {SITE_CONFIG.tagline}
            </motion.p>

            {/* Divider line */}
            <motion.div
              variants={staggerItemVariants}
              className="flex items-center justify-center gap-4"
            >
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/50" />
              <div className="w-1.5 h-1.5 rounded-full bg-gold" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/50" />
            </motion.div>

            {/* Subtitle */}
            <motion.p
              variants={staggerItemVariants}
              className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto"
            >
              Transforming visions into reality with{' '}
              <span className="text-gold font-medium">30+ years</span> of
              expertise in residential and commercial construction
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={staggerItemVariants}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <Button
                variant="primary"
                size="lg"
                onClick={handleScrollToWork}
                className="group min-w-[200px]"
              >
                <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                View Our Work
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  const contactSection = document.querySelector('#contact');
                  contactSection?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                }}
                className="min-w-[200px]"
              >
                Get a Free Quote
              </Button>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              variants={staggerItemVariants}
              className="pt-12 grid grid-cols-3 gap-8 max-w-3xl mx-auto"
            >
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-gold font-playfair">
                  500+
                </div>
                <div className="text-sm text-white/60 mt-1">
                  Projects Completed
                </div>
              </div>
              <div className="text-center border-x border-white/10">
                <div className="text-3xl sm:text-4xl font-bold text-gold font-playfair">
                  30+
                </div>
                <div className="text-sm text-white/60 mt-1">
                  Years Experience
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-gold font-playfair">
                  100%
                </div>
                <div className="text-sm text-white/60 mt-1">
                  Client Satisfaction
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        variants={fadeInVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 1.5 }}
      >
        <motion.button
          onClick={handleScrollDown}
          className="flex flex-col items-center gap-2 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg p-2"
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          aria-label="Scroll down"
        >
          <span className="text-xs text-white/60 uppercase tracking-widest font-medium group-hover:text-gold transition-colors">
            Scroll to Explore
          </span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2 group-hover:border-gold transition-colors">
            <motion.div
              className="w-1 h-2 bg-gold rounded-full"
              animate={{
                y: [0, 12, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>
          <ChevronDown className="w-5 h-5 text-white/60 group-hover:text-gold transition-colors" />
        </motion.button>
      </motion.div>

      {/* Corner accents for premium feel */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-gold/20 z-10" />
      <div className="absolute top-0 right-0 w-32 h-32 border-t-2 border-r-2 border-gold/20 z-10" />
      <div className="absolute bottom-0 left-0 w-32 h-32 border-b-2 border-l-2 border-gold/20 z-10" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-gold/20 z-10" />
    </section>
  );
}
