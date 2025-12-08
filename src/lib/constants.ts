// Site Configuration
export const SITE_CONFIG = {
  name: 'Flores Siding LLC',
  tagline: 'Building the Future, Restoring the Past',
  description: 'Premium residential and commercial siding and construction services',
  phone: '(901) 314-8500',
  email: 'info@floressiding.com',
  address: '123 Builder Lane, Construction City, CC 12345',
} as const;

// Navigation Links
export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#contact', label: 'Contact' },
] as const;

// Social Media Links
export const SOCIAL_LINKS = [
  { platform: 'Facebook', url: 'https://facebook.com', icon: 'facebook' },
  { platform: 'Instagram', url: 'https://instagram.com', icon: 'instagram' },
  { platform: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin' },
] as const;

// Services Data
export const SERVICES = [
  {
    id: 'remodeling',
    title: 'Remodeling',
    description: 'Transform your existing space into your dream environment',
    image: '/photos/selected/18.JPEG',
  },
  {
    id: 'new-construction',
    title: 'New Construction',
    description: 'Build your vision from the ground up with expert craftsmanship',
    image: '/photos/selected/17.jpg',
  },
  {
    id: 'commercial',
    title: 'Commercial Projects',
    description: 'Professional commercial construction for your business needs',
    image: '/photos/selected/5.JPEG',
  },
  {
    id: 'roofing',
    title: 'Roofing',
    description: 'Expert roofing solutions for residential and commercial properties',
    image: '/photos/selected/19.png',
  },
] as const;
