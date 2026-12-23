import Image from "next/image";
import type { ProcessStep, ValueItem } from "@/data/homepage";

interface ProcessAndValuesProps {
  steps: ProcessStep[];
  values: ValueItem[];
}

function ValueIcon({ icon }: { icon: ValueItem["icon"] }) {
  if (icon === "shield") {
    return (
      <svg
        aria-hidden="true"
        className="h-7 w-7"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2 4 5v6c0 5.2 3.4 9.6 8 11 4.6-1.4 8-5.8 8-11V5l-8-3Z" />
        <path
          d="m8.5 12 2.2 2.2 4.8-4.8"
          fill="none"
          stroke="white"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        />
      </svg>
    );
  }

  if (icon === "clipboard") {
    return (
      <svg
        aria-hidden="true"
        className="h-7 w-7"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="5" y="4" width="14" height="18" rx="2" />
        <path d="M9 4.5h6a1.5 1.5 0 0 0-3-1 1.5 1.5 0 0 0-3 1ZM8.5 11h7M8.5 15h7M8.5 19h4" />
      </svg>
    );
  }

  if (icon === "handshake") {
    return (
      <svg
        aria-hidden="true"
        className="h-7 w-7"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m3 9 4-4 4 2h3l3-1 4 4-3 3-2-1-3 3a2 2 0 0 1-3 0l-3-3-2 1-2-4Z" />
        <path d="m7 14 2 2m1-4 4 4a2 2 0 0 0 3-1m-4-4 3 3a2 2 0 0 0 3-1m-9-8-2 2m10-1 2 2" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="h-7 w-7"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M7 3h10v2h3v3a5 5 0 0 1-5 5h-.3A5 5 0 0 1 13 15v3h4v3H7v-3h4v-3a5 5 0 0 1-1.7-2H9a5 5 0 0 1-5-5V5h3V3Zm0 4H6v1a3 3 0 0 0 3 3h.1A8 8 0 0 1 7 7Zm11 0a8 8 0 0 1-2.1 4H16a3 3 0 0 0 3-3V7h-1Z" />
    </svg>
  );
}

export function ProcessAndValues({ steps, values }: ProcessAndValuesProps) {
  return (
    <>
      <section
        id="our-process"
        aria-labelledby="process-heading"
        className="mx-auto max-w-[1180px] px-5 sm:px-8 py-10 sm:py-12 lg:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-xl bg-[#0b101b] text-white shadow-md">
          <div className="p-5 sm:p-8 lg:p-12 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e51a4b]">
              OUR INVESTMENT JOURNEY
            </p>
            <div className="mt-2 h-px w-40 bg-[#e51a4b]/60" />
            <h2
              id="process-heading"
              className="mt-4 sm:mt-5 text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight"
            >
              Buy Your Dream Home with Confidence
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-gray-300 leading-relaxed">
              Finding the right home doesn&apos;t have to be complicated. Our
              team guides you from property search to home ownership.
            </p>
          </div>
          <div className="relative min-h-[200px] sm:min-h-[240px] lg:min-h-[320px]">
            <Image
              src="/images/journey-advisory.png"
              alt="InvestoXpert advisory consultation"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mx-auto mt-10 sm:mt-12 lg:mt-14 max-w-[440px] text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-800">
            OUR COMMITMENT. YOUR GROWTH.
          </p>
          <div className="mx-auto my-3 h-px w-48 bg-[#e51a4b]/60" />
          <p className="text-xs text-gray-500">
            Our experts guide you through every stage with clear advice, honest
            support, and complete transparency.
          </p>
        </div>

        <div className="relative mt-10 sm:mt-12 lg:mt-14">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gray-300"
          />
          <div className="space-y-8 sm:space-y-10 md:space-y-14">
            {steps.map((step, idx) => {
              const isTextRight = idx % 2 === 0;
              return (
                <div
                  key={step.number}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 items-center"
                >
                  <div
                    aria-hidden="true"
                    className="hidden md:block absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black ring-4 ring-white"
                  />

                  <div
                    className={
                      isTextRight
                        ? "md:pr-12 order-2 md:order-1"
                        : "md:pl-12 md:col-start-2 order-2"
                    }
                  >
                    <div className="relative h-[148px] sm:h-[168px] lg:h-[200px] w-full overflow-hidden rounded-xl shadow-sm">
                      <Image
                        src={step.image}
                        alt={step.heading}
                        fill
                        sizes="(max-width: 768px) 100vw, 45vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={
                      isTextRight
                        ? "md:pl-12 order-1 md:order-2 flex items-center gap-5"
                        : "md:pr-12 md:col-start-1 md:row-start-1 order-1 flex items-center gap-5"
                    }
                  >
                    <div className="flex h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 shrink-0 items-center justify-center rounded-full bg-pink-100 text-base sm:text-lg lg:text-xl font-bold text-[#e51a4b]">
                      {step.number}
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-gray-900">
                        {step.heading}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-gray-800">
                        {step.subheading}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-gray-500">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="values-heading"
        className="bg-white py-10 sm:py-12 lg:py-20"
      >
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <h2
                id="values-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-900"
              >
                What We Stand For
              </h2>
              <div className="mt-2 h-px w-8 bg-gray-900" />
              <p className="mt-3 text-xs leading-relaxed text-gray-500">
                Guiding every interaction, every relationship, every outcome.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="relative h-[200px] sm:h-[260px] lg:h-[360px] w-full overflow-hidden rounded-xl shadow-md">
                <Image
                  src="/images/team-values-large.png"
                  alt="InvestoXpert team"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="relative z-10 lg:-mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 rounded-xl border border-gray-200 bg-white shadow-lg divide-y sm:divide-y-0 sm:divide-x divide-gray-200">
            {values.map((val) => (
              <div key={val.id} className="p-3 sm:p-4 lg:p-6 text-center">
                <span className="inline-flex h-10 w-10 items-center justify-center text-gray-950">
                  <ValueIcon icon={val.icon} />
                </span>
                <h3 className="mt-4 text-xs font-bold tracking-wider text-gray-900">
                  {val.heading}
                </h3>
                <p className="mt-2 text-[11px] leading-relaxed text-gray-500">
                  {val.description}
                </p>
                <div className="mx-auto mt-4 h-px w-8 bg-gray-400" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Connect with InvestoXpert"
        className="bg-[#efefef] py-10 sm:py-12 lg:py-16"
      >
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-gray-900">
              Your Dream Home Is Just
              <br />
              One Connection Away
            </h2>
            <p className="mt-3 max-w-[520px] text-sm text-gray-600">
              A personalized experience, expert guidance, and the right
              opportunities, all connected to help you invest with confidence.
            </p>
            <a
              href="#contact-faq"
              className="mt-6 inline-flex items-center gap-2 rounded bg-[#e51a4b] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#c8143f]"
            >
              Connect With Us Now <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative h-[190px] sm:h-[220px] lg:h-[260px] w-full max-w-[420px]">
              <Image
                src="/images/family-dream-home.png"
                alt="Family imagining their future home"
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
