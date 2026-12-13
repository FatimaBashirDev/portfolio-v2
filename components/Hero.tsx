import Image from "next/image";
import { profile } from "@/data/profile";

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2l1.8 7.2L21 11l-7.2 1.8L12 20l-1.8-7.2L3 11l7.2-1.8L12 2z" />
    </svg>
  );
}

function RotatingBadge({ text }: { text: string }) {
  return (
    <div
      className="absolute -bottom-6 -left-3 z-20 flex size-28 shrink-0 items-center justify-center rounded-full border border-line bg-card shadow-2xl shadow-black/50 sm:-left-7 sm:size-32"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full animate-spin-slow"
      >
        <defs>
          <path
            id="badge-circle"
            d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"
          />
        </defs>
        <text
          className="fill-muted text-[9.5px] font-semibold uppercase"
          letterSpacing="2"
        >
          <textPath href="#badge-circle" textLength="230">
            {text}
          </textPath>
        </text>
      </svg>
      <Sparkle className="size-7 text-accent" />
    </div>
  );
}

export default function Hero() {
  const { hero } = profile;

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-[72px] lg:flex lg:min-h-screen lg:items-center"
    >
      <div className="bg-grid-lines absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-40 left-1/4 size-[480px] rounded-full bg-accent/20 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="absolute -right-32 top-1/3 size-[420px] rounded-full bg-[#7B2FFF]/15 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 py-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-10 lg:py-10">
        <div className="animate-fade-up">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-card/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent sm:text-xs">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            {hero.label}
          </p>

          <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-accent to-[#7B2FFF] bg-clip-text text-transparent">
              {profile.name}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-xl font-medium leading-snug text-white/90 sm:text-2xl">
            {hero.highlight}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {hero.description}
          </p>

          <p className="mt-3 text-sm text-muted">{hero.availability}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={hero.primaryButton.href}
              className="inline-flex items-center gap-2 rounded-full bg-btn-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition hover:-translate-y-0.5 hover:opacity-90"
            >
              {hero.primaryButton.label}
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
              href={hero.secondaryButton.href}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
            >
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
                <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 21h16" />
              </svg>
              {hero.secondaryButton.label}
            </a>
          </div>
        </div>

        <div className="animate-fade-up [animation-delay:150ms]">
          <div className="relative mx-auto w-full max-w-[440px]">
            <div
              className="absolute inset-0 -z-0 translate-y-6 scale-110 rounded-full bg-accent/30 blur-[70px]"
              aria-hidden="true"
            />
            <div
              className="absolute -right-3 -top-4 z-0 size-20 rounded-full opacity-70 [background-image:repeating-linear-gradient(45deg,#2B4BFF_0,#2B4BFF_3px,transparent_3px,transparent_9px)] sm:-right-6 sm:-top-6 sm:size-24"
              aria-hidden="true"
            />
            <Sparkle className="absolute -left-5 top-8 z-0 size-7 text-accent sm:-left-8" />
            <Sparkle className="absolute -right-2 bottom-16 z-0 size-5 text-[#7B2FFF] sm:-right-4" />

            <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-card shadow-2xl shadow-black/60 lg:aspect-auto lg:h-[min(540px,calc(100vh-190px))]">
              <Image
                src={hero.photo}
                alt={`Portrait of ${profile.name}`}
                width={1000}
                height={1000}
                quality={90}
                priority
                sizes="(max-width: 640px) 90vw, 440px"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <RotatingBadge text={hero.badgeText} />
          </div>
        </div>
      </div>
    </section>
  );
}
