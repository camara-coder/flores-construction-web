'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Eye, Award, Filter } from 'lucide-react';
import { Lightbox } from '@/components/ui/Lightbox';
import { slideUpVariants, viewportOptions, gridItemVariants } from '@/lib/animations';

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  year: number;
  height: 'tall' | 'standard' | 'short';
}

/**
 * Spectacular Portfolio/Gallery Section
 * Features:
 * - Masonry grid layout with varying heights
 * - Immersive lightbox modal
 * - Category filtering
 * - Hover effects with overlay
 * - Scroll-triggered animations
 * - Keyboard navigation support
 * - Next.js Image optimization
 */
export function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const categories = ['All', 'Residential', 'Commercial', 'Remodeling'];

  const portfolioItems: PortfolioItem[] = [
    {
      id: '1',
      title: 'Modern Luxury Villa',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=1200&fit=crop&q=80',
      year: 2024,
      height: 'tall',
    },
    {
      id: '2',
      title: 'Downtown Office Complex',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop&q=80',
      year: 2023,
      height: 'standard',
    },
    {
      id: '3',
      title: 'Contemporary Kitchen Remodel',
      category: 'Remodeling',
      image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&h=800&fit=crop&q=80',
      year: 2024,
      height: 'short',
    },
    {
      id: '4',
      title: 'Suburban Family Home',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=800&fit=crop&q=80',
      year: 2023,
      height: 'standard',
    },
    {
      id: '5',
      title: 'Retail Shopping Center',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=1200&fit=crop&q=80',
      year: 2024,
      height: 'tall',
    },
    {
      id: '6',
      title: 'Master Bathroom Renovation',
      category: 'Remodeling',
      image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&h=600&fit=crop&q=80',
      year: 2023,
      height: 'short',
    },
    {
      id: '7',
      title: 'Custom Estate Home',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=1000&fit=crop&q=80',
      year: 2024,
      height: 'tall',
    },
    {
      id: '8',
      title: 'Corporate Headquarters',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=800&fit=crop&q=80',
      year: 2023,
      height: 'standard',
    },
  ];

  const filteredItems =
    selectedCategory === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  const handleImageClick = (index: number) => {
    setSelectedImageIndex(index);
    setLightboxOpen(true);
  };

  const handleNext = () => {
    setSelectedImageIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const handlePrev = () => {
    setSelectedImageIndex((prev) =>
      prev === 0 ? filteredItems.length - 1 : prev - 1
    );
  };

  const heightClasses = {
    tall: 'row-span-2',
    standard: 'row-span-1',
    short: 'row-span-1',
  };

  return (
    <section id="portfolio" className="relative py-24 sm:py-32 bg-charcoal-light overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-48 -right-48 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-orange/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12"
          variants={slideUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 mb-6">
            <Award className="w-4 h-4 text-gold" />
            <span className="text-sm font-medium text-gold tracking-wide">
              OUR PORTFOLIO
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-playfair font-bold text-white mb-6">
            Featured{' '}
            <span className="text-gold">Projects</span>
          </h2>

          <p className="text-lg text-white/70 leading-relaxed">
            Explore our portfolio of exceptional construction projects that
            showcase our commitment to excellence and attention to detail.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
          variants={slideUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <Filter className="w-4 h-4" />
            <span>Filter:</span>
          </div>
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-gold text-charcoal'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer ${
                heightClasses[item.height]
              }`}
              variants={gridItemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => handleImageClick(index)}
              whileHover={{ y: -4 }}
            >
              {/* Image */}
              <div className="relative w-full h-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              {/* Overlay - Hidden by default, appears on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {/* Category badge */}
                  <div className="inline-block px-3 py-1 rounded-full bg-gold/20 border border-gold/30 backdrop-blur-sm mb-3">
                    <span className="text-xs font-medium text-gold uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-playfair font-bold text-white mb-2">
                    {item.title}
                  </h3>

                  {/* Year */}
                  <p className="text-white/60 text-sm mb-4">{item.year}</p>

                  {/* View button */}
                  <div className="flex items-center gap-2 text-gold font-medium">
                    <Eye className="w-5 h-5" />
                    <span>View Project</span>
                  </div>
                </div>

                {/* Zoom icon indicator */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
                  <Eye className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Border glow on hover */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold/30 rounded-2xl transition-all duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-white/60 text-lg">
              No projects found in this category.
            </p>
          </motion.div>
        )}

        {/* View All CTA */}
        <motion.div
          className="mt-16 text-center"
          variants={slideUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <p className="text-white/60 mb-4">
            Want to see more of our work?
          </p>
          <motion.button
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 border-2 border-gold text-gold font-semibold rounded-lg hover:bg-gold hover:text-charcoal transition-all duration-300"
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
            <span>Request Full Portfolio</span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.button>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <Lightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          image={filteredItems[selectedImageIndex].image}
          title={filteredItems[selectedImageIndex].title}
          category={filteredItems[selectedImageIndex].category}
          year={filteredItems[selectedImageIndex].year}
          currentIndex={selectedImageIndex}
          totalImages={filteredItems.length}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      )}
    </section>
  );
}
