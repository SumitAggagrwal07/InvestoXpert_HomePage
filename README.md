# InvestoXpert Homepage

A responsive, server-rendered Next.js App Router implementation of the InvestoXpert homepage, built with TypeScript, JavaScript, and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Languages:** TypeScript & JavaScript (`src/lib/format.js`)
- **Styling:** Tailwind CSS v4 + `Plus Jakarta Sans` via `next/font/google`
- **Rendering:** Server-Side Rendering (SSR) with interactive Client Component islands

## Getting Started

### Prerequisites

- Node.js 18+ (tested with Node 24)
- npm 9+

### Installation & Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Implementation Approach

### 1. Server-Side Rendering (SSR) with Next.js App Router
- `src/app/page.tsx` is an **async Server Component**.
- `getHomepageData()` resolves structured homepage data on the server (`src/data/homepage.ts`) and renders the full HTML payload server-side before streaming it to the browser.
- Presentational sections (`HeroSection`, `PartnerStrip`, `ExploreCities`, `AwardsAndPillars`, `PresenceAndStats`, `ProcessAndValues`, `FaqAndFooter`) remain pure Server Components with zero client JavaScript overhead.

### 2. Focused Client Islands
Interactive UI controls are isolated into small `"use client"` components:
- **`HeroSearch`**: Accessible `Buy` / `Rent` / `AI` search tabs with keyboard arrow navigation, property type selector, and location/query input.
- **`FeaturedProjects`**: Category filter pills (`Newest`, `Highest ROI`, `Luxury`, `Ready To Move`, `Under Construction`) powered by pure JavaScript helpers in `src/lib/format.js`.
- **`MarketInsightsCarousel`**: Scroll-snapping horizontal carousel with previous/next controls and a polite live status region.
- **`TestimonialsAndEvents`**: Interactive client testimonial switcher with tab indicators and preview cards.

### 3. Responsive Design & Accessibility
- Responsive grid layouts adapt cleanly across mobile (`375px+`), tablet (`768px+`), and desktop (`1280px+`) viewports.
- Native `<details>` / `<summary>` elements power the FAQ accordion with CSS `::details-content` transitions, keeping content searchable and keyboard-accessible without extra dependencies.

## Project Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AwardsAndPillars.tsx
│   ├── ExploreCities.tsx
│   ├── FaqAndFooter.tsx
│   ├── FeaturedProjects.tsx
│   ├── HeroSearch.tsx
│   ├── HeroSection.tsx
│   ├── MarketInsightsCarousel.tsx
│   ├── PartnerStrip.tsx
│   ├── PresenceAndStats.tsx
│   ├── ProcessAndValues.tsx
│   └── TestimonialsAndEvents.tsx
├── data/
│   └── homepage.ts
└── lib/
    └── format.js
public/
└── images/
    ├── hero-couple.jpg
    ├── logo-footer.svg
    └── logo-header.svg
```
