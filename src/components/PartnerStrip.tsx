import { PARTNER_DEVELOPERS } from "@/data/homepage";

export function PartnerStrip() {
  return (
    <section
      aria-label="Our trusted developers"
      className="border-b border-gray-200 bg-white py-6"
    >
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-6 px-5 sm:px-8">
        <div className="flex items-center gap-6">
          <span className="text-[11px] font-semibold uppercase leading-tight tracking-wider text-gray-500">
            OUR TRUSTED
            <br />
            DEVELOPERS
          </span>
          <span
            className="hidden sm:block h-8 w-px bg-gray-200"
            aria-hidden="true"
          />
        </div>

        <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-extrabold tracking-wide text-gray-800">
          {PARTNER_DEVELOPERS.map((brand) => (
            <li key={brand} className="whitespace-nowrap">
              {brand}
            </li>
          ))}
        </ul>

        <a
          href="#featured-projects"
          className="inline-flex items-center rounded-md border border-gray-300 px-4 py-2 text-xs font-semibold text-gray-800 transition-colors hover:border-[#e51a4b] hover:text-[#e51a4b]"
        >
          &amp; 50+ More
        </a>
      </div>
    </section>
  );
}
