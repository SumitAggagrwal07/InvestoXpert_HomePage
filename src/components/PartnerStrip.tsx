import Image from "next/image";
import { PARTNER_DEVELOPERS } from "@/data/homepage";

export function PartnerStrip() {
  return (
    <section
      aria-label="Our trusted developers"
      className="border-b border-gray-200 bg-white py-6"
    >
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-x-6 gap-y-4 px-5 sm:px-8 lg:flex-nowrap">
        <div className="flex shrink-0 items-center gap-6">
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

        <ul className="flex w-full flex-wrap items-center justify-around gap-x-6 gap-y-3 text-sm font-extrabold tracking-wide text-gray-800 lg:min-w-0 lg:flex-1 lg:flex-nowrap lg:justify-between">
          {PARTNER_DEVELOPERS.map((brand) => (
            <li key={brand.name} className="flex h-8 items-center whitespace-nowrap">
              {brand.logo ? (
                <span className="flex items-center gap-1">
                  <Image
                    src={brand.logo.src}
                    alt={brand.labelWithLogo ? "" : brand.name}
                    width={brand.logo.width}
                    height={brand.logo.height}
                    className={
                      brand.labelWithLogo
                        ? "h-4 w-auto object-contain"
                        : "max-h-8 max-w-[110px] w-auto object-contain"
                    }
                  />
                  {brand.labelWithLogo && (
                    <span className="text-[9px] font-semibold text-gray-700">
                      {brand.name}
                    </span>
                  )}
                </span>
              ) : (
                brand.name
              )}
            </li>
          ))}
        </ul>

        <a
          href="#featured-projects"
          className="inline-flex shrink-0 items-center rounded-md border border-gray-300 px-4 py-2 text-xs font-semibold text-gray-800 transition-colors hover:border-[#e51a4b] hover:text-[#e51a4b]"
        >
          &amp; 50+ More
        </a>
      </div>
    </section>
  );
}
