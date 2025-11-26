# Implementation Plan: Luxury Construction Website

**Project**: Modern Construction & Remodeling Business Website
**Tech Stack**: Next.js 14+, TypeScript, Tailwind CSS, Framer Motion
**Deployment**: Vercel
**Design**: Industrial Luxury Aesthetic

---

## Phase 1: Foundation & Setup

### Task 1: Initialize Next.js 14+ Project
- [ ] Create new Next.js project with TypeScript
- [ ] Configure App Router
- [ ] Set up basic project structure
- [ ] Initialize Git repository

**Command**:
```bash
npx create-next-app@latest construction-website --typescript --tailwind --app
```

### Task 2: Install Dependencies
- [ ] Install Framer Motion for animations
- [ ] Install Lucide-React for icons
- [ ] Verify all dependencies in package.json

**Commands**:
```bash
npm install framer-motion lucide-react
```

### Task 3: Configure Tailwind CSS
- [ ] Create custom color palette
  - Deep Charcoal/Slate Gray backgrounds
  - White text
  - Metallic Gold or Construction Orange accents
- [ ] Add custom animations
- [ ] Configure responsive breakpoints
- [ ] Set up glassmorphism utilities

**File**: `tailwind.config.ts`

### Task 4: Set Up Custom Fonts
- [ ] Install/configure Playfair Display (serif for headings)
- [ ] Install/configure Geist Sans or Inter (body text)
- [ ] Add font configurations to layout
- [ ] Test font loading

**Files**: `app/layout.tsx`, font imports

### Task 5: Create Project Architecture
- [ ] Create `/components` directory structure
  - `/components/ui` - Reusable UI elements
  - `/components/sections` - Page sections
  - `/components/layout` - Layout components
- [ ] Set up TypeScript interfaces/types
- [ ] Create constants file for site content

**Structure**:
```
/app
  /page.tsx
/components
  /layout
    - Navbar.tsx
    - Footer.tsx
  /sections
    - Hero.tsx
    - About.tsx
    - Services.tsx
    - Portfolio.tsx
    - Contact.tsx
  /ui
    - ServiceCard.tsx
    - Button.tsx
    - etc.
/lib
  - constants.ts
  - utils.ts
```

---

## Phase 2: Component Development

### Task 6: Build Navbar Component
- [ ] Create sticky/fixed navigation
- [ ] Implement scroll detection
- [ ] Add glassmorphism blur effect on scroll
- [ ] Create transparent → frosted glass transition
- [ ] Add navigation links (Home, About, Services, Portfolio, Contact)
- [ ] Style "Get a Quote" CTA button
- [ ] Make responsive with mobile menu

**Features**:
- Transparent at top
- Blurred dark background when scrolling
- Smooth transitions

**File**: `components/layout/Navbar.tsx`

### Task 7: Build Hero Section
- [ ] Create full-screen (100vh) container
- [ ] Add video background element
- [ ] Create dark gradient overlay
- [ ] Center content vertically and horizontally
- [ ] Add H1 with business name (serif font)
- [ ] Add subtext tagline
- [ ] Add "View Our Work" CTA button
- [ ] Implement stagger-fade animation on load

**Animations**:
- Text elements fade in sequentially
- Smooth entrance transitions

**File**: `components/sections/Hero.tsx`

### Task 8: Build About Section
- [ ] Create split layout (50/50 grid)
- [ ] Add text content side
- [ ] Add high-quality image side
- [ ] Highlight Residential & Commercial expertise
- [ ] Add scroll-triggered fade-in animation
- [ ] Make responsive (stack on mobile)

**File**: `components/sections/About.tsx`

### Task 9: Build Services Section
- [ ] Create grid layout for 4 service cards
- [ ] Build ServiceCard component
- [ ] Add services: Remodeling, New Construction, Commercial, Roofing
- [ ] Implement hover zoom effect on background images
- [ ] Add text highlight on hover
- [ ] Add smooth transitions
- [ ] Make grid responsive (1 col mobile, 2 col tablet, 4 col desktop)

**Hover Effects**:
- Background image scales up (zoom)
- Text highlights/glows

**Files**:
- `components/sections/Services.tsx`
- `components/ui/ServiceCard.tsx`

### Task 10: Build Portfolio/Gallery Section
- [ ] Create masonry grid layout
- [ ] Add project images (use Unsplash placeholders)
- [ ] Implement lightbox/modal for image viewing
- [ ] Add image captions/titles
- [ ] Make grid responsive
- [ ] Add scroll animations for grid items

