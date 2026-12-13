export const profile = {
  name: "Fatima Bashir",
  role: "B2B Business Development & AI Automation",
  email: "fatihere75@gmail.com",
  siteUrl: "https://portfolio-v2-one-inky-28.vercel.app",
  links: {
    linkedin: "https://linkedin.com/in/fatima-bashir-b9a538346",
    github: "https://github.com/FatimaBashirDev",
    cv: "/cv.pdf",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Specialities", href: "/#specialities" },
    { label: "Projects", href: "/#projects" },
    { label: "Outreach", href: "/#outreach" },
    { label: "Experience", href: "/#experience" },
    { label: "Contact", href: "/#contact" },
  ],
  hero: {
    label: "B2B BUSINESS DEVELOPMENT & AI AUTOMATION",
    headline: "Hi, I'm Fatima Bashir",
    highlight:
      "I build AI automation workflows and run B2B outreach.",
    description:
      "B2B business development professional and BS Software Engineering student. I generate and qualify leads, write cold email and LinkedIn outreach, and build n8n + LLM workflows that automate lead handling.",
    availability: "Open to remote part-time sales, SDR and AI automation work.",
    badgeText: "AI + SALES • n8n • LEAD GEN •",
    photo: "/images/profile.jpeg",
    primaryButton: { label: "View Projects", href: "/#projects" },
    secondaryButton: { label: "Download CV", href: "/cv.pdf" },
  },
  specialities: [
    {
      icon: "lead",
      title: "Lead Generation",
      description:
        "Researching, qualifying and prospecting B2B leads through LinkedIn, Upwork and direct outreach.",
    },
    {
      icon: "mail",
      title: "Cold Email & LinkedIn Outreach",
      description:
        "Multi-step email sequences with dynamic variables, plus consistent follow-up management.",
    },
    {
      icon: "bot",
      title: "AI Automation",
      description:
        "n8n workflows and LLM APIs (Groq) that classify, reply to and track leads automatically.",
    },
  ] as const,
  processSteps: [
    "Research",
    "Qualify",
    "Outreach",
    "Follow-up",
    "Book meeting",
    "Automate",
  ] as const,
  processIntro: "How each lead moves from first research to a booked meeting.",
  education: [
    {
      title: "BS Software Engineering",
      institution: "National Textile University",
      period: "2025 to 2027 (expected)",
    },
    {
      title: "Intermediate Pre-Engineering",
      institution: "Punjab Group of Colleges",
      period: "2021 to 2023",
    },
  ] as const,
  cta: {
    heading: "Have a lead process to automate?",
    text: "Open to remote part-time work in sales development and AI automation. If your team replies to leads manually, I would like to hear how it works today.",
    buttonLabel: "Contact Now",
  },
  footerBio:
    "B2B business development professional building AI automation workflows and running B2B outreach.",
  footer: {
    location: "Faisalabad, Pakistan",
    quickLinksTitle: "Quick links",
    resourcesTitle: "Resources",
    contactTitle: "Contact",
    resources: [
      { label: "Download CV", href: "/cv.pdf", download: true },
      { label: "Portfolio", href: "/#projects", download: false },
    ],
    copyright: "© 2026 Fatima Bashir. All rights reserved.",
  },
} as const;

export const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=Hello%20Fatima`;

export type Profile = typeof profile;
