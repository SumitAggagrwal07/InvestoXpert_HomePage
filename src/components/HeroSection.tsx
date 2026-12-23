import Image from "next/image";
import Link from "next/link";
import { HeroSearch } from "./HeroSearch";

export function HeroSection() {
  return (
    <header className="relative flex min-h-[590px] w-full flex-col overflow-hidden bg-[#0a0b0e] text-white lg:min-h-[100svh]">
      <Image
        src="/images/hero-family-home.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[62%_top]"
      />
      <Image
        src="/images/hero-family-home.png"
        alt="A family spending time together in their living room"
        fill
        sizes="100vw"
        className="hidden object-contain object-right lg:block"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/25 sm:to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/55 to-transparent"
      />

      <nav
        aria-label="Primary navigation"
        className="relative z-10 mx-auto flex h-20 w-full max-w-[1200px] shrink-0 items-center justify-between px-5 sm:h-24 sm:px-8 lg:px-10"
      >
        <Link
          href="/"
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
        </Link>

        <a
          href="#contact-faq"
          className="inline-flex items-center justify-center rounded-full bg-white px-6 sm:px-7 py-3 text-sm font-semibold text-gray-900 shadow-sm transition-transform hover:scale-[1.02] hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Contact Us
        </a>
      </nav>

      <div className="relative z-10 mx-auto flex w-full max-w-[1224px] flex-1 flex-col justify-between px-5 pb-6 pt-6 sm:px-8 sm:pb-8 sm:pt-10 lg:pl-16 lg:pr-10 lg:pt-12 lg:pb-8">
        <div className="max-w-[500px]">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-white/90">
            TRUSTED BY 10,000+ PROPERTY BUYERS
          </p>

          <h1 className="mt-2 text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[64px]">
            India’s
          </h1>
          <p className="mt-1 text-lg font-bold leading-tight text-[#e51a4b] sm:text-2xl lg:text-3xl">
            #1 Real Estate Partner
          </p>

          <p className="mt-4 max-w-[500px] text-[13px] leading-5 text-white/85 sm:text-base sm:leading-relaxed lg:text-lg">
            We don&apos;t just help you find a property. From identifying
            high-potential opportunities to supporting you beyond the purchase,
            InvestoXpert brings the expertise needed to help you invest with
            confidence all across India.
          </p>
        </div>

        <div className="mt-5 sm:mt-10 lg:-translate-y-8">
          <HeroSearch />
        </div>
      </div>
    </header>
  );
}
