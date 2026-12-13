import Reveal from "@/components/Reveal";
import { gmailComposeUrl, profile } from "@/data/profile";

export default function CtaBanner() {
  const { cta } = profile;

  return (
    <section id="contact" className="relative pb-24 lg:pb-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-r from-[#2B4BFF]/25 via-card to-[#7B2FFF]/20 px-6 py-10 sm:px-10 sm:py-12 lg:px-12">
            <div
              className="absolute -left-20 -top-20 size-64 rounded-full bg-accent/30 blur-[80px]"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-24 -right-16 size-64 rounded-full bg-[#7B2FFF]/25 blur-[80px]"
              aria-hidden="true"
            />

            <div className="relative flex flex-col items-center gap-8 text-center lg:flex-row lg:gap-10 lg:text-left">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-btn-gradient text-white shadow-lg shadow-accent/40">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-8"
                  aria-hidden="true"
                >
                  <path d="M22 2 11 13" />
                  <path d="M22 2 15 22l-4-9-9-4Z" />
                </svg>
              </div>

              <div className="flex-1">
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {cta.heading}
                </h2>
                <p className="mx-auto mt-3 max-w-xl leading-relaxed text-muted lg:mx-0">
                  {cta.text}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center justify-center gap-3 lg:justify-start">
                <a
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-btn-gradient px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition hover:-translate-y-0.5 hover:opacity-90"
                >
                  {cta.buttonLabel}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-4"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.02] px-8 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
