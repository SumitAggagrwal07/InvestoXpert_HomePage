import Image from "next/image";
import type { CityItem } from "@/data/homepage";

interface ExploreCitiesProps {
  cities: CityItem[];
}

export function ExploreCities({ cities }: ExploreCitiesProps) {
  return (
    <section
      aria-labelledby="explore-cities-heading"
      className="mx-auto max-w-[1180px] px-5 sm:px-8 py-10 sm:py-12 lg:py-16"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#e51a4b]">Explore Market</p>
          <h2
            id="explore-cities-heading"
            className="mt-1 text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-gray-900"
          >
            Fastest Growing Real Estate Markets in India
          </h2>
        </div>

        <p className="max-w-[400px] text-xs leading-relaxed text-gray-500">
          Explore high potential cities driving India&apos;s real estate growth
          and investment returns.
        </p>
      </div>

      <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {cities.map((city) => (
          <article
            key={city.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xs transition-transform hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="relative h-[88px] sm:h-[100px] lg:h-[124px] w-full overflow-hidden bg-gray-100">
              <Image
                src={city.image}
                alt={`${city.name} real estate market`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-2.5 lg:p-4">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-gray-900">
                  {city.name}
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Avg Price{" "}
                  <span className="font-semibold text-gray-900">
                    {city.avgPrice}
                  </span>
                </p>
              </div>

              <a
                href="#featured-projects"
                className="mt-4 inline-flex min-h-11 items-center justify-between rounded-md border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-800 transition-colors hover:border-[#e51a4b] hover:text-[#e51a4b]"
              >
                <span>{city.ctaLabel}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
