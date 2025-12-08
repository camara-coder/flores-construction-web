'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, LucideIcon } from 'lucide-react';
import { imageZoomVariants } from '@/lib/animations';
import { useState } from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
  features: string[];
  delay?: number;
}

/**
 * Premium ServiceCard with hover-zoom effect
 * Features:
 * - Background image zoom on hover (1 → 1.1 scale)
 * - Text highlights with gradient overlay changes
 * - Smooth Framer Motion animations
 * - Glass morphism overlay
 * - Interactive icon with rotation
 * - Feature list reveal on hover
 */
export function ServiceCard({
  title,
  description,
  image,
  icon: Icon,
  features,
  delay = 0,
}: ServiceCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      className="group relative h-[500px] rounded-2xl overflow-hidden cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
    >
      {/* Background Image with Zoom Effect */}
      <motion.div
        className="absolute inset-0 z-0"
        variants={imageZoomVariants}
        initial="initial"
        whileHover="hover"
      >
        {imageError ? (
          // Fallback to regular img tag if Next/Image fails (e.g., for very large files)
          <img
            src={image}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
            onError={() => setImageError(true)}
            unoptimized={image.endsWith('.png')}
          />
        )}
      </motion.div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-charcoal/20 group-hover:from-charcoal/95 group-hover:via-charcoal/85 transition-all duration-500" />

      {/* Animated gradient accent on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-gold/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Border glow effect */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold/30 rounded-2xl transition-all duration-500" />

      {/* Content Container */}
      <div className="relative h-full flex flex-col justify-between p-8 z-10">
        {/* Top: Icon */}
        <motion.div
          className="self-start"
          whileHover={{ rotate: 360, scale: 1.1 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <div className="w-16 h-16 rounded-xl bg-gold/10 backdrop-blur-sm border border-gold/30 flex items-center justify-center group-hover:bg-gold/20 group-hover:border-gold/50 transition-all duration-300">
            <Icon className="w-8 h-8 text-gold" />
          </div>
        </motion.div>

        {/* Bottom: Content */}
        <div className="space-y-4">
          {/* Title */}
          <h3 className="text-3xl font-playfair font-bold text-white group-hover:text-gold transition-colors duration-300">
            {title}
          </h3>

          {/* Description */}
          <p className="text-white/80 leading-relaxed group-hover:text-white transition-colors duration-300">
            {description}
          </p>

          {/* Features List - Slides in on hover */}
          <motion.div
            className="space-y-2 overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            whileHover={{ height: 'auto', opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="pt-2 border-t border-gold/20">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  className="flex items-center gap-2 text-sm text-white/70"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Link with arrow */}
          <motion.div
            className="flex items-center gap-2 text-gold font-medium group-hover:gap-4 transition-all duration-300"
            whileHover={{ x: 4 }}
          >
            <span>Learn More</span>
            <ArrowRight className="w-5 h-5" />
          </motion.div>
        </div>
      </div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-24 h-24 border-t-2 border-r-2 border-gold/0 group-hover:border-gold/40 rounded-tr-2xl transition-all duration-500" />
    </motion.div>
  );
}
