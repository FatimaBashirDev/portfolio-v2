# Fatima Bashir — Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS. Dark mode only.

All site content lives in data files — you should never need to edit a
component just to add or change content:

| File | What goes there |
| --- | --- |
| `data/profile.ts` | Name, hero text, email, links, specialities, work-process steps, education, skills, CTA |
| `data/projects.ts` | Project cards |
| `data/experience.ts` | Experience timeline |

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

## How to add a new project in 1 minute

You only need to edit **one file**: `data/projects.ts`. No component changes.

1. Open `data/projects.ts` — a copy-paste template is commented at the top of the file.
2. Paste a new object at the end of the `projects` array (before the closing `];`).
3. Fill in the fields:

```ts
{
  title: "My New Project",                 // card heading
  tag: "Sales",                             // "AI Automation" or "Sales"
  description: "What this project is about.",
  tools: ["LinkedIn", "Google Sheets"],     // shown as small badges
  image: "/images/my-project.png",          // optional — see notes
  link: "https://example.com",              // optional — omit for no button
  linkLabel: "Try live demo",               // optional — default "View case study"
},
```

4. Save the file. The new card appears automatically.

Notes:

- **Filter tabs update themselves.** The tabs (`All / AI Automation / Sales`)
  are built from the `tag` values in `projects.ts`, so new cards are grouped
  correctly with no code changes. Spell `tag` exactly `"AI Automation"` or
  `"Sales"`.
- **Image is optional.** Omit `image` and the card shows a gradient
  placeholder with an icon for its tag. To use a real image, put the file in
  `public/images/` and set `image: "/images/your-file.png"`. Wide images
  are shown in full with `object-contain` on a dark background — never cropped.
- **Link is optional.** Omit `link` and the card shows no button (and no empty
  gap). `linkLabel` changes the button text; without it, the button reads
  "View case study".
- Do not add phone numbers, home addresses, or metrics that are not in
  `content.md`.

## Editing other content

- Hero text, buttons, specialities, process steps, skills, education and
  the CTA banner: edit `data/profile.ts`.
- Jobs on the Experience timeline: edit `data/experience.ts` — copy an
  existing entry and update `role`, `company`, `period`, `type` and
  `points`.
