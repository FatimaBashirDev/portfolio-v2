import Reveal from "@/components/Reveal";

type SectionHeadingProps = {
  label: string;
  lead: string;
  rest: string;
  subtext?: string;
};

export default function SectionHeading({ label, lead, rest, subtext }: SectionHeadingProps) {
  return (
    <Reveal className="text-center">
      <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
        <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
        {label}
        <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
      </p>
      <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
        <span className="text-white">{lead}</span>{" "}
        <span className="text-accent">{rest}</span>
      </h2>
      {subtext && (
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">
          {subtext}
        </p>
      )}
    </Reveal>
  );
}
