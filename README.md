# InvestoXpert Homepage

A responsive implementation of the InvestoXpert homepage based on the [Figma design](https://www.figma.com/design/JQF99N8wqdjJP60cE1ZOCs/Investoxpert-Final?node-id=0-1).

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Plus Jakarta Sans via `next/font/google`

## Getting Started

### Prerequisites

- Node.js 20.9 or later
- npm

### Installation

```bash
git clone https://github.com/SumitAggagrwal07/InvestoXpert_HomePage.git
cd InvestoXpert_HomePage
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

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

### 1. Planning and Structure

The Figma homepage is divided into section-wise components, such as the hero, featured projects, market insights, testimonials and FAQ. `src/app/page.tsx` composes them, which keeps each section easier to read and update.

### 2. App Router and Rendering

- `src/app/layout.tsx` handles the shared layout, metadata and font.
- Components are Server Components by default. `"use client"` is used only where browser state or event handling is needed.
- The homepage uses local static content, so it is pre-rendered at build time (static rendering).
- SSR, in comparison, generates HTML on each request and suits request-specific or frequently changing data.

### 3. Data and Logic

Page content is kept in `src/data/homepage.ts`, separate from the UI. Helper functions, including those used for project filtering, are in `src/lib/format.ts`.

### 4. Interactive Features

- **Hero search:** Buy, Rent and AI tabs with keyboard arrow navigation, a property type selector and a search input.
- **Featured projects:** Filters for Newest, Highest ROI, Luxury, Ready To Move and Under Construction.
- **Market insights:** Carousel with previous and next controls.
- **Testimonials:** Switchable client testimonials with tab indicators.
- **Event popup:** Popup for event information.

### 5. Responsiveness and Accessibility

- Tailwind breakpoints adapt the layout for mobile, tablet and desktop.
- The FAQ uses native `<details>` and `<summary>` elements, which are keyboard accessible without extra libraries.

## Project Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AwardsAndPillars.tsx
│   ├── EventPopup.tsx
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
```

## AI Assistance

GitHub Copilot was used as an AI coding assistant for implementation suggestions, debugging and iterative refinement.
