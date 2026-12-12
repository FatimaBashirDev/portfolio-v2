import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/profile";

const icons: Record<string, ReactNode> = {
  lead: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="size-6"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  mail: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-6"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  ),
  bot: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-6"
      aria-hidden="true"
    >
      <path d="M12 8V4m0 0a1.5 1.5 0 1 0 .01 0" fill="currentColor" stroke="none" />
      <rect x="4" y="8" width="16" height="12" rx="3" />
      <circle cx="9" cy="13.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="13.5" r="1" fill="currentColor" stroke="none" />
      <path d="M9.5 17h5" />
    </svg>
  ),
};

export default function Specialities() {
  return (
    <section id="specialities" className="relative overflow-hidden py-24 lg:py-28">
      <div className="bg-grid-lines absolute inset-0" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-0 size-[420px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading label="WHAT I DO" lead="My" rest="specialities" />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {profile.specialities.map((item, index) => (
            <Reveal key={item.title} delay={index * 120} className="h-full">
              <article className="h-full rounded-2xl border border-line bg-card p-7 transition duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_20px_60px_-15px_rgba(43,75,255,0.45)]">
                <div className="flex size-12 items-center justify-center rounded-xl border border-accent/30 bg-gradient-to-br from-accent/25 to-[#7B2FFF]/20 text-accent">
                  {icons[item.icon]}
                </div>
                <h3 className="mt-6 text-lg font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
