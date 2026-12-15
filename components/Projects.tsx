"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { projects, type Project, type ProjectTag } from "@/data/projects";

const tagPillStyles: Record<ProjectTag, string> = {
  "AI Automation": "border-[#2DD4BF]/40 bg-[#2DD4BF]/10 text-[#2DD4BF]",
  Sales: "border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#F59E0B]",
};

const tagPlaceholderStyles: Record<ProjectTag, string> = {
  "AI Automation": "from-[#2DD4BF]/30 via-[#14141C] to-[#2B4BFF]/25 text-[#2DD4BF]",
  Sales: "from-[#F59E0B]/30 via-[#14141C] to-[#7B2FFF]/20 text-[#F59E0B]",
};

const tagIcons: Record<ProjectTag, ReactNode> = {
  "AI Automation": (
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
      <path d="M12 8V4m0 0a1.5 1.5 0 1 0 .01 0" fill="currentColor" stroke="none" />
      <rect x="4" y="8" width="16" height="12" rx="3" />
      <circle cx="9" cy="13.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="13.5" r="1" fill="currentColor" stroke="none" />
      <path d="M9.5 17h5" />
    </svg>
  ),
  Sales: (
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
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </svg>
  ),
};

function ProjectCard({
  project,
  index,
  onEnlarge,
}: {
  project: Project;
  index: number;
  onEnlarge?: () => void;
}) {
  const isExternal = project.link?.startsWith("http");
  const isVideoExternal = project.videoLink?.startsWith("http");

  return (
    <article
      style={{ animationDelay: `${index * 80}ms` }}
      className="flex h-full animate-fade-up flex-col overflow-hidden rounded-2xl border border-line bg-card transition duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_20px_60px_-15px_rgba(43,75,255,0.45)]"
    >
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden border-b border-line">
        {project.image ? (
          <button
            type="button"
            onClick={onEnlarge}
            aria-label={`Click to enlarge image for ${project.title}`}
            className="group absolute inset-0 block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
          >
            <span className="absolute inset-0 block bg-[#0F0F14] p-4 transition-colors duration-300 group-hover:bg-[#14141D]">
              <span className="relative block h-full w-full">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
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
        ) : (
          <div
            className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${tagPlaceholderStyles[project.tag]}`}
          >
            <div className="bg-grid-lines absolute inset-0" aria-hidden="true" />
            <div className="relative flex size-16 items-center justify-center rounded-full border border-white/10 bg-white/5">
              {tagIcons[project.tag]}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span
          className={`inline-flex items-center gap-1.5 self-start rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide ${tagPillStyles[project.tag]}`}
        >
          <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
          {project.tag}
        </span>

        <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-white">
          {project.title}
        </h3>

        <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mt-auto pt-5">
          <ul className="flex flex-wrap gap-2" aria-label="Tools used">
            {project.tools.map((tool) => (
              <li
                key={tool}
                className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-white/70"
              >
                {tool}
              </li>
            ))}
          </ul>

          {(project.link || project.videoLink || (project.caseStudy && project.slug)) && (
            <div className="mt-5 flex flex-wrap gap-3">
              {project.link && (
                <a
                  href={project.link}
                  {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-white/[0.02] px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
                >
                  {project.linkLabel ?? "View case study"}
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
              )}
              {project.caseStudy && project.slug && (
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-white/[0.02] px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
                >
                  Read the case study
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
                </Link>
              )}
              {project.videoLink && (
                <a
                  href={project.videoLink}
                  {...(isVideoExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-btn-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:opacity-90"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-4"
                    aria-hidden="true"
                  >
                    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                  </svg>
                  {project.videoLabel ?? "Watch the demo video"}
                </a>
              )}
            </div>
          )}

          {project.demoNote && (
            <p className="mt-3 text-xs leading-relaxed text-muted">{project.demoNote}</p>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const tabs = ["All", ...Array.from(new Set(projects.map((project) => project.tag)))];
  const [activeTab, setActiveTab] = useState<string>("All");
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    if (!lightboxImage) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxImage(null);
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [lightboxImage]);

  const effectiveTab = tabs.includes(activeTab) ? activeTab : "All";

  const filteredProjects =
    effectiveTab === "All"
      ? projects
      : projects.filter((project) => project.tag === effectiveTab);

  return (
    <section id="projects" className="relative overflow-hidden py-24 lg:py-28">
      <div className="bg-grid-lines absolute inset-0" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-0 size-[520px] -translate-x-1/2 rounded-full bg-accent/10 blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading label="PORTFOLIOS" lead="My" rest="completed projects" />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {tabs.map((tab) => {
            const isActive = tab === effectiveTab;
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition duration-300 ${
                  isActive
                    ? "bg-btn-gradient text-white shadow-lg shadow-accent/30"
                    : "border border-line bg-card text-muted hover:border-accent/50 hover:text-white"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {filteredProjects.length > 0 ? (
          <div
            key={effectiveTab}
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                onEnlarge={() => {
                  if (project.image) {
                    setLightboxImage({ src: project.image, title: project.title });
                  }
                }}
              />
            ))}
          </div>
        ) : (
          <p className="mt-10 text-center text-sm text-muted">
            No projects in this category yet.
          </p>
        )}
      </div>

      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged image for ${lightboxImage.title}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setLightboxImage(null)}
        >
          <button
            autoFocus
            type="button"
            onClick={() => setLightboxImage(null)}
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
          <figure
            className="w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative mx-auto h-[78vh] w-full">
              <Image
                src={lightboxImage.src}
                alt={lightboxImage.title}
                fill
                priority
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-4 text-center text-sm text-white/75">
              {lightboxImage.title}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
