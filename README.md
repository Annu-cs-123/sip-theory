# Sip Theory

Interactive beverage showcase web application built with **Next.js (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **GSAP**, and **Lenis** smooth scrolling.

## Features

- **Interactive Hero & Flavour Selector**: Switch between 6 signature flavours (*Chocolate Mocha*, *Strawberry Crush*, *Mango Magic*, *Blueberry Bliss*, *Caramel Cloud*, and *Vanilla Dream*) with dynamic color themes, floating ingredient garnishes, and mouse parallax.
- **Product Menu**: Curated grid of signature drinks with pricing, descriptions, and hover animations.
- **Brand Story & Horizontal Showcase**: Scroll-triggered GSAP animations and horizontal showcase powered by `ScrollTrigger` and `Lenis`.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **UI**: React 19, Tailwind CSS v4 (`@tailwindcss/postcss`), Lucide React
- **Animation & Scroll**: GSAP (`@gsap/react`, `ScrollTrigger`), Lenis
- **Language & Linting**: TypeScript, Oxlint

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production bundle
- `npm run start` — Start the production server
- `npm run lint` — Run Oxlint

## Project Structure

```text
src/
├── app/            # Next.js App Router layout and entry page
├── assets/images/  # Drink and ingredient PNG assets
├── components/     # Navbar, Hero, FlavourSelector, ProductMenu, ProductCard, BrandStory, HorizontalShowcase, Footer
├── data/           # Flavour catalog and theme definitions (flavors.tsx)
├── hooks/          # useSmoothScroll, useMouseParallax
└── types/          # TypeScript interfaces
```
