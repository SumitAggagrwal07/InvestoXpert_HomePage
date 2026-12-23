"use client";

import Image from "next/image";
import { useState } from "react";
import { PROJECT_FILTERS, type ProjectItem } from "@/data/homepage";
import { filterByTag } from "@/lib/format";

interface FeaturedProjectsProps {
  projects: ProjectItem[];
}

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<string>("Newest");
  const filteredProjects: ProjectItem[] = filterByTag(projects, activeFilter);

  return (
    <section
      id="featured-projects"
      aria-labelledby="featured-projects-heading"
      className="mx-auto max-w-[1180px] px-5 sm:px-8 py-10 sm:py-12 lg:py-20"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold text-[#e51a4b]">Feature Projects</p>
          <h2
            id="featured-projects-heading"
            className="mt-1 flex items-center gap-2 text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-gray-900"
          >
            <span>Featured Project in Gurgaon</span>
            <span className="text-[10px] leading-none text-[#e51a4b]" aria-hidden="true">
              ▼
            </span>
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Curated opportunities matching your search.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-md px-2.5 py-1 text-[10px] lg:px-3 lg:py-1.5 lg:text-[11px] font-medium transition-colors cursor-pointer ${isActive
                    ? "bg-[#e51a4b] text-white"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-gray-900"
                  }`}
              >
                {filter}
              </button>
            );
          })}

          <a
            href="#contact-faq"
            className="ml-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#e51a4b] hover:underline"
          >
            View All Projects
            <span className="text-[10px] leading-none" aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        {filteredProjects.map((project, idx) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="relative h-[100px] sm:h-[112px] lg:h-[132px] w-full overflow-hidden bg-gray-100">
              <Image
                src={project.image}
                alt={project.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute left-3 top-2.5 rounded bg-white/95 px-2.5 py-0.5 text-[10px] font-semibold text-gray-900 shadow-xs">
                {project.tag}
              </span>
              <span className="absolute left-3 bottom-2.5 rounded bg-white px-2.5 py-0.5 text-[10px] font-extrabold text-gray-900 shadow-sm">
                {project.developer}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-2.5 lg:p-4">
              <h3 className="text-sm lg:text-base font-bold text-gray-900 group-hover:text-[#e51a4b] transition-colors">
                {project.name}
              </h3>
              <p className="mt-0.5 text-xs text-gray-500">{project.location}</p>

              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="text-sm lg:text-base font-bold text-gray-900">
                  {project.priceLabel}
                </span>
                <span className="text-xs text-gray-500">Onwards</span>
              </div>

              <p className="mt-1 text-[11px] font-medium text-gray-500">
                {project.config}
              </p>

              <div className="mt-2 sm:mt-3 flex items-center justify-between gap-1 sm:gap-2 text-[9px] sm:text-[10px]">
                <span className="text-gray-500">{project.possession}</span>
                <span className="rounded-full border border-emerald-500 px-1.5 sm:px-2 py-0.5 font-semibold text-emerald-700">
                  {project.ixScore}
                </span>
              </div>

              <a
                href="#contact-faq"
                className={`mt-4 inline-flex h-9 w-full items-center justify-between rounded-md px-3.5 text-xs font-semibold transition-colors ${idx === 0
                    ? "bg-[#e51a4b] text-white hover:bg-[#c8143f]"
                    : "bg-gray-500 text-white hover:bg-[#e51a4b]"
                  }`}
              >
                <span>View Details</span>
                <span className="text-[10px] leading-none" aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
