import { Fragment } from "react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/profile";

function StepArrow() {
  return (
    <div
      aria-hidden="true"
      className="flex shrink-0 items-center justify-center py-1 lg:mt-[92px] lg:w-7 lg:py-0 xl:mt-[104px]"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5 rotate-90 text-accent lg:rotate-0"
      >
        <path d="M4 12h15m-6-6 6 6-6 6" />
      </svg>
    </div>
  );
}

function DiamondStep({ step, index }: { step: string; index: number }) {
  return (
    <Reveal delay={index * 100} className={index % 2 === 1 ? "lg:mt-14" : "lg:mt-0"}>
      <div className="group relative flex size-[150px] items-center justify-center sm:size-[164px] lg:size-[132px] xl:size-[156px]">
        <div
          className="absolute inset-[12%] rotate-45 rounded-[20%] border border-dashed border-accent/50"
          aria-hidden="true"
        />
        <div
          className="absolute inset-[16%] rotate-45 rounded-[18%] border border-line bg-card transition duration-300 group-hover:border-accent/50 group-hover:shadow-[0_0_30px_rgba(43,75,255,0.35)]"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
          <span className="text-[11px] font-bold tracking-[0.2em] text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="mt-1 text-sm font-semibold leading-tight text-white xl:text-base">
            {step}
          </span>
        </div>
      </div>
    </Reveal>
  );
}

export default function WorkProcess() {
  return (
    <section id="process" className="relative overflow-hidden py-24 lg:py-28">
      <div className="bg-grid-lines absolute inset-0" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-1/2 size-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          label="HOW I WORK"
          lead="My"
          rest="work process"
          subtext={profile.processIntro}
        />

        <div className="mt-16 flex flex-col items-center lg:flex-row lg:items-start lg:justify-center">
          {profile.processSteps.map((step, index) => (
            <Fragment key={step}>
              <DiamondStep step={step} index={index} />
              {index < profile.processSteps.length - 1 && <StepArrow />}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
