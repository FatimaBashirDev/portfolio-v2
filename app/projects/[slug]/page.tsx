import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import CaseStudyImage from "@/components/CaseStudyImage";
import Reveal from "@/components/Reveal";
import { profile } from "@/data/profile";
import { projects, type ProjectTag } from "@/data/projects";

const tagPillStyles: Record<ProjectTag, string> = {
  "AI Automation": "border-[#2DD4BF]/40 bg-[#2DD4BF]/10 text-[#2DD4BF]",
  Sales: "border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#F59E0B]",
};

function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function generateStaticParams() {
  return projects
    .filter((project) => project.slug)
    .map((project) => ({ slug: project.slug as string }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project not found | Fatima Bashir" };
  }

  const title = `${project.caseStudy?.heading ?? project.title} | Fatima Bashir`;
  const description = project.description;
  const url = `${profile.siteUrl}/projects/${slug}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: "Fatima Bashir",
      type: "website",
      images: project.image ? [{ url: project.image, alt: title }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: project.image ? [project.image] : [],
    },
  };
}

function Paragraphs({ text }: { text: string }) {
  return (
    <div className="space-y-4">
      {text.split("\n\n").map((paragraph) => (
        <p key={paragraph} className="leading-relaxed text-muted">
          {paragraph}
        </p>
      ))}
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal>
      <section>
        <h2 className="mb-5 text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h2>
        {children}
      </section>
    </Reveal>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const heading = project.caseStudy?.heading ?? project.title;
  const projectsHref =
    profile.navLinks.find((link) => link.label === "Projects")?.href ?? "/#projects";
  const isExternal = project.link?.startsWith("http");
  const isVideoExternal = project.videoLink?.startsWith("http");

  return (
    <main className="relative overflow-hidden pb-24 pt-[72px]">
      <div className="bg-grid-lines absolute inset-0" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-0 size-[520px] -translate-x-1/2 rounded-full bg-accent/10 blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-4xl px-5 pt-10 sm:px-8 lg:pt-16">
        <Link
          href={projectsHref}
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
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
            <path d="M19 12H5m6-6-6 6 6 6" />
          </svg>
          Back to projects
        </Link>

        <span
          className={`mt-8 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide ${tagPillStyles[project.tag]}`}
        >
          <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
          {project.tag}
        </span>

        <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          {heading}
        </h1>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools used">
          {project.tools.map((tool) => (
            <li
              key={tool}
              className="rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-white/80"
            >
              {tool}
            </li>
          ))}
        </ul>

        {project.image && (
          <div className="mt-10">
            <CaseStudyImage src={project.image} alt={project.title} title={project.title} />
          </div>
        )}

        {(project.link || project.videoLink) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.link && (
              <a
                href={project.link}
                {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-white/[0.02] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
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
            {project.videoLink && (
              <a
                href={project.videoLink}
                {...(isVideoExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-btn-gradient px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:opacity-90"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
                  <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                </svg>
                {project.videoLabel ?? "Watch the demo video"}
              </a>
            )}
          </div>
        )}

        {project.caseStudy && (
          <div className="mt-16 space-y-14">
            <Section title="The problem">
              <Paragraphs text={project.caseStudy.problem} />
            </Section>

            <Section title="The solution">
              <Paragraphs text={project.caseStudy.solution} />
            </Section>

            <Section title="Result">
              <Paragraphs text={project.caseStudy.result} />
            </Section>

            <Section title="Bugs I found by testing">
              <ol className="space-y-4">
                {project.caseStudy.bugs.map((bug, index) => (
                  <li key={bug.title}>
                    <article className="flex gap-4 rounded-2xl border border-line bg-card p-6 transition duration-300 hover:border-accent/50 hover:shadow-[0_20px_60px_-15px_rgba(43,75,255,0.45)] sm:p-7">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-btn-gradient text-sm font-bold text-white shadow-lg shadow-accent/30">
                        {index + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold tracking-tight text-white">{bug.title}</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-muted">{bug.detail}</p>
                        <p className="mt-4 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm leading-relaxed text-white/90">
                          <span className="font-semibold text-accent">Fix: </span>
                          {bug.fix}
                        </p>
                      </div>
                    </article>
                  </li>
                ))}
              </ol>
            </Section>

            <Section title="What I learned">
              <div className="rounded-2xl border border-accent/30 bg-accent/10 p-6 sm:p-7">
                <Paragraphs text={project.caseStudy.lesson} />
              </div>
            </Section>
          </div>
        )}
      </div>
    </main>
  );
}
