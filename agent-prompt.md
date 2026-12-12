Build a brand new portfolio website from scratch (ignore any old project). Stack: Next.js (App Router), TypeScript, Tailwind CSS. Dark mode only.

FIRST: read content.md (all text content) and look at the screenshots in the /reference folder. Copy the layout style, spacing, hero composition, section structure, card style and footer from those screenshots.

DESIGN
- Near-black UI. Font: Space Grotesk (next/font/google).
- Colors: page background #0B0B0E, cards #121216 with 1px border #1E1E26, headings #FFFFFF, body text #8A8F9C, accent blue #2B4BFF, button gradient from #3B3BFF to #7B2FFF (rounded-full buttons).
- Tag colors: "AI Automation" #2DD4BF, "Sales" #F59E0B.
- Section headings are two-tone (first word white, rest accent blue) with a small uppercase letter-spaced label above (e.g. "PORTFOLIOS").
- Very subtle vertical grid-line background, soft glows, rounded-2xl cards that lift with a blue glow on hover, smooth fade-in on scroll.
- Hero: left text, right profile photo (/public/images/profile.png) with a small circular rotating text badge.
- Specialities: 3 small icon cards. Work process: zigzag diamond shapes with arrows. Projects: image-style cards with tag, title, description, tool badges and a link button. Then a CTA banner and a footer.
- Do NOT show phone number or address anywhere.

ARCHITECTURE (very important)
All content must come from data files so I never edit components to add content:
- data/profile.ts (name, hero text, links, email, specialities, process steps)
- data/projects.ts: array of {title, tag: "AI Automation" | "Sales", description, tools[], image?, link?}
- data/experience.ts
The Projects section maps over projects.ts and has filter tabs: All / AI Automation / Sales. Adding one object to projects.ts must create a new card automatically, with the tabs working without any code change. If a project has no image, show a clean gradient placeholder with the tag icon.
Add a README.md that explains in simple steps how to add a new project card.

SECTIONS
Navbar (Home, Specialities, Projects, Experience, Contact), Hero, Specialities, Work process, Projects with filter tabs, Experience timeline, Skills badges, CTA banner, Footer. Fully responsive, mobile first. Smooth scroll navigation.

WORKFLOW
Work one section at a time. Start with project setup + navbar + hero only. After each section, tell me to run `npm run dev` and wait for my approval before moving to the next one. Do not invent any facts or metrics beyond content.md.
