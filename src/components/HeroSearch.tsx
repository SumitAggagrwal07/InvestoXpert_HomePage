"use client";

import { useState, useRef, type KeyboardEvent, type FormEvent } from "react";
import { EventPopup } from "./EventPopup";

const TABS = [
  { id: "buy", label: "Buy" },
  { id: "rent", label: "Rent" },
  { id: "ai", label: "AI", isAi: true },
] as const;

const PROPERTY_TYPES = ["Residential", "Commercial", "Plots & Villas"];

export function HeroSearch() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]["id"]>("buy");
  const [propertyType, setPropertyType] = useState("Residential");
  const [query, setQuery] = useState("");
  const [isEventPopupOpen, setIsEventPopupOpen] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleTabKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = (index + 1) % TABS.length;
      setActiveTab(TABS[next].id);
      tabRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (index - 1 + TABS.length) % TABS.length;
      setActiveTab(TABS[prev].id);
      tabRefs.current[prev]?.focus();
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsEventPopupOpen(true);
  };

  return (
    <div className="w-full max-w-[1080px]">
      <div
        role="tablist"
        aria-label="Property search mode"
        className="inline-flex overflow-hidden rounded-t-xl bg-white/15 backdrop-blur-md"
      >
        {TABS.map((tab, index) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={`relative flex items-center gap-1.5 px-4 sm:gap-2 sm:px-8 lg:px-12 py-2.5 sm:py-3 text-sm sm:text-base lg:text-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white ${
                isSelected
                  ? "bg-white/35 text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-[#e51a4b]"
                  : "text-white/85 hover:bg-white/15 hover:text-white"
              }`}
            >
              <span>{tab.label}</span>
              {"isAi" in tab && tab.isAi && (
                <svg
                  className="h-3 w-3 text-white"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
                </svg>
              )}
            </button>
          );
        })}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col lg:flex-row lg:items-center gap-2.5 sm:gap-3 lg:gap-0 rounded-b-2xl rounded-tr-2xl bg-white p-2.5 sm:p-3 lg:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.28)]"
      >
        <div className="flex-1 lg:max-w-[250px] lg:pr-6 lg:border-r lg:border-gray-200">
          <label
            htmlFor="property-type-select"
            className="block text-xs sm:text-sm font-medium text-gray-500 mb-1"
          >
            Type
          </label>
          <div className="relative">
            <select
              id="property-type-select"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full appearance-none bg-transparent pr-8 text-base sm:text-lg font-semibold text-gray-900 focus:outline-none cursor-pointer"
            >
              {PROPERTY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-700"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                d="M5 7.5L10 12.5L15 7.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div className="flex-[2] lg:px-8 lg:border-r lg:border-gray-200">
          <label
            htmlFor="property-location-input"
            className="block text-xs sm:text-sm font-medium text-gray-500 mb-1"
          >
            Where
          </label>
          <div className="flex items-center gap-2.5">
            <svg
              className="h-4 w-4 shrink-0 text-gray-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20L16.65 16.65" strokeLinecap="round" />
            </svg>
            <input
              id="property-location-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                activeTab === "ai"
                  ? "Ask AI: e.g. 3 BHK near Noida Expressway under 2 Cr..."
                  : "Search by location, project, builder, PIN code, or ask AI..."
              }
              className="w-full bg-transparent text-xs sm:text-sm lg:text-base text-gray-900 placeholder:text-gray-400 focus:outline-none"
            />
            <svg
              className="h-3 w-3 shrink-0 text-gray-400"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
            </svg>
          </div>
        </div>

        <div className="lg:pl-6 shrink-0">
          <button
            type="submit"
            className="w-full lg:w-auto rounded-lg bg-[#e51a4b] px-5 py-3 sm:px-6 sm:py-3 lg:px-7 lg:py-4 text-xs sm:text-sm lg:text-base font-semibold text-white transition-colors hover:bg-[#c8143f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e51a4b] cursor-pointer"
          >
            Browse Properties
          </button>
        </div>
      </form>

      <EventPopup
        open={isEventPopupOpen}
        onClose={() => setIsEventPopupOpen(false)}
      />
    </div>
  );
}
