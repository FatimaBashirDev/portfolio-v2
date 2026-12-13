import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { outreachItems } from "@/data/outreach";

const icons: Record<string, ReactNode> = {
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
  target: (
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
  file: (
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
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </svg>
  ),
};

export default function Outreach() {
  return (
    <section id="outreach" className="relative overflow-hidden py-24 lg:py-28">
      <div className="bg-grid-lines absolute inset-0" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-0 size-[520px] -translate-x-1/2 rounded-full bg-accent/10 blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading label="WHAT I'VE DONE" lead="Outreach" rest="and sales work" />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {outreachItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 120} className="h-full">
              <article className="h-full rounded-2xl border border-line bg-card p-7 transition duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_20px_60px_-15px_rgba(43,75,255,0.45)]">
                <div className="flex size-12 items-center justify-center rounded-xl border border-accent/30 bg-gradient-to-br from-accent/25 to-[#7B2FFF]/20 text-accent">
                  {icons[item.icon]}
                </div>
                <h3 className="mt-6 text-lg font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
