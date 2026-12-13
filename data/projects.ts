// ─────────────────────────────────────────────────────────────────────────────
// HOW TO ADD A NEW PROJECT (copy-paste template)
// ─────────────────────────────────────────────────────────────────────────────
// 1. Copy the template object below.
// 2. Paste it into the `projects` array at the end, before the closing `];`.
// 3. Change the values and save. The card + filter tabs update automatically.
//    Tabs with no projects are hidden automatically.
//
// {
//   title: "My New Project",
//   slug: "my-new-project", // optional: needed for a case study page
//   tag: "AI Automation", // must be "AI Automation" or "Sales"
//   description: "One or two sentences about the project.",
//   tools: ["n8n", "Gmail"],
//   image: "/images/my-project.png", // optional: omit for a gradient placeholder
//   link: "https://example.com", // optional: omit for no button
//   linkLabel: "Try live demo", // optional: defaults to "View case study"
//   videoLink: "https://youtu.be/…", // optional: shows a second outlined button
//   videoLabel: "Watch the demo video", // optional: defaults to "Watch the demo video"
//   demoNote: "Demo only. …", // optional: small muted note under the buttons
//   caseStudy: { // optional: shows a "Read the case study" button + /projects/[slug] page
//     heading: "My New Project, Full Title", // optional: page heading (defaults to title)
//     problem: "...",
//     solution: "...",
//     result: "...",
//     bugs: [{ title: "...", detail: "...", fix: "..." }],
//     lesson: "...",
//   },
// },
// ─────────────────────────────────────────────────────────────────────────────

export type ProjectTag = "AI Automation" | "Sales";

export type CaseStudyBug = {
  title: string;
  detail: string;
  fix: string;
};

export type CaseStudy = {
  heading?: string;
  problem: string;
  solution: string;
  result: string;
  bugs: CaseStudyBug[];
  lesson: string;
};

