"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type EventPopupProps = {
  open: boolean;
  onClose: () => void;
};

export function EventPopup({ open, onClose }: EventPopupProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousOverflowRef = useRef("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !open) return;

    previousOverflowRef.current = document.documentElement.style.overflow;
    if (!dialog.open) dialog.showModal();
    document.documentElement.style.overflow = "hidden";

    return () => {
      if (dialog.open) dialog.close();
      document.documentElement.style.overflow = previousOverflowRef.current;
    };
  }, [open]);

  const closeDialog = () => onClose();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="event-popup-title"
      aria-describedby="event-popup-description"
      onCancel={(event) => {
        event.preventDefault();
        closeDialog();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) closeDialog();
      }}
      className="m-auto max-h-[calc(100dvh-32px)] w-[min(692px,calc(100%-32px))] max-w-none overflow-y-auto rounded-xl bg-transparent p-0 text-gray-900 shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-[2px]"
    >
      <div className="relative flex h-[168px] flex-col justify-center overflow-hidden rounded-t-xl px-5 text-white sm:h-[240px] sm:px-10">
        <Image
          src="/images/event-popup-banner.png"
          alt=""
          fill
          sizes="(max-width: 552px) 100vw, 520px"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#08090d] via-[#08090d]/85 to-transparent"
        />

        <div className="relative z-10 max-w-[340px]">
          <p className="text-[10px] font-semibold text-[#f21d4f] sm:text-sm">
            InvestoXpert
          </p>
          <h2
            id="event-popup-title"
            className="mt-2 text-[22px] font-extrabold uppercase leading-[0.98] tracking-tight text-white sm:text-[36px]"
          >
            Property
            <span className="block text-[#ed1748]">Expo 2026</span>
          </h2>
          <p
            id="event-popup-description"
            className="mt-3 max-w-[340px] text-[10px] leading-[1.4] text-white/90 sm:text-base"
          >
            Meet leading developers, explore exclusive projects, and get
            one-on-one guidance from our real estate experts.
          </p>
        </div>

        <button
          type="button"
          onClick={closeDialog}
          aria-label="Close event details"
          className="absolute right-3 top-3 z-10 flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-white bg-white/15 p-[3px] shadow transition-colors hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-4 sm:top-4 sm:h-14 sm:w-14"
        >
          <span className="flex h-full w-full items-center justify-center rounded-full bg-white text-gray-700">
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </span>
        </button>
      </div>

      <div className="grid gap-5 rounded-b-xl bg-white p-5 sm:grid-cols-[1fr_255px] sm:gap-4 sm:px-10 sm:py-[22px]">
        <div className="space-y-3.5 sm:space-y-5">
          <div className="flex items-start gap-3">
            <svg
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-black sm:h-6 sm:w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <rect x="3.5" y="5" width="17" height="15" rx="2" />
              <path d="M7.5 3v4M16.5 3v4M4 9.5h16M8 13h2m4 0h2M8 16h2" />
            </svg>
            <div>
              <p className="text-xs font-semibold leading-4 sm:text-base sm:leading-6">25 August 2026</p>
              <p className="mt-0.5 text-[10px] text-gray-500 sm:text-sm">Sunday</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <svg
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-black sm:h-6 sm:w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3.5 2" strokeLinecap="round" />
            </svg>
            <div>
              <p className="text-xs font-semibold leading-4 sm:text-base sm:leading-6">
                10:00 AM - 6:00 PM
              </p>
              <p className="mt-0.5 text-[10px] text-gray-500 sm:text-sm">IST</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <svg
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-black sm:h-6 sm:w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
              <circle cx="12" cy="10" r="2.2" />
            </svg>
            <div>
              <p className="text-xs font-semibold leading-4 sm:text-base sm:leading-6">Noida</p>
              <p className="mt-0.5 text-[10px] leading-[1.4] text-gray-500 sm:text-sm">
                3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar
                Pradesh 201305.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-3 sm:pt-8">
          <a
            href="#contact-faq"
            onClick={closeDialog}
            className="inline-flex min-h-9 items-center justify-center rounded bg-[#ed1748] px-4 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#c8143f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed1748] sm:min-h-[44px] sm:text-base"
          >
            Register Now
          </a>
          <button
            type="button"
            onClick={closeDialog}
            className="inline-flex min-h-9 items-center justify-center rounded bg-[#858585] px-4 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#6f6f6f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500 sm:min-h-[44px] sm:text-base"
          >
            Maybe Later
          </button>
        </div>
      </div>
    </dialog>
  );
}
