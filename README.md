# Lumina Interiors

A premium single-page interior design website built with React 19, TypeScript, Vite, and Tailwind CSS v4.

## ✨ Features

- **Smooth scrolling** powered by Lenis with GSAP integration
- **Scroll-triggered animations** — fade-ins, staggered reveals, gold line scale-ins
- **Interactive before/after slider** for project transformations
- **Responsive carousel** for testimonials (1/2/3 slides per breakpoint)
- **Animated FAQ accordion** with GSAP height tweens
- **Loading screen** with 800ms minimum display and 600ms fade-out
- **Adaptive navigation** — transparent → charcoal on scroll, dark/light theme detection
- **Mobile-first** with hamburger menu and touch support
- **Accessible** — WCAG AA contrast, aria attributes, reduced-motion support

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19 | UI framework |
| TypeScript | ~5.6 | Type safety |
| Vite | ~6 | Build tool |
| Tailwind CSS | v4 | Styling |
| GSAP | ^3.12 | Animations |
| Lenis | ^1.1 | Smooth scroll |
| shadcn/ui | latest | Select component |
| Lucide React | ^0.400 | Icons |

## 🎨 Design System

| Token | Value |
|-------|-------|
| Charcoal | `#2D2A26` |
| Warm White | `#FFF9F2` |
| Gold | `#C9A96E` |
| Dusty Rose | `#C4A7A7` |
| Terracotta | `#B8836F` |
| Sage Green | `#8B9D83` |
| Display Font | Playfair Display |
| Body Font | DM Sans |

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
src/
├── components/        # Reusable UI components
│   └── ui/            # shadcn/ui components
├── sections/          # Page section components
├── hooks/             # Custom React hooks
├── lib/               # Utilities
└── data/              # Site content
public/
└── images/            # All project images
```

## 📸 Images Required

Place the following images in `public/images/`:

- `hero-background.jpg` — 1920×1080 hero background
- `about-interior.jpg` — 500×650 portrait
- `service-residential.jpg` — 800×500
- `service-commercial.jpg` — 800×500
- `project-hargrove.jpg` — 800×500
- `project-meridian.jpg` — 800×500
- `project-chen.jpg` — 800×500
- `before-hargrove.jpg` — 1000×625
- `after-hargrove.jpg` — 1000×625
- `social-mosaic-1.jpg` to `social-mosaic-6.jpg` — 200×200 each
- `contact-studio.jpg` — 400×300

## 📄 License

© 2024 Lumina Interiors. All rights reserved.