export type Project = {
  title: string;
  slug?: string;
  tag: ProjectTag;
  description: string;
  tools: string[];
  image?: string;
  link?: string;
  linkLabel?: string;
  videoLink?: string;
  videoLabel?: string;
  demoNote?: string;
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    title: "AI Lead Triage & Auto-Reply System for Dental Clinics",
    slug: "dental-lead-triage",
    tag: "AI Automation",
    description:
      "A workflow that classifies each patient message as Booking, Price, Complaint or Other, replies in the patient's language, saves the lead to Google Sheets, creates calendar events and alerts staff by email.",
    tools: ["n8n", "Groq", "Google Sheets", "Google Calendar", "Gmail"],
    image: "/images/dental-workflow.png",
    link: "https://fatimabashir.app.n8n.cloud/form/f9ebed18-9dd6-4cf3-9be0-494db30f1bc4",
    linkLabel: "Try live demo",
    videoLink: "https://youtu.be/KveNGL3tC2o",
    videoLabel: "Watch the demo video",
    demoNote: "Demo only. Please do not enter real names or medical details.",
    caseStudy: {
      heading: "AI Lead Triage and Auto-Reply System for Dental Clinics",
      problem:
        "Dental clinics get appointment requests, price questions, and complaints all day. Replies are slow, the front desk repeats the same answers, and an urgent complaint can get buried among routine messages.",
      solution:
        "When a patient submits a form, an AI model labels the message as Booking, Price, Complaint, or Other. Each type gets its own reply, written in the patient's language, with strict rules: no prices, no medical advice, and no invented promises.\n\nEvery lead is saved to a Google Sheet with its type, reply, and status. For booking requests, the system reads the preferred time and creates a Google Calendar event when the time is clear. If the time is unclear, the lead is marked for review. Complaints and bookings alert the front desk by email. Complaints never get an automatic follow-up, because they need a person. A separate error workflow emails me the exact step that fails.",
      result:
        "This is a working demo, not a live clinic. In my tests, every lead received a reply, a sheet row, and the right status without anyone touching it.\n\nAn estimate, not a measurement: at 20 leads a day and about 5 minutes per lead, this could save around 100 minutes of front desk time daily.",
      bugs: [
        {
          title: "The classifier labeled almost every lead as Booking.",
          detail:
            "I had passed the preferred appointment time into the classifier, so any lead with a time looked like a booking.",
          fix: "The classifier now sees only the patient's message.",
        },
        {
          title: "The AI invented a price.",
          detail:
            "A reply quoted a price range the clinic never gave, with the wrong currency.",
          fix: "Every reply prompt now forbids any price, number, or currency and sends the patient to the reception team.",
        },
        {
          title: "A field name had a trailing space.",
          detail:
            "The AI never received the patient's message and wrote a generic reply.",
          fix: "I corrected the reference and checked every reply step.",
        },
        {
          title: "The status step was too strict.",
          detail:
            "A stray full stop or capital letter sent a lead to the wrong status.",
          fix: "The AI's output is now cleaned before the status is decided.",
        },
      ],
      lesson:
        "Give AI only the data it needs for its one job, and test it with messy, real messages.",
    },
  },
  {
    title: "AI Sales Follow-up System",
    slug: "sales-followup-approval",
    tag: "AI Automation",
    description:
      "A workflow that scores each sales lead as Hot, Warm or Cold and drafts a follow-up email. Nothing is sent until I approve it.",
    tools: ["n8n", "Groq", "Google Sheets", "Google Calendar", "Gmail"],
    image: "/images/followup-workflow.png",
    link: "https://fatimabashir.app.n8n.cloud/form/60eb73b5-b371-46fa-bf80-78add4baea2b",
    linkLabel: "Try live demo",
    demoNote: "Demo only. Please use sample data, not real contact details.",
    videoLink: "https://youtu.be/fW7bBblP4Sw",
    videoLabel: "Watch the demo video",
    caseStudy: {
      heading: "AI Sales Follow-up System with Human Approval",
      problem:
        "Sales reps lose leads because follow-ups are late or forgotten, and writing a personal email for every lead takes time. Letting AI send emails on its own is risky, because it can say things that are not true.",
      solution:
        "A sales lead enters through a form. AI reads the notes, scores the lead as Hot, Warm, or Cold, and writes a one-line reason that uses only facts from the notes. Then an email draft is prepared for that score. Hot leads get an AI-written draft that asks for a short call. Warm and Cold leads get fixed templates, because that is where the AI made things up.\n\nNothing is sent automatically. Before reaching my inbox, a safety check blocks emails with placeholders, fake URLs, or leftover formatting and marks them Needs Review in Google Sheets. Clean drafts arrive in my inbox with Approve and Decline buttons. Only after I approve does the email go to the lead. Approved leads get a follow-up date based on their score (Hot today, Warm in 7 days, Cold in 30 days) and a Google Calendar reminder. Declined drafts are marked Rejected and nothing is sent.",
      result:
        "This is a working demo tested across 15+ sample leads covering Hot, Warm, Cold, and guardrail edge cases. Scores matched the notes in every test, each decision was saved with its reason and status (Email Sent, Rejected, or Needs Review) in Google Sheets, and every outbound email waited for human approval before anything was sent.",
      bugs: [
        {
          title: "The AI replied as the lead instead of writing to the lead.",
          detail:
            "For Warm leads it treated my template as an email it had received, and answered with placeholders like [Sender's Name], a subject starting with Re:, and made-up meeting dates.",
          fix: "Warm emails now use a fixed template and the AI is used only where it adds value.",
        },
        {
          title: "The AI invented claims and fake links.",
          detail:
            "In Cold emails it claimed I had been exploring online ordering for a cafe, and in a Hot test it invented a fake pricing link (https://example.com/pricing).",
          fix: "Cold emails use a fixed, honest template, Hot prompts forbid links, and a regex safety guard catches any URL or bracket before approval.",
        },
        {
          title: "Internal notes leaked into the draft.",
          detail: "A template pasted the lead's notes into the email text.",
          fix: "Lead notes are never included in the email.",
        },
        {
          title: "The AI promised results.",
          detail: "A Hot draft said we could get started right away.",
          fix: "The prompt now forbids promises of speed or results.",
        },
        {
          title: "The score explanation added facts.",
          detail: "It called a lead urgent when the notes did not say so.",
          fix: "The explanation prompt now uses only facts written in the notes.",
        },
        {
          title: "Inconsistent contact details and regex false positives.",
          detail:
            "Different drafts carried different signatures, and an early case-insensitive EST filter blocked normal words like requests and Best.",
          fix: "The signature is standardized once, and the safety filter uses exact word boundaries (\\bEST\\b).",
        },
      ],
      lesson:
        "Use AI where it adds value, such as reading notes and scoring. Use fixed templates where AI can make things up. Always add deterministic guardrails and keep a human approval step before anything is sent.",
    },
  },
];
