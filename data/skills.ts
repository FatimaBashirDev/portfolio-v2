// Skills shown in the Skills section.
// To add a skill: add its name to a group's `items` array — a badge appears
// automatically. To add a group: copy an existing object in `skillGroups`
// (shown as a card) or `skillRows` (shown as a full-width row), set a unique
// `icon` name, and add it to that array. Icons are drawn in
// components/Skills.tsx; reuse one of: "briefcase", "send", "bot", "code",
// "tools", "globe".

export type SkillGroup = {
  name: string;
  icon: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Business Development",
    icon: "briefcase",
    items: [
      "B2B BD",
      "Lead Generation",
      "Lead Qualification",
      "Prospecting",
      "Outbound Outreach",
      "Pitching",
      "Proposal Writing",
    ],
  },
  {
    name: "Outreach",
    icon: "send",
    items: [
      "Cold Email Sequences",
      "LinkedIn Outreach",
      "Follow-Up Management",
      "Scheduling Meetings",
      "Market Research",
    ],
  },
  {
    name: "AI & Automation",
    icon: "bot",
    items: ["n8n", "LLM APIs (Groq)", "Prompt Design"],
  },
  {
    name: "Development",
    icon: "code",
    items: ["Next.js", "Front-end Development", "Git", "GitHub"],
  },
];

export const skillRows: SkillGroup[] = [
  {
    name: "Tools",
    icon: "tools",
    items: [
      "LinkedIn",
      "Upwork",
      "Google Sheets",
      "Google Calendar",
      "Gmail",
      "PowerPoint",
      "Canva",
      "Figma",
    ],
  },
  {
    name: "Languages",
    icon: "globe",
    items: ["English (professional)", "Urdu"],
  },
];