**Features**:
- Masonry layout (varying heights)
- Click to open lightbox
- Modal with image details

**File**: `components/sections/Portfolio.tsx`

### Task 11: Build Contact Section
- [ ] Create contact form
  - Name field
  - Email field
  - Project Type dropdown/select
  - Message textarea
  - Submit button
- [ ] Add form validation
- [ ] Display company address with icon
- [ ] Display phone number with icon
- [ ] Make form responsive
- [ ] Add scroll animations

**File**: `components/sections/Contact.tsx`

### Task 12: Build Footer Component
- [ ] Add social media links with icons
- [ ] Add copyright text
- [ ] Add secondary navigation if needed
- [ ] Style with dark background
- [ ] Make responsive

**File**: `components/layout/Footer.tsx`

---

## Phase 3: Animations & Interactions

### Task 13: Implement Global Scroll Animations
- [ ] Add Framer Motion `whileInView` to all sections
- [ ] Configure animation variants
  - Initial: `{ opacity: 0, y: 50 }`
  - Animate: `{ opacity: 1, y: 0 }`
- [ ] Set transition timing (smooth easing)
- [ ] Test animations on scroll
- [ ] Adjust viewport thresholds

**Apply to**: About, Services, Portfolio, Contact sections

### Task 14: Responsive Design Implementation
- [ ] Test mobile layout (320px - 640px)
- [ ] Test tablet layout (641px - 1024px)
- [ ] Test desktop layout (1025px+)
- [ ] Adjust typography scales
- [ ] Fix spacing/padding for each breakpoint
- [ ] Test navigation menu on mobile
- [ ] Ensure touch targets are adequate (min 44px)

**Breakpoints**:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Task 15: Image Optimization
- [ ] Replace all `<img>` with `next/image`
- [ ] Set appropriate image sizes
- [ ] Add loading priorities (hero = priority)
- [ ] Configure image domains in next.config.js
- [ ] Test image loading performance
- [ ] Add proper alt text for accessibility

**File**: `next.config.js`

---

## Phase 4: Testing & Deployment

### Task 16: Testing & Quality Assurance
- [ ] Test all animations across browsers
- [ ] Test responsive design on real devices
- [ ] Verify scroll behavior
- [ ] Test hover effects
- [ ] Check form functionality
- [ ] Test lightbox/modal
- [ ] Verify navigation links
- [ ] Check accessibility (keyboard navigation, screen readers)
- [ ] Validate HTML/CSS
- [ ] Check performance (Lighthouse score)

**Browsers to test**: Chrome, Firefox, Safari, Edge

### Task 17: Vercel Deployment
- [ ] Review build output
- [ ] Ensure no server-side only code in client components
- [ ] Add "use client" directives where needed
- [ ] Test production build locally
- [ ] Configure environment variables if needed
- [ ] Deploy to Vercel
- [ ] Test deployed site
- [ ] Check performance on production

**Commands**:
```bash
npm run build
npm run start
vercel --prod
```

---

## Design System Reference

### Color Palette
```
- Background: Deep Charcoal (#1a1a1a, #2d2d2d)
- Text: White (#ffffff)
- Accent: Metallic Gold (#d4af37) or Construction Orange (#ff6b35)
- Secondary: Slate Gray (#64748b)
```

### Typography
```
- Headings: Playfair Display (serif) - Luxury feel
- Body: Geist Sans or Inter (sans-serif) - Readability
```

### Key Visual Effects
```
- Glassmorphism: backdrop-blur + semi-transparent backgrounds
- Negative Space: Generous padding and margins
- High Contrast: Dark backgrounds, white text
- Smooth Animations: Ease-in-out transitions
```

---

## Placeholder Resources

### Video
- Hero background: Search Pexels/Unsplash for construction/architecture time-lapse

### Images
- About: Construction team or building exterior
- Services: Specific project types (remodeling, commercial, etc.)
- Portfolio: 8-12 completed project images
- Use Unsplash API: `https://source.unsplash.com/1600x900/?construction`

---

## Success Criteria

- [ ] Site loads in < 3 seconds
- [ ] All animations are smooth (60fps)
- [ ] Mobile-responsive across all devices
- [ ] Lighthouse score > 90
- [ ] No console errors
- [ ] All images optimized
- [ ] Accessible (WCAG 2.1 AA)
- [ ] Successfully deployed to Vercel

---

**Last Updated**: 2025-11-25
**Status**: Ready to Begin Implementation
