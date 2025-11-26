'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Award, Users, Building2, TrendingUp, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { slideUpVariants, viewportOptions } from '@/lib/animations';

/**
 * Award-winning About section with split layout
 * Features:
 * - Responsive split layout (50/50 desktop, stacked mobile)
 * - High-quality imagery with Next.js Image optimization
 * - Scroll-triggered animations with whileInView
 * - Focus on Residential & Commercial expertise
 * - Premium typography and spacing
 * - Interactive feature cards with icons
 */
export function About() {
  const features = [
    {
      icon: Building2,
      title: 'Residential Excellence',
      description: 'Custom homes, renovations, and remodels crafted with precision',
    },
    {
      icon: Award,
      title: 'Commercial Expertise',
      description: 'Office buildings, retail spaces, and industrial projects',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Certified professionals with decades of combined experience',
    },
    {
      icon: TrendingUp,
      title: 'Quality Assurance',
      description: 'Every project exceeds industry standards and expectations',
    },
  ];

  const highlights = [
    'Licensed & Fully Insured',
    'Award-Winning Designs',
    'Sustainable Building Practices',
    'On-Time Project Delivery',
    'Transparent Communication',
    'Lifetime Craftsmanship Warranty',
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-charcoal-light overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-orange/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          variants={slideUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 mb-6">
            <Award className="w-4 h-4 text-gold" />
            <span className="text-sm font-medium text-gold tracking-wide">
              ABOUT US
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-playfair font-bold text-white mb-6">
            Building Dreams Into{' '}
            <span className="text-gold">Reality</span>
          </h2>

          <p className="text-lg text-white/70 leading-relaxed">
            For over three decades, we've been transforming visions into
            exceptional spaces that stand the test of time.
          </p>
        </motion.div>

        {/* Main Split Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Left: Image Gallery */}
          <motion.div
            className="relative"
            variants={slideUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=1000&fit=crop&q=80"
                alt="Modern luxury construction project"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Image overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />

              {/* Floating stats card */}
              <div className="absolute bottom-8 left-8 right-8 bg-charcoal/90 backdrop-blur-md border border-white/10 rounded-xl p-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-3xl font-bold text-gold font-playfair">
                      30+
                    </div>
                    <div className="text-sm text-white/60 mt-1">
                      Years in Business
                    </div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-gold font-playfair">
                      500+
                    </div>
                    <div className="text-sm text-white/60 mt-1">
                      Projects Completed
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary accent image */}
            <motion.div
              className="absolute -top-8 -right-8 w-48 h-48 rounded-xl overflow-hidden shadow-xl border-4 border-charcoal-light hidden lg:block"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={viewportOptions}
              transition={{ delay: 0.3 }}
            >
              <Image
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&h=400&fit=crop&q=80"
                alt="Construction team at work"
                fill
                className="object-cover"
                sizes="192px"
              />
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            className="space-y-8"
            variants={slideUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <div className="space-y-6">
              <h3 className="text-3xl font-playfair font-bold text-white">
                Residential & Commercial Construction Excellence
              </h3>

              <p className="text-lg text-white/80 leading-relaxed">
                From stunning custom homes to sophisticated commercial spaces,
                we bring unparalleled expertise and dedication to every project.
                Our commitment to quality, innovation, and client satisfaction
                has made us a trusted name in the construction industry.
              </p>

              <p className="text-white/70 leading-relaxed">
                We believe that exceptional construction goes beyond bricks and
                mortar—it's about understanding your vision, respecting your
                timeline, and delivering results that exceed expectations. Our
                integrated approach combines traditional craftsmanship with
                cutting-edge technology to create spaces that inspire.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewportOptions}
                  transition={{ delay: index * 0.1 }}
                >
                  <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white/80">{highlight}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => {
                  const contactSection = document.querySelector('#contact');
                  contactSection?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                }}
              >
                Start Your Project
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Feature Cards Grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={slideUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                className="group relative bg-charcoal/50 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-gold/50 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOptions}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                {/* Icon with gradient background */}
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gold/20 to-orange/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-gold" />
                </div>

                <h4 className="text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h4>

                <p className="text-sm text-white/60 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover accent line */}
                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-gold to-orange scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA Strip */}
        <motion.div
          className="mt-20 bg-gradient-to-r from-gold/10 via-orange/10 to-gold/10 border border-gold/20 rounded-2xl p-8 sm:p-12 text-center"
          variants={slideUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <h3 className="text-2xl sm:text-3xl font-playfair font-bold text-white mb-4">
            Ready to Transform Your Space?
          </h3>
          <p className="text-white/70 mb-8 max-w-2xl mx-auto">
            Let's discuss your vision and create something extraordinary
            together. Our team is ready to bring your dream project to life.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="primary"
              size="lg"
              onClick={() => {
                const contactSection = document.querySelector('#contact');
                contactSection?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                });
              }}
            >
              Schedule Consultation
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                const portfolioSection = document.querySelector('#portfolio');
                portfolioSection?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                });
              }}
            >
              View Our Portfolio
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
