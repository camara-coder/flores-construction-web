import { Variants } from 'framer-motion';

/**
 * Animation variants library for consistent, state-of-the-art animations
 * All animations optimized for 60fps performance
 */

// Fade in animation (used globally)
export const fadeInVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

// Slide up animation (sections entering viewport)
export const slideUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1], // Custom easing for smoothness
    },
  },
};

// Slide down animation (navbar, dropdowns)
export const slideDownVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    },
  },
};

// Stagger container (for hero text elements)
export const staggerContainerVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

// Stagger item (children of stagger container)
export const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Scale animation (buttons, cards)
export const scaleVariants: Variants = {
  initial: {
    scale: 1,
  },
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
  tap: {
    scale: 0.98,
  },
};

// Image zoom (service cards background images)
export const imageZoomVariants: Variants = {
  initial: {
    scale: 1,
  },
  hover: {
    scale: 1.1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Grid container (portfolio items)
export const gridContainerVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Grid item
export const gridItemVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    },
  },
};

// Navbar blur transition
export const navbarVariants: Variants = {
  transparent: {
    backgroundColor: 'rgba(26, 26, 26, 0)',
    backdropFilter: 'blur(0px)',
  },
  solid: {
    backgroundColor: 'rgba(26, 26, 26, 0.8)',
    backdropFilter: 'blur(12px)',
    transition: {
      duration: 0.3,
      ease: 'easeInOut',
    },
  },
};

/**
 * Viewport detection settings for scroll animations
 * Optimized to trigger animations at the right moment
 */
export const viewportOptions = {
  once: true, // Animate only once (better performance)
  amount: 0.2, // Trigger when 20% of element is visible
  margin: '0px 0px -100px 0px', // Trigger slightly before element enters viewport
};

/**
 * Spring configuration for smooth, natural animations
 */
export const springConfig = {
  type: 'spring',
  stiffness: 100,
  damping: 15,
  mass: 1,
};
