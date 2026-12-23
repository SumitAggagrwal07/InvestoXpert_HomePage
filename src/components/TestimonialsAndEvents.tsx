"use client";

import Image from "next/image";
import { useState } from "react";
import type { EventItem, TestimonialItem } from "@/data/homepage";

interface TestimonialsAndEventsProps {
  testimonials: TestimonialItem[];
  events: EventItem[];
}

export function TestimonialsAndEvents({
  testimonials,
  events,
}: TestimonialsAndEventsProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = testimonials[activeIdx] ?? testimonials[0];
  const sideList = testimonials.filter((_, i) => i !== activeIdx).slice(0, 3);

  return (
    <>
      <section
        aria-labelledby="testimonials-heading"
        className="bg-[#0f1114] py-10 sm:py-12 lg:py-24 text-white"
      >
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">
              VIDEO TESTIMONIALS
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2 text-xl sm:text-2xl lg:text-3xl font-bold leading-snug text-white"
            >
              Their Stories Say It Best
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-gray-400">
              Hear from the families and investors who trusted us with one of
              life&apos;s most important decisions.
            </p>
            <a
              href="#contact-faq"
              className="mt-6 inline-flex items-center gap-3 text-xs font-semibold text-white hover:text-[#e51a4b]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-xs">
                ▶
              </span>
              <span>Watch All Stories</span>
            </a>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-white/15 bg-[#16191d] shadow-xl">
              <div className="relative h-[168px] sm:h-[204px] lg:h-[260px] w-full">
                <Image
                  src={current.image}
                  alt={current.author}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <button
                    type="button"
                    aria-label={`Play story from ${current.author}`}
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-white/85 text-gray-900 shadow-lg transition-transform hover:scale-105 cursor-pointer"
                  >
                    ▶
                  </button>
                </div>
              </div>

              <div className="p-3 sm:p-4 lg:p-6">
                <blockquote className="text-xs sm:text-sm leading-relaxed text-gray-200">
                  {current.quote}
                </blockquote>
                <p className="mt-4 text-xs font-bold text-white">
                  — {current.author}
                </p>
                <p className="text-[11px] italic text-gray-400">
                  {current.location}
                </p>
              </div>
            </div>

            <div
              className="mt-4 flex items-center justify-center gap-2"
              role="tablist"
              aria-label="Select testimonial"
            >
              {testimonials.map((t, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Testimonial by ${t.author}`}
                    onClick={() => setActiveIdx(idx)}
                    className={`h-2 w-2 rounded-full transition-colors cursor-pointer ${
                      isSelected ? "bg-white" : "bg-white/30 hover:bg-white/60"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            {sideList.map((t) => {
              const originalIdx = testimonials.findIndex(
                (item) => item.id === t.id
              );
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveIdx(originalIdx)}
                  className="flex w-full items-center gap-2 sm:gap-3 rounded-lg border border-white/10 bg-white/5 p-2 lg:p-3 text-left transition-colors hover:border-[#e51a4b] cursor-pointer"
                >
                  <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded bg-gray-800">
                    <Image
                      src={t.thumbnailImage ?? t.image}
                      alt={t.author}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-white">
                      {t.author}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-[#e51a4b]">
                      {t.location}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="events-heading"
        className="border-b border-gray-200 bg-white py-10 sm:py-12 lg:py-16"
      >
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-8">
          <div className="lg:w-[250px] shrink-0">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#e51a4b]">
              PAST EVENTS
            </p>
            <h2
              id="events-heading"
              className="mt-2 text-xl sm:text-2xl font-bold leading-snug text-gray-900"
            >
              Meet, Learn &amp; Grow Together
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-gray-500">
              We bring homebuyers, investors, and experts together through
              events that help you learn, connect, and make better property
              decisions.
            </p>
            <a
              href="#contact-faq"
              className="mt-4 inline-flex items-center gap-2 rounded bg-[#e51a4b] px-4 py-2 text-xs font-semibold text-white hover:bg-[#c8143f]"
            >
              View All Events <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="grid flex-1 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 sm:gap-3">
            {events.map((ev) => (
              <article
                key={ev.id}
                className={`relative overflow-hidden rounded-xl min-h-[140px] sm:min-h-[156px] lg:min-h-[190px] flex flex-col justify-end p-2.5 text-white ${
                  ev.wide ? "lg:col-span-2" : ""
                }`}
              >
                <Image
                  src={ev.image}
                  alt={ev.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                />
                <div className="relative z-10">
                  <h3 className="text-xs font-bold uppercase tracking-wide leading-snug">
                    {ev.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-gray-300">{ev.city}</p>
                  <p className="mt-1 text-[10px] font-medium text-white/90">
                    {ev.attendees}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
