# Flores Siding LLC Website

A modern, award-winning siding and construction business website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Inter (body) + Playfair Display (headings)
- **Deployment**: Vercel

## Design System

### Color Palette
- **Background**: Deep Charcoal (`#1a1a1a`)
- **Text**: White (`#ffffff`)
- **Accent**: Metallic Gold (`#d4af37`)
- **Secondary**: Construction Orange (`#ff6b35`)

### Typography
- **Headings**: Playfair Display (serif) - Luxury aesthetic
- **Body**: Inter (sans-serif) - Clean readability

### Key Features
- Full-screen video hero section
- Glassmorphism navigation with scroll effects
- Smooth scroll animations on all sections
- Interactive service cards with hover zoom
- Masonry portfolio gallery with lightbox
- Mobile-responsive design
- Optimized images with next/image

## Getting Started

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view in browser.

### Build for Production
```bash
npm run build
npm run start
```

### Type Check
```bash
npm run type-check
```

### Lint
```bash
npm run lint
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── layout/             # Layout components (Navbar, Footer)
│   ├── sections/           # Page sections (Hero, About, Services, etc.)
│   └── ui/                 # Reusable UI components
└── lib/
    ├── constants.ts        # Site configuration & data
    └── utils.ts            # Utility functions
```

## License

Private - All rights reserved
