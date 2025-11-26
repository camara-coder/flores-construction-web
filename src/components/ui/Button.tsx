'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { scaleVariants } from '@/lib/animations';
import { Loader2 } from 'lucide-react';

type Variant = 'primary' | 'secondary' | 'outline';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps {
  variant?: Variant;
  size?: Size;
  isLoading?: boolean;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children?: React.ReactNode;
  ariaLabel?: string;
}

/**
 * State-of-the-art Button component with Framer Motion animations
 * Fully typed, accessible, and optimized for performance
 */
export function Button({
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  type = 'button',
  onClick,
  children,
  ariaLabel,
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

  const variants = {
    primary: 'bg-gold text-charcoal hover:bg-gold/90 focus-visible:ring-gold',
    secondary:
      'bg-charcoal-light text-white hover:bg-charcoal-light/80 focus-visible:ring-charcoal-light',
    outline:
      'border-2 border-gold text-gold hover:bg-gold hover:text-charcoal focus-visible:ring-gold',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm rounded-md',
    md: 'px-6 py-3 text-base rounded-lg',
    lg: 'px-8 py-4 text-lg rounded-lg',
  };

  return (
    <motion.button
      type={type}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      variants={scaleVariants}
      initial="initial"
      whileHover={!disabled && !isLoading ? 'hover' : 'initial'}
      whileTap={!disabled && !isLoading ? 'tap' : 'initial'}
      disabled={disabled || isLoading}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </motion.button>
  );
}
