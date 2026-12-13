"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type CaseStudyImageProps = {
  src: string;
  alt: string;
  title: string;
};

export default function CaseStudyImage({ src, alt, title }: CaseStudyImageProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line sm:aspect-[21/10]">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Click to enlarge image for ${title}`}
          className="group absolute inset-0 block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
        >
          <span className="absolute inset-0 block bg-[#0F0F14] p-4 transition-colors duration-300 group-hover:bg-[#14141D]">
            <span className="relative block h-full w-full">
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 90vw, 896px"
                className="object-contain"
              />
            </span>
          </span>
          <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-3 py-1.5 text-[11px] font-medium text-white opacity-0 backdrop-blur transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-3.5"
              aria-hidden="true"
            >
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            </svg>
            Click to enlarge
          </span>
        </button>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged image for ${title}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setOpen(false)}
        >
          <button
            autoFocus
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close image preview"
            className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/10 sm:right-6 sm:top-6"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="size-5"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
          <figure className="w-full max-w-6xl" onClick={(event) => event.stopPropagation()}>
            <div className="relative mx-auto h-[78vh] w-full">
              <Image src={src} alt={alt} fill priority sizes="90vw" className="object-contain" />
            </div>
            <figcaption className="mt-4 text-center text-sm text-white/75">{title}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
