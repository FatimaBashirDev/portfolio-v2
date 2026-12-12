// Experience timeline entries, ordered NEWEST FIRST.
// To add a role: copy an existing object, update its fields, and paste it
// in the correct chronological position (newest at the top). The timeline
// card then appears automatically — no component changes needed.
// `type` is optional (e.g. "Part-time", "Remote"); omit it for no badge.

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  type?: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Front-end AI Engineering Intern",
    company: "FlyRank AI",
    period: "Jun 2026 to Aug 2026",
    type: "Remote",
    points: [
      "Developed and deployed a scalable AI-powered front-end app (July 2026 cohort)",
      "Used AI-assisted workflows and modern digital tools to deliver on schedule",
    ],
  },
  {
    role: "Junior Sales Executive (Business Development)",
    company: "Softnixt Solutions",
    period: "Nov 2025 to Jun 2026",
    type: "Part-time",
    points: [
      "Qualified leads and ran cold outreach for international clients",
      "Built cold email sequences for clinic clients in five countries",
      "Worked with n8n lead generation workflows and managed follow-ups",
      "Wrote proposals and optimized Upwork profile visibility",
      "Raised tooling problems (API credits, automated follow-ups) with the CEO, each with a proposed solution",
    ],
  },
  {
    role: "Lab Session Presenter",
    company: "National Textile University",
    period: "2026",
    points: [
      "Delivered live lab lectures on Linux, Bash and Perl scripting to 5th semester students",
    ],
  },
];
