# AGENTS.md — PDP Political Website

This document provides an overview of the project structure for developers and AI agents working on this codebase.

## Project Overview

The official website of the Parasite Democratic Party (PDP), a political party led by Sachin Chaurasiya with the tagline *People • Justice • Education*. Features a dark futuristic design in black, red, and silver with an ant-inspired mascot.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS |
| Language | TypeScript 5 |
| Deployment | Netlify |

## Directory Structure

```
src/
  routes/
    __root.tsx    # Root layout: Navbar, Footer, AntLogo SVG component
    index.tsx     # Homepage — also exports SectionHeading used across pages
    about.tsx     # About party, leader profile, ant symbolism
    manifesto.tsx # Full 5-point manifesto with investment breakdown
    education.tsx # ₹2,00,000 Cr Education Mission
    hospital.tsx  # ₹1,00,000 Cr Government Hospital Mission
    employment.tsx# ₹1,50,000 Cr Employment Mission
    governance.tsx# Governance framework and digital accountability
    news.tsx      # News & updates with newsletter
    join.tsx      # Member registration form
    contact.tsx   # Contact form and office info
    poster.tsx    # Official party poster (printable design)
  styles.css      # Global styles, custom CSS classes, animations
  router.tsx      # Router setup (uses auto-generated routeTree.gen.ts)
public/           # Static assets
```

## Key Concepts

### Shared Components
- `AntLogo` — inline SVG ant mascot, exported from `__root.tsx`, used across all pages
- `SectionHeading` — page section header with eyebrow text, exported from `index.tsx`

### Design System
- CSS custom properties: `--pdp-black`, `--pdp-red`, `--pdp-silver`, etc. in `styles.css`
- Custom classes: `glow-red`, `glow-red-text`, `card-hover`, `clip-angle`, `grid-bg`, `scanline-overlay`, `animate-float`, `animate-pulse-red`
- Fonts: Orbitron (futuristic headings), Rajdhani (strong UI text), Inter (body) — loaded from Google Fonts

### Routing
- File-based routing via TanStack Router
- `routeTree.gen.ts` is auto-generated at build time — never edit manually

### Data
- All content (manifesto points, investment figures, news items) is hard-coded as TypeScript arrays in each route file — no CMS
- Forms use local React `useState` — extend with Netlify Forms if persistence is needed

## Non-Obvious Decisions

- `AntLogo` is inline SVG (not `<img>`) so `filter: drop-shadow` CSS glow effects work correctly
- `SectionHeading` lives in `index.tsx` rather than a separate components file to keep the project simple
- The `/poster` route is a standalone visual design intended for screenshot/print
- The ant mascot was chosen as a political symbol: collective strength, resilience, and determination
