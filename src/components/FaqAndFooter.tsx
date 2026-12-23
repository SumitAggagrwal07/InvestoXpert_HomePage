import Image from "next/image";
import type { FaqItem } from "@/data/homepage";

interface FaqAndFooterProps {
  faqs: FaqItem[];
}

export function FaqAndFooter({ faqs }: FaqAndFooterProps) {
  return (
    <>
      <section
        id="contact-faq"
        aria-labelledby="faq-main-heading"
        className="mx-auto max-w-[1180px] px-5 sm:px-8 py-10 sm:py-12 lg:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#e51a4b]">
              — FREQUENTLY ASKED QUESTIONS
            </p>
            <h2
              id="faq-main-heading"
              className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight text-gray-900"
            >
              Every Great Investment
              <br />
              Starts With{" "}
              <span className="text-[#e51a4b]">A Conversation</span>
            </h2>
            <p className="mt-4 max-w-[520px] text-xs sm:text-sm leading-relaxed text-gray-500">
              Whether you&apos;re buying your first home or expanding your
              portfolio, connect with our advisors to discover opportunities
              aligned with your goals.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="tel:+919880083870"
                className="inline-flex items-center gap-2 rounded bg-[#e51a4b] px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#c8143f]"
              >
                SCHEDULE A FREE CONSULTATION →
              </a>
              <a
                href="mailto:info@investoxpert.com"
                className="inline-flex items-center gap-2 rounded bg-gray-500 px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-gray-700"
              >
                TALK TO AN INVESTMENT ADVISOR
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-[190px] sm:h-[240px] lg:h-[320px] w-full overflow-hidden rounded-xl shadow-md">
              <Image
                src="/images/faq-consultation.png"
                alt="InvestoXpert advisors consulting with clients"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 rounded-xl border border-gray-200 bg-[#f9fafb] p-4 sm:p-6 lg:p-10">
          <div className="lg:col-span-5 flex items-center gap-5 lg:border-r lg:border-gray-200 lg:pr-8">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-[#e51a4b] text-3xl font-bold text-[#e51a4b]">
              ?
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-900">
                Still have questions?
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-500">
                Explore Answers To Some Of The Most Common Queries From
                Investors Like You.
              </p>
              <a
                href="mailto:info@investoxpert.com"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#e51a4b] hover:underline"
              >
                VIEW ALL FAQs <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-gray-200">
            {faqs.map((faq) => (
              <details key={faq.id} className="group py-3 first:pt-0 last:pb-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xs sm:text-sm font-medium text-gray-900 hover:text-[#e51a4b]">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-base font-semibold text-[#e51a4b] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-2 text-xs leading-relaxed text-gray-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-black text-gray-300">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8 py-8 sm:py-10 lg:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10 text-center lg:text-left">
            <div className="flex flex-col items-center lg:col-span-4 lg:items-start">
              <Image
                src="/images/logo-footer.svg"
                alt="InvestoXpert"
                width={142}
                height={60}
                className="h-10 sm:h-12 w-auto"
              />
              <p className="mt-3 sm:mt-4 max-w-[290px] text-xs leading-relaxed text-gray-400">
                InvestoXpert is one of the fastest growing companies in real
                estate arena offering comprehensive real estate solutions to
                fulfill myriad requirements of customers.
              </p>
            </div>

            <div className="lg:col-span-4 space-y-2 text-xs">
              <h3 className="text-sm font-bold text-white">Contact Us</h3>
              <p className="text-gray-400 leading-relaxed">
                C-67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301 (U.P)
              </p>
              <p className="text-gray-300">CALL US: 9880083870</p>
              <p className="text-gray-400">MAIL US: info@investoxpert.com</p>
            </div>

            <div className="lg:col-span-2 space-y-2 text-xs">
              <h3 className="text-sm font-bold text-white">Contact Us</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#our-process" className="hover:text-white">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#awards-heading" className="hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#contact-faq" className="hover:text-white">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-2 text-xs">
              <h3 className="text-sm font-bold text-white">Resources</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#contact-faq" className="hover:text-white">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#contact-faq" className="hover:text-white">
                    Blog
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 lg:mt-12 border-t border-white/10 pt-5 sm:pt-6 flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-3 sm:gap-4 text-center lg:text-left text-xs text-gray-500">
            <p>© 2026 InvestoXpert. All rights reserved.</p>
            <p>RERA Compliant Real Estate Advisory</p>
          </div>
        </div>
      </footer>
    </>
  );
}
