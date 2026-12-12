// ─────────────────────────────────────────────────────────────────────────────
// HOW TO ADD A NEW PROJECT (copy-paste template)
// ─────────────────────────────────────────────────────────────────────────────
// 1. Copy the template object below.
// 2. Paste it into the `projects` array at the end, before the closing `];`.
// 3. Change the values and save. The card + filter tabs update automatically.
//
// {
//   title: "My New Project",
//   tag: "AI Automation", // must be "AI Automation" or "Sales"
//   description: "One or two sentences about the project.",
//   tools: ["n8n", "Gmail"],
//   image: "/images/my-project.png", // optional: omit for a gradient placeholder
//   link: "https://example.com", // optional: omit for no button
//   linkLabel: "Try live demo", // optional: defaults to "View case study"
// },
// ─────────────────────────────────────────────────────────────────────────────

export type ProjectTag = "AI Automation" | "Sales";

export type Project = {
  title: string;
  tag: ProjectTag;
  description: string;
  tools: string[];
  image?: string;
  link?: string;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    title: "AI Lead Triage & Auto-Reply System for Dental Clinics",
    tag: "AI Automation",
    description:
      "A workflow that classifies each patient message as Booking, Price, Complaint or Other, replies in the patient's language, saves the lead to Google Sheets, creates calendar events and alerts staff by email.",
    tools: ["n8n", "Groq", "Google Sheets", "Google Calendar", "Gmail"],
    image: "/images/dental-workflow.png",
    link: "https://fatimabashir.app.n8n.cloud/form/f9ebed18-9dd6-4cf3-9be0-494db30f1bc4",
    linkLabel: "Try live demo",
  },
  {
    title: "Cold Email Sequences for International Clinics",
    tag: "Sales",
    description:
      "Built three-email sequences with dynamic variables for clinic clients across Australia, New Zealand, Ireland, South Africa and the UAE, pitching website development and SEO services.",
    tools: ["Cold email", "Prospect research", "Follow-up management"],
  },
  {
    title: "Lead Research & Qualification Process",
    tag: "Sales",
    description:
      "Identified and qualified leads through online research, LinkedIn, Upwork and direct outreach, targeting international clients in different markets.",
    tools: ["LinkedIn", "Upwork", "Google Sheets"],
  },
  {
    title: "Proposal Writing & Upwork Profile Optimization",
    tag: "Sales",
    description:
      "Wrote professional proposals and optimized profile visibility on Upwork, while keeping clients informed and bridging technical requirements and business solutions.",
    tools: ["Upwork", "Proposals", "Client communication"],
  },
];
