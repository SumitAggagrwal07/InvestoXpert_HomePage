"use client";

import Image from "next/image";
import { useState } from "react";
import type { InsightItem } from "@/data/homepage";

interface MarketInsightsCarouselProps {
  insights: InsightItem[];
}

function CarouselArrow({ direction }: { direction: "prev" | "next" }) {
  const path =
    direction === "prev"
      ? "M19 12H5m7 7-7-7 7-7"
      : "M5 12h14m-7-7 7 7-7 7";

  return (
    <svg
      aria-hidden="true"
      className="block h-5 w-5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

export function MarketInsightsCarousel({
  insights,
}: MarketInsightsCarouselProps) {
  const [offset, setOffset] = useState(0);

  const rotate = (dir: "prev" | "next") => {
    setOffset((prev) =>
      dir === "next"
        ? (prev + 1) % insights.length
        : (prev - 1 + insights.length) % insights.length
    );
  };

  const orderedInsights = insights.map(
    (_, i) => insights[(i + offset) % insights.length]
  );

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Market Intelligence"
      className="bg-white py-10 sm:py-12 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-[560px]">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#e51a4b]">
            MARKET INTELLIGENCE
          </p>
          <h2 className="mt-1.5 text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-gray-900">
            Insights That Move Markets
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-gray-500">
            Stay ahead with expert perspectives, industry developments, and
            market analysis shaping the future of real estate.
          </p>
        </div>

        <div className="relative mt-6 sm:mt-8 lg:mt-10">
          <button
            type="button"
            onClick={() => rotate("prev")}
            aria-label="Previous insights"
            className="hidden xl:flex absolute -left-14 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-[#e51a4b] text-white shadow-md hover:bg-[#c8143f] cursor-pointer"
          >
            <CarouselArrow direction="prev" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {orderedInsights.map((item) => (
              <article
                key={item.id}
                className="flex flex-col sm:flex-row overflow-hidden rounded-xl border border-gray-200 bg-white p-2.5 lg:p-4 gap-2.5 lg:gap-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative h-[108px] sm:h-auto sm:w-[150px] md:w-[168px] lg:w-[220px] xl:w-[256px] shrink-0 overflow-hidden rounded-lg bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 180px, (max-width: 1279px) 220px, 256px"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between py-1">
                  <div>
                    <span className="inline-block rounded bg-[#e51a4b] px-3 py-1 text-[10px] font-semibold text-white">
                      {item.badge}
                    </span>
                    <h3 className="mt-2 sm:mt-3 text-sm lg:text-base font-bold leading-snug text-gray-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-xs leading-relaxed text-gray-500">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs">
                    <a
                      href="#contact-faq"
                      className="font-medium text-gray-600 hover:text-[#e51a4b]"
                    >
                      Read more...
                    </a>
                    <span className="font-extrabold text-[#e51a4b]">
                      {item.source}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={() => rotate("next")}
            aria-label="Next insights"
            className="hidden xl:flex absolute -right-14 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-[#e51a4b] text-white shadow-md hover:bg-[#c8143f] cursor-pointer"
          >
            <CarouselArrow direction="next" />
          </button>

          <div className="mt-6 flex xl:hidden justify-center gap-3">
            <button
              type="button"
              onClick={() => rotate("prev")}
              aria-label="Previous insights"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e51a4b] text-white cursor-pointer"
            >
              <CarouselArrow direction="prev" />
            </button>
            <button
              type="button"
              onClick={() => rotate("next")}
              aria-label="Next insights"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e51a4b] text-white cursor-pointer"
            >
              <CarouselArrow direction="next" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
