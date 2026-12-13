# Case Studies: AI Automation Projects
Fatima Bashir | n8n, Groq, Google Workspace

---

## Project 1: AI Lead Triage and Auto-Reply System for Dental Clinics
Slug: dental-lead-triage
Tag: AI Automation
Tools: n8n, Groq language models, Google Sheets, Google Calendar, Gmail

### The problem
Dental clinics get appointment requests, price questions, and complaints all day. Replies are slow, the front desk repeats the same answers, and an urgent complaint can get buried among routine messages.

### The solution
When a patient submits a form, an AI model labels the message as Booking, Price, Complaint, or Other. Each type gets its own reply, written in the patient's language, with strict rules: no prices, no medical advice, and no invented promises.

Every lead is saved to a Google Sheet with its type, reply, and status. For booking requests, the system reads the preferred time and creates a Google Calendar event when the time is clear. If the time is unclear, the lead is marked for review. Complaints and bookings alert the front desk by email. Complaints never get an automatic follow-up, because they need a person. A separate error workflow emails me the exact step that fails.

### Result
This is a working demo, not a live clinic. In my tests, every lead received a reply, a sheet row, and the right status without anyone touching it.

An estimate, not a measurement: at 20 leads a day and about 5 minutes per lead, this could save around 100 minutes of front desk time daily.

### Bugs I found by testing
1. **The classifier labeled almost every lead as Booking.** I had passed the preferred appointment time into the classifier, so any lead with a time looked like a booking.
   Fix: The classifier now sees only the patient's message.
2. **The AI invented a price.** A reply quoted a price range the clinic never gave, with the wrong currency.
   Fix: Every reply prompt now forbids any price, number, or currency and sends the patient to the reception team.
3. **A field name had a trailing space.** The AI never received the patient's message and wrote a generic reply.
   Fix: I corrected the reference and checked every reply step.
4. **The status step was too strict.** A stray full stop or capital letter sent a lead to the wrong status.
   Fix: The AI's output is now cleaned before the status is decided.

### What I learned
Give AI only the data it needs for its one job, and test it with messy, real messages.

---

## Project 2: AI Sales Follow-up System with Human Approval
Slug: sales-followup-approval
Tag: AI Automation
Tools: n8n, Groq language models, Google Sheets, Google Calendar, Gmail
Demo video: https://youtu.be/fW7bBblP4Sw

### The problem
Sales reps lose leads because follow-ups are late or forgotten, and writing a personal email for every lead takes time. Letting AI send emails on its own is risky, because it can say things that are not true.

### The solution
A sales lead enters through a form. AI reads the notes, scores the lead as Hot, Warm, or Cold, and writes a one-line reason that uses only facts from the notes. Then an email draft is prepared for that score. Hot leads get an AI-written draft that asks for a short call. Warm and Cold leads get fixed templates, because that is where the AI made things up.

Nothing is sent automatically. Before reaching my inbox, a safety check blocks emails with placeholders, fake URLs, or leftover formatting and marks them Needs Review in Google Sheets. Clean drafts arrive in my inbox with Approve and Decline buttons. Only after I approve does the email go to the lead. Approved leads get a follow-up date based on their score (Hot today, Warm in 7 days, Cold in 30 days) and a Google Calendar reminder. Declined drafts are marked Rejected and nothing is sent.

### Result
This is a working demo tested across 15+ sample leads covering Hot, Warm, Cold, and guardrail edge cases. Scores matched the notes in every test, each decision was saved with its reason and status (Email Sent, Rejected, or Needs Review) in Google Sheets, and every outbound email waited for human approval before anything was sent.

### Bugs I found by testing
1. **The AI replied as the lead instead of writing to the lead.** For Warm leads it treated my template as an email it had received, and answered with placeholders like [Sender's Name], a subject starting with Re:, and made-up meeting dates.
   Fix: Warm emails now use a fixed template and the AI is used only where it adds value.
2. **The AI invented claims and fake links.** In Cold emails it claimed I had been exploring online ordering for a cafe, and in a Hot test it invented a fake pricing link (https://example.com/pricing).
   Fix: Cold emails use a fixed, honest template, Hot prompts forbid links, and a regex safety guard catches any URL or bracket before approval.
3. **Internal notes leaked into the draft.** A template pasted the lead's notes into the email text.
   Fix: Lead notes are never included in the email.
4. **The AI promised results.** A Hot draft said we could get started right away.
   Fix: The prompt now forbids promises of speed or results.
5. **The score explanation added facts.** It called a lead urgent when the notes did not say so.
   Fix: The explanation prompt now uses only facts written in the notes.
6. **Inconsistent contact details and regex false positives.** Different drafts carried different signatures, and an early case-insensitive EST filter blocked normal words like requests and Best.
   Fix: The signature is standardized once, and the safety filter uses exact word boundaries (\bEST\b).

### What I learned
Use AI where it adds value, such as reading notes and scoring. Use fixed templates where AI can make things up. Always add deterministic guardrails and keep a human approval step before anything is sent.
