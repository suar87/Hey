# Hey

Production-ready Next.js 15 application with comprehensive design system and cinematic experience.

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## Tech Stack

- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **GSAP** - Advanced animations
- **Lenis** - Smooth scrolling
- **React Three Fiber** - 3D graphics (installed, ready to use)
- **Lucide Icons** - Icon library

## Project Structure

```
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles import
├── components/
│   ├── features/            # Feature-specific components
│   │   ├── hero/           # Hero section
│   │   ├── letter/         # Letter reading experience
│   │   ├── timeline/       # Timeline component
│   │   ├── gallery/        # Gallery grid
│   │   ├── future/         # Future section
│   │   └── ending/         # Ending section
│   ├── layout/             # Layout components
│   │   ├── Navigation.tsx  # Main navigation
│   │   ├── Footer.tsx      # Footer
│   │   ├── PageWrapper.tsx # Page container
│   │   └── LoadingScreen.tsx
│   ├── providers/          # Context providers
│   │   ├── ThemeProvider.tsx
│   │   ├── SmoothScrollProvider.tsx
│   │   └── PageTransitionProvider.tsx
│   ├── shared/             # Shared components
│   │   ├── Envelope.tsx    # Premium envelope
│   │   └── CinematicBackground.tsx
│   └── ui/                 # Reusable UI components
│       ├── Button.tsx
│       ├── Container.tsx
│       ├── Typography.tsx
│       └── ...
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities and design system
│   ├── design-tokens.ts   # Design tokens
│   ├── animation-presets.ts
│   ├── gsap-presets.ts
│   └── motion-config.ts
├── styles/                 # Global styles
│   ├── globals.css        # CSS variables & base styles
│   ├── typography.css     # Typography system
│   ├── utilities.css      # Utility classes
│   └── background.css     # Background effects
└── public/                 # Static assets
    ├── images/
    ├── videos/
    ├── textures/
    └── audio/
```

## Design System

### Colors
- Neutral scale (50-950)
- Primary scale (50-950)
- Semantic colors (foreground, background, muted, border)

### Typography
- Display: lg, md, sm
- Headings: h1-h6
- Body: lg, base, sm
- Utility: caption, overline, label
- Fluid responsive sizing with `clamp()`

### Spacing
- Scale: 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 56, 64
- All values accessible via CSS variables

### Components
- Button variants: primary, secondary, outline, ghost, glass
- Container max-widths: sm (640px) → 2xl (1536px)
- Card variants with multiple padding options
- Typography components with semantic HTML

### Motion
- Duration: instant, fast, base, moderate, slow, slower, slowest
- Easing: Apple curve `[0.32, 0.72, 0, 1]` as default
- Presets for common animations
- Reduced motion support built-in

## Key Features

### Cinematic Background
- Volumetric fog simulation with canvas
- Film grain texture overlay
- Subtle vignette and lighting
- Extremely slow motion (time += 0.0003)

### Premium Navigation
- Transparent with backdrop blur
- Apple-inspired transitions
- Mobile menu with full-screen overlay
- Smooth scroll progress indicator

### Letter Experience
- Paper-like texture and lighting
- Scroll-based parallax effects
- Content preservation (never modified)
- Serif typography for readability

### Timeline
- Animated progress line
- Scroll-triggered reveals
- Semantic HTML with proper ARIA
- Responsive grid layout

### Gallery
- Configurable column counts (2-4)
- Staggered fade-in animations
- Hover interactions
- Semantic figure/figcaption markup

### Accessibility
- Focus-visible outlines
- Semantic HTML5 elements
- ARIA labels and roles
- Reduced motion support
- Keyboard navigation
- Screen reader friendly

### Performance
- Passive event listeners
- Once viewport animations
- Optimized re-renders
- Lazy loading ready
- Code splitting

## CSS Variables

All design tokens are accessible via CSS variables:

```css
var(--color-neutral-950)
var(--space-8)
var(--font-size-2xl)
var(--ease-apple)
var(--duration-base)
var(--shadow-lg)
```

## Customization

### Design Tokens
Edit `lib/design-tokens.ts` to modify the design system.

### Color Palette
Edit CSS variables in `styles/globals.css` `:root` selector.

### Typography
Modify font scales in `styles/typography.css`.

### Animations
Customize timing and easing in `lib/motion-config.ts`.

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid and Flexbox
- CSS Custom Properties
- Backdrop filter support

## License

All rights reserved.
