import Image from "next/image";
import type { OfficeLocation, StatItem } from "@/data/homepage";

interface PresenceAndStatsProps {
  offices: OfficeLocation[];
  stats: StatItem[];
}

export function PresenceAndStats({ offices, stats }: PresenceAndStatsProps) {
  return (
    <section
      aria-labelledby="presence-heading"
      className="bg-white py-10 sm:py-12 lg:py-20"
    >
      <div className="mx-auto max-w-[1212px] px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#e51a4b]">
              OUR PRESENCE
            </p>
            <h2
              id="presence-heading"
              className="mt-1.5 text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-gray-900"
            >
              Across Cities. United by Expertise.
            </h2>
          </div>

          <p className="max-w-[560px] text-xs leading-relaxed text-gray-500">
            Our growing presence across India allows us to deliver local market
            insights and personalized support wherever your real estate journey
            takes you.
          </p>
        </div>

        <div className="mt-6 sm:mt-8 lg:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {offices.map((office) => (
            <article
              key={office.id}
              className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
            >
              <div className="relative h-[120px] sm:h-[136px] lg:h-[160px] w-full overflow-hidden bg-gray-100">
                <Image
                  src={office.image}
                  alt={`${office.city} office`}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 272px"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#e51a4b] px-3 py-1 text-[10px] font-semibold text-white shadow-xs">
                  {office.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-2.5 lg:p-4 text-[10px] sm:text-[11px] text-gray-600">
                <div className="space-y-2">
                  <h3 className="text-sm sm:text-base font-bold text-gray-900">
                    {office.city}
                  </h3>
                  <p className="leading-relaxed text-gray-600">
                    {office.address}
                  </p>
                  <p className="text-gray-500">{office.hours}</p>
                  <p className="font-medium text-gray-800">{office.phone}</p>
                  <p className="text-gray-500 break-all">{office.email}</p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 pt-3 border-t border-gray-100">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(office.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center justify-center rounded border border-gray-300 text-[10px] font-semibold text-gray-800 hover:border-gray-500"
                  >
                    View On Maps
                  </a>
                  <a
                    href="#contact-faq"
                    className="inline-flex h-9 items-center justify-center rounded bg-[#e51a4b] text-[10px] font-semibold text-white hover:bg-[#c8143f] transition-colors"
                  >
                    Book Appointment
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 sm:mt-10 lg:mt-12 rounded-xl bg-gradient-to-r from-[#23060e] via-[#4a081b] to-[#1a050b] px-3 sm:px-5 lg:px-6 py-4 sm:py-5 lg:py-8 text-white shadow-md">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-0 lg:divide-x lg:divide-white/20">
            {stats.map((stat) => (
              <div key={stat.id} className="lg:px-8 first:lg:pl-2 last:lg:pr-2">
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white">
                  {stat.value}
                </p>
                {stat.title && (
                  <p className="mt-1 text-xs font-semibold text-white/95">
                    {stat.title}
                  </p>
                )}
                <p className="mt-1 text-[11px] text-white/75">{stat.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
