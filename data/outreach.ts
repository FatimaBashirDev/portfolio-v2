// Outreach & sales work cards shown after the Projects section.
// To add a card: copy an existing object, update `title`, `description`
// and `icon`, and paste it into the array — the card appears automatically.
// Icons are drawn in components/Outreach.tsx; reuse one of:
// "mail", "target", "file".

export type OutreachItem = {
  title: string;
  description: string;
  icon: string;
};

export const outreachItems: OutreachItem[] = [
  {
    title: "Cold Email Sequences for International Clinics",
    icon: "mail",
    description:
      "Wrote three-email sequences with dynamic variables for clinic businesses in Australia, New Zealand, Ireland, South Africa and the UAE, pitching website development and SEO services.",
  },
  {
    title: "Lead Research and Qualification",
    icon: "target",
    description:
      "Researched and qualified leads through LinkedIn, Upwork and direct outreach.",
  },
  {
    title: "Proposals and Upwork Profile",
    icon: "file",
    description:
      "Wrote proposals and improved Upwork profile visibility, while keeping clients informed and translating technical requirements into business terms.",
  },
];
