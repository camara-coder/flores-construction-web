'use client';

import { motion } from 'framer-motion';
import { Hammer, Building, Briefcase, Home, Wrench, Sparkles } from 'lucide-react';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { slideUpVariants, viewportOptions } from '@/lib/animations';
import { SERVICES } from '@/lib/constants';

/**
 * Out-of-this-world Services section
 * Features:
 * - Interactive service cards with zoom effects
 * - Responsive 2x2 grid layout
 * - Scroll-triggered animations
 * - Premium hover interactions
 * - Background decorative elements
 */
export function Services() {
  // Enhanced services data with icons and features
  const servicesData = [
    {
      ...SERVICES[0],
      icon: Home,
      features: [
        'Kitchen & Bathroom Remodels',
        'Whole Home Renovations',
        'Custom Interior Design',
        'Energy-Efficient Upgrades',
      ],
    },
    {
      ...SERVICES[1],
      icon: Hammer,
      features: [
        'Custom Home Construction',
        'Architectural Design',
        'Site Preparation & Planning',
        'Premium Material Selection',
      ],
    },
    {
      ...SERVICES[2],
      icon: Briefcase,
      features: [
        'Office Buildings & Retail',
        'Industrial Facilities',
        'Restaurant & Hospitality',
        'Tenant Improvements',
      ],
    },
    {
      ...SERVICES[3],
      icon: Building,
      features: [
        'Residential & Commercial',
        'Roof Repairs & Replacement',
        'Weatherproofing Systems',
        'Emergency Repairs 24/7',
      ],
    },
  ];

  const additionalServices = [
    { icon: Wrench, title: 'Project Management', description: 'End-to-end project oversight' },
    { icon: Sparkles, title: 'Design Services', description: 'Professional design consultation' },
  ];

  return (
    <section id="services" className="relative py-24 sm:py-32 bg-charcoal overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(212, 175, 55, 0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(212, 175, 55, 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />

        {/* Glowing orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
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
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-sm font-medium text-gold tracking-wide">
              OUR SERVICES
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-playfair font-bold text-white mb-6">
            Comprehensive{' '}
            <span className="text-gold">Construction Solutions</span>
          </h2>

          <p className="text-lg text-white/70 leading-relaxed">
            From concept to completion, we deliver exceptional craftsmanship
            across all aspects of construction and remodeling.
          </p>
        </motion.div>

        {/* Main Services Grid - 2x2 */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {servicesData.map((service, index) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              image={service.image}
              icon={service.icon}
              features={service.features}
              delay={index * 0.1}
            />
          ))}
        </div>

        {/* Additional Services Strip */}
        <motion.div
          className="grid sm:grid-cols-2 gap-6"
          variants={slideUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          {additionalServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                className="group relative bg-charcoal-light/50 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:border-gold/50 transition-all duration-300 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOptions}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                {/* Animated gradient background on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-orange/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative flex items-center gap-6">
                  {/* Icon */}
                  <motion.div
                    className="flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br from-gold/20 to-orange/20 flex items-center justify-center"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="w-8 h-8 text-gold" />
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold text-white mb-2 group-hover:text-gold transition-colors">
                      {service.title}
                    </h4>
                    <p className="text-white/60 group-hover:text-white/80 transition-colors">
                      {service.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <motion.div
                    className="flex-shrink-0 text-gold opacity-0 group-hover:opacity-100 transition-opacity"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.div>
                </div>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-gold via-orange to-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-20 text-center"
          variants={slideUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <p className="text-white/60 mb-4">
            Don't see what you're looking for?
          </p>
          <motion.button
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-gold to-orange text-charcoal font-semibold rounded-lg hover:shadow-lg hover:shadow-gold/20 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const contactSection = document.querySelector('#contact');
              contactSection?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
              });
            }}
          >
            <span>Discuss Custom Solutions</span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
