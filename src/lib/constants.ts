// Site Configuration
export const SITE_CONFIG = {
  name: 'Flores Siding LLC',
  tagline: 'Building the Future, Restoring the Past',
  description: 'Premium residential and commercial siding and construction services',
  phone: '(555) 123-4567',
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
    image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=800&h=600&fit=crop',
  },
  {
    id: 'new-construction',
    title: 'New Construction',
    description: 'Build your vision from the ground up with expert craftsmanship',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop',
  },
  {
    id: 'commercial',
    title: 'Commercial Projects',
    description: 'Professional commercial construction for your business needs',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
  },
  {
    id: 'roofing',
    title: 'Roofing',
    description: 'Expert roofing solutions for residential and commercial properties',
    image: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=800&h=600&fit=crop',
  },
] as const;
