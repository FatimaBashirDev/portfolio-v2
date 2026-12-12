import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { skillGroups, skillRows, type SkillGroup } from "@/data/skills";

const icons: Record<string, ReactNode> = {
  briefcase: (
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
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
    </svg>
  ),
  send: (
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
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4Z" />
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
  code: (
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
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
    </svg>
  ),
  tools: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="size-6"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  ),
  globe: (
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
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z" />
    </svg>
  ),
};

function IconTile({ icon }: { icon: string }) {
  return (
    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-gradient-to-br from-accent/25 to-[#7B2FFF]/20 text-accent">
      {icons[icon]}
    </div>
  );
}

function SkillBadges({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="cursor-default rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-[13px] font-medium text-white/80 transition duration-300 hover:border-accent/60 hover:bg-accent/10 hover:text-white hover:shadow-[0_0_16px_rgba(43,75,255,0.45)]"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function SkillCard({ group }: { group: SkillGroup }) {
  return (
    <article className="h-full rounded-2xl border border-line bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_20px_60px_-15px_rgba(43,75,255,0.45)]">
      <div className="flex items-center gap-4">
        <IconTile icon={group.icon} />
        <h3 className="text-lg font-semibold tracking-tight text-white">{group.name}</h3>
      </div>
      <div className="mt-6">
        <SkillBadges items={group.items} />
      </div>
    </article>
  );
}

function SkillRow({ group }: { group: SkillGroup }) {
  return (
    <article className="flex flex-col gap-5 rounded-2xl border border-line bg-card p-7 transition duration-300 hover:border-accent/50 hover:shadow-[0_20px_60px_-15px_rgba(43,75,255,0.45)] sm:flex-row sm:items-center">
      <div className="flex items-center gap-4 sm:w-52 sm:shrink-0">
        <IconTile icon={group.icon} />
        <h3 className="text-lg font-semibold tracking-tight text-white">{group.name}</h3>
      </div>
      <SkillBadges items={group.items} />
    </article>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 lg:py-28">
      <div className="bg-grid-lines absolute inset-0" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-0 size-[520px] -translate-x-1/2 rounded-full bg-accent/10 blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading label="MY TOOLKIT" lead="Skills &" rest="tools" />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.name} delay={index * 100} className="h-full">
              <SkillCard group={group} />
            </Reveal>
          ))}
        </div>

        <div className="mt-6 space-y-6">
          {skillRows.map((group, index) => (
            <Reveal key={group.name} delay={index * 100}>
              <SkillRow group={group} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
