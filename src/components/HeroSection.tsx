import Image from "next/image";
import { HeroSearch } from "./HeroSearch";

export function HeroSection() {
  return (
    <header className="relative min-h-[640px] lg:min-h-[740px] w-full overflow-hidden bg-[#0a0b0e] text-white">
      <Image
        src="/images/hero-luxury-skyline.jpg"
        alt="Couple on a luxury high-rise terrace overlooking a modern illuminated city skyline"
        fill
        priority
        sizes="100vw"
        className="object-cover object-right md:object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#090a0d] via-[#090a0d]/80 to-[#090a0d]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/55 to-transparent"
      />

      <nav
        aria-label="Primary navigation"
        className="relative z-10 mx-auto flex h-20 sm:h-24 max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        <a
          href="#"
          className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-white rounded"
          aria-label="InvestoXpert Home"
        >
          <Image
            src="/images/logo-header.svg"
            alt="InvestoXpert - Redefining Realty"
            width={142}
            height={60}
            priority
            className="h-11 sm:h-14 w-auto"
          />
        </a>

        <a
          href="#contact-faq"
          className="inline-flex items-center justify-center rounded-full bg-white px-6 sm:px-7 py-3 text-sm font-semibold text-gray-900 shadow-sm transition-transform hover:scale-[1.02] hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Contact Us
        </a>
      </nav>

      <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col justify-center px-5 sm:px-8 lg:px-10 pt-6 sm:pt-10 pb-12 sm:pb-16">
        <div className="max-w-[580px]">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-white/90">
            TRUSTED BY 10,000+ HAPPY PROPERTY BUYERS
          </p>

          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.1] tracking-tight text-white">
            Find Your
            <br />
            Perfect Property
          </h1>

          <p className="mt-4 max-w-[460px] text-base sm:text-lg leading-relaxed text-white/85">
            Verified properties, expert advice, and seamless support from search
            to ownership.
          </p>
        </div>

        <div className="mt-8 sm:mt-10">
          <HeroSearch />
        </div>
      </div>
    </header>
  );
}
