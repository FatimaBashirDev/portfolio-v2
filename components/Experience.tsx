import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-24 lg:py-28">
      <div className="bg-grid-lines absolute inset-0" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-0 size-[520px] -translate-x-1/2 rounded-full bg-accent/10 blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading label="MY JOURNEY" lead="Work" rest="experience" />

        <div className="relative mx-auto mt-16 max-w-4xl">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-accent/70 via-accent/30 to-transparent md:left-7"
          />

          <div className="space-y-8">
            {experience.map((item, index) => (
              <Reveal key={`${item.role}-${item.company}`} className="relative pl-12 md:pl-20">
                <span
                  aria-hidden="true"
                  className="absolute left-3 top-8 z-10 size-4 rounded-full border-2 border-page bg-accent shadow-[0_0_12px_4px_rgba(43,75,255,0.55)] md:left-5"
                />
                <article className="rounded-2xl border border-line bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_20px_60px_-15px_rgba(43,75,255,0.45)] sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-white">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-accent">{item.company}</p>
                    </div>
                    <div className="flex flex-col items-start gap-2 sm:items-end">
                      <span className="text-sm text-muted">{item.period}</span>
                      {item.type && (
                        <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-accent">
                          {item.type}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-[15px] leading-relaxed text-muted"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[9px] size-1.5 shrink-0 rounded-full bg-accent"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-24">
          <Reveal className="text-center">
            <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Education
            </h3>
            <span
              aria-hidden="true"
              className="mx-auto mt-3 block h-1 w-12 rounded-full bg-btn-gradient"
            />
          </Reveal>

          <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2">
            {profile.education.map((item, index) => (
              <Reveal key={item.title} delay={index * 120} className="h-full">
                <article className="flex h-full gap-4 rounded-2xl border border-line bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_20px_60px_-15px_rgba(43,75,255,0.45)]">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-gradient-to-br from-accent/25 to-[#7B2FFF]/20 text-accent">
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
                      <path d="M2 9.5 12 4l10 5.5-10 5.5L2 9.5Z" />
                      <path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5" />
                      <path d="M22 9.5V15" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-base font-semibold tracking-tight text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-white/80">{item.institution}</p>
                    <p className="mt-1 text-sm text-muted">{item.period}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
