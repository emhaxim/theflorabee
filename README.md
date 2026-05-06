# The Flora Bee — Artisan Floristry

Landing page for **The Flora Bee**, a boutique floristry brand based in Rawalpindi. Built with Next.js 14 (App Router) and TypeScript, converted from a single HTML file into a component-based architecture.

---

## Project Structure

```
bud-and-petal/
├── app/
│   ├── globals.css           # Global styles, CSS custom properties, animations
│   ├── layout.tsx            # Root layout — Google Fonts (Cormorant Garamond + Jost)
│   └── page.tsx              # Home page — composes all section components
│
├── components/
│   ├── Cursor.tsx            # Custom cursor dot + trailing ring (client component)
│   ├── Navbar.tsx            # Fixed nav with scroll-aware background (client component)
│   ├── ScrollReveal.tsx      # IntersectionObserver fade-up wrapper (client component)
│   ├── Hero.tsx              # Full-screen hero with SVG floral illustration
│   ├── Marquee.tsx           # Infinite scrolling ticker strip
│   ├── Offerings.tsx         # 6-card services grid
│   ├── FeaturedProducts.tsx  # Seasonal shop grid with inline SVG flowers
│   ├── Testimonials.tsx      # 3-column customer quotes
│   ├── CtaBanner.tsx         # Full-width call-to-action banner
│   └── Footer.tsx            # 4-column footer with social links
│
├── floree-landing.html       # Original HTML source file
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## Tech Stack

- **Next.js 14** — App Router
- **TypeScript**
- **CSS** — plain CSS with custom properties (no Tailwind or CSS-in-JS)
- **next/font/google** — self-hosted Cormorant Garamond & Jost

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Design Tokens

All colours and fonts are defined as CSS variables in `app/globals.css`:

| Variable         | Value     | Usage                  |
|------------------|-----------|------------------------|
| `--plum`         | `#4B1528` | Primary dark / headings |
| `--rose`         | `#D4537E` | Accent / highlights    |
| `--deep`         | `#993556` | Hover states           |
| `--blush`        | `#FBEAF0` | Light backgrounds      |
| `--cream`        | `#FDF8F5` | Page background        |
| `--warm`         | `#F7EFE8` | Section backgrounds    |
| `--muted`        | `#7A5060` | Body / secondary text  |
| `--gold`         | `#BA7517` | Price labels           |
