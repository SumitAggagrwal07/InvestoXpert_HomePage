<<<<<<< HEAD
# InvestoXpert Homepage

A responsive Next.js App Router implementation of the InvestoXpert homepage, built with TypeScript and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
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

### 1. Rendering with Next.js App Router
- `src/app/page.tsx` composes the homepage sections using structured content from `src/data/homepage.ts`.
- Next.js statically renders the homepage, while interactive sections use client components where needed.

### 2. Focused Client Islands
Interactive UI controls are isolated into small `"use client"` components:
- **`HeroSearch`**: Accessible `Buy` / `Rent` / `AI` search tabs with keyboard arrow navigation, property type selector, and location/query input.
- **`FeaturedProjects`**: Category filter pills (`Newest`, `Highest ROI`, `Luxury`, `Ready To Move`, `Under Construction`) powered by helpers in `src/lib/format.ts`.
- **`MarketInsightsCarousel`**: Rotating insight cards with previous/next controls.
- **`TestimonialsAndEvents`**: Interactive client testimonial switcher with tab indicators and preview cards.

### 3. Responsive Design & Accessibility
- Responsive layouts are checked across mobile, tablet, and desktop viewport sizes.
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
    └── format.ts
public/
└── images/
    └── Homepage and section image assets
```
=======
# InvestoXpert_HomePage
>>>>>>> 0224f406a472611365ee61c447befec93e5bacc4
