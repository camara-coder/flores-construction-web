\# AI Code Generator Prompt: Modern Construction Website



\*\*Subject:\*\* Luxury Construction \& Remodeling Business Website

\*\*Target Platform:\*\* Web (Desktop/Mobile)

\*\*Deployment:\*\* Vercel



---



\## The Prompt



\*\*Role:\*\* You are an expert Senior Frontend Engineer and UI/UX Designer specializing in Awwwards-winning corporate portfolios.



\*\*Goal:\*\* Create a high-performance, "State of the Art" marketing website for a premium Construction and Remodeling company (Residential \& Commercial). The design must balance high-end aesthetic appeal with corporate professionalism.



\*\*Tech Stack:\*\*

\- \*\*Framework:\*\* Next.js 14+ (App Router, TypeScript).

\- \*\*Styling:\*\* Tailwind CSS.

\- \*\*Animations:\*\* Framer Motion (Crucial for the requested scroll effects).

\- \*\*Icons:\*\* Lucide-React.

\- \*\*Fonts:\*\* `Geist Sans` (or Inter) for body, `Playfair Display` (or similar serif) for headings to imply luxury.

\- \*\*Deployment Target:\*\* Vercel (Ensure code is completely client-side compatible where necessary or uses Server Components correctly).



\*\*Design System \& Vibe:\*\*

\- \*\*Palette:\*\* Deep Charcoal/Slate Gray backgrounds, White text, and Metallic Gold or Construction Orange accents. High contrast.

\- \*\*Aesthetic:\*\* "Industrial Luxury." Clean lines, heavy use of negative space, glassmorphism effects on overlays.

\- \*\*Media:\*\* The site relies heavily on high-resolution imagery. Use placeholder images via Unsplash.



\*\*Specific Page Requirements:\*\*



1\. \*\*Navigation (Navbar):\*\*

&nbsp;  - Fixed (Sticky) top navigation.

&nbsp;  - Transparent background at the top, transforming into a blurred "frosted glass" dark background upon scrolling.

&nbsp;  - Links: Home, About, Services, Portfolio, Contact.

&nbsp;  - Prominent "Get a Quote" CTA button.



2\. \*\*Hero Section (The "Wow" Factor):\*\*

&nbsp;  - \*\*Background:\*\* Full-screen (`100vh`) video background. (Use a placeholder URL for a construction/architecture video).

&nbsp;  - \*\*Overlay:\*\* A dark gradient overlay so text remains readable.

&nbsp;  - \*\*Content:\*\* Vertically and horizontally centered text.

&nbsp;    - H1: Business Name (Large, Serif font, Motion-animated entry).

&nbsp;    - Subtext: "Building the Future, Restoring the Past" (or similar).

&nbsp;    - CTA: "View Our Work".

&nbsp;  - \*\*Animation:\*\* The text should stagger-fade in on load.



3\. \*\*Scroll Animations (Global):\*\*

&nbsp;  - As the user scrolls down, every section (About, Services, Contact) must use Framer Motion `whileInView` or `useScroll`.

&nbsp;  - Elements should slide up and fade in (`opacity: 0` to `1`, `y: 50` to `0`) smoothly as they enter the viewport.



4\. \*\*About Section:\*\*

&nbsp;  - Split layout: Text on one side, high-quality image on the other.

&nbsp;  - Focus on "Residential \& Commercial" expertise.



5\. \*\*Services Section:\*\*

&nbsp;  - A grid of interactive cards (Remodeling, New Construction, Commercial, Roofing).

&nbsp;  - \*\*Hover Effect:\*\* When hovering over a service card, the background image of the card zooms in slightly, and the text highlights.



6\. \*\*Gallery/Portfolio (Media Focus):\*\*

&nbsp;  - A masonry grid layout showing recent projects.

&nbsp;  - Clicking an image should open a simple lightbox or modal.



7\. \*\*Contact Section:\*\*

&nbsp;  - Professional form (Name, Email, Project Type, Message).

&nbsp;  - Display address and phone number with prominent iconography.

&nbsp;  - Footer with social links and copyright.



\*\*Technical Constraints:\*\*

\- Ensure the code is responsive (Mobile-first).

\- Use `next/image` for image optimization.

\- Keep components modular (e.g., `Hero.tsx`, `ServiceCard.tsx`).

\- Do not use backend databases; keep it a static marketing site.



\*\*Output Instructions:\*\*

Please generate the full project structure, the `tailwind.config.ts`, and the main page code with all necessary components.

