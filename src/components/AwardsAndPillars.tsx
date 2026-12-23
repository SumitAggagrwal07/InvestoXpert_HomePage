import Image from "next/image";
import Image from "next/image";
import type { AwardItem, PillarItem } from "@/data/homepage";

interface AwardsAndPillarsProps {
  awards: AwardItem[];
  pillars: PillarItem[];
}

export function AwardsAndPillars({ awards, pillars }: AwardsAndPillarsProps) {
  return (
    <>
      <section
        aria-labelledby="awards-heading"
        className="bg-[#f3f4f6] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="max-w-[560px]">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#e51a4b]">
              AWARD &amp; RECOGNITION
            </p>
            <h2
              id="awards-heading"
              className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-gray-900"
            >
              A Decade of Trust. A Legacy of Excellence.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-gray-500">
              Our achievements are a reflection of the trust of our clients, the
              strength of our partnerships, and our commitment to raising
              industry standards.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {awards.map((award) => (
              <article
                key={award.id}
                className="flex flex-col sm:flex-row overflow-hidden rounded-xl border border-gray-200 bg-white p-4 gap-4 shadow-sm"
              >
                <div className="relative h-[160px] sm:h-auto sm:w-[205px] shrink-0 overflow-hidden rounded-lg bg-gray-100">
                  <Image
                    src={award.image}
                    alt={award.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 205px"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between py-1">
                  <div>
                    <span className="inline-block rounded bg-[#e51a4b] px-3 py-1 text-[10px] font-semibold text-white">
                      {award.badge}
                    </span>
                    <h3 className="mt-3 text-sm sm:text-base font-bold leading-snug text-gray-900">
                      {award.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-gray-500">
                      {award.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs">
                    <a
                      href="#contact-faq"
                      className="font-medium text-gray-600 hover:text-[#e51a4b]"
                    >
                      Read more...
                    </a>
                    <span className="font-semibold text-gray-800">
                      {award.source}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8">
            <a
              href="#contact-faq"
              className="flex h-11 w-full items-center justify-center rounded-md bg-[#e51a4b] text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#c8143f]"
            >
              Click here To View All
            </a>
          </div>
        </div>
      </section>

      <section
        aria-label="Schedule a Free Consultation"
        className="relative overflow-hidden bg-[#18120e] py-20 lg:py-24 text-white"
      >
        <Image
          src="/images/consult-banner.jpg"
          alt="Modern luxury residential interior"
          fill
          sizes="100vw"
          className="object-cover object-right opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#120d0a] via-[#120d0a]/85 to-transparent"
        />

        <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="max-w-[580px]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/85">
              YOUR JOURNEY START HERE
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold leading-tight">
              Schedule a Free Consultation
            </h2>
            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-gray-300">
              A home is more than just a place, it&apos;s where your story
              begins. We&apos;re here to listen, guide, and make your dream home
              a reality, step by step.
            </p>
            <a
              href="#contact-faq"
              className="mt-6 inline-flex items-center justify-center rounded bg-[#e51a4b] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#c8143f]"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="pillars-heading"
        className="bg-[#f4f3f1] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#e51a4b]">
                WHY INVESTOXPERT
              </p>
              <h2
                id="pillars-heading"
                className="mt-2 text-2xl sm:text-3xl font-bold leading-snug text-gray-900"
              >
                Why Thousands Trust InvestoXpert
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-gray-500">
                Backed by market expertise, trusted partnerships, and a
                client-first approach, we help investors make informed real
                estate decisions with confidence.
              </p>
              <a
                href="#our-process"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-gray-900 hover:text-[#e51a4b]"
              >
                Know more about us{" "}
                <span className="text-[#e51a4b]" aria-hidden="true">
                  →
                </span>
              </a>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {pillars.map((pillar, idx) => (
                <div
                  key={pillar.id}
                  className="rounded-xl border border-gray-200/80 bg-white p-5 shadow-xs"
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${pillar.iconBg} text-sm font-bold ${pillar.iconColor}`}
                  >
                    {idx === 0 && "✓"}
                    {idx === 1 && "₹"}
                    {idx === 2 && "↗"}
                    {idx === 3 && "♥"}
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-gray-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[11px] leading-relaxed text-gray-500">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
