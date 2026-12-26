# RateClinic: business and product plan

**Goal:** Test demand for a lightweight, multilingual rate-card tool for Indian clinics/hospitals/labs, starting with Pune and a ₹0 prototype. This is a business hypothesis, not legal advice or guaranteed income.

## Why now
The Maharashtra Public Health Department circular of 16 October 2026 directs establishments covered by the existing Nursing Homes Registration Act to prominently display rates in Marathi and English and update them when charges change. The legislature's December 2026 Clinical Establishments Bill proposes a wider set of establishments and website publication in Marathi, Hindi and English. Its commencement and detailed rules are not verified as of 26 December. The Joint Committee describes online disclosure for establishments that already maintain websites; do not present an independent website as universally mandatory. The actual legal obligation belongs to the healthcare establishment; the Medical Council's KYD credential QR is a separate official service.

Sources: [official October GR](https://gr.maharashtra.gov.in/gr/202610161056253317/mr), [December Bill and Joint Committee materials](https://prsindia.org/bills/states/the-maharashtra-clinical-establishments-registration-and-regulation-bill-2026). Confirm official commencement, category standards, display formats and any subsequent circular before selling compliance services.

## Customer validation
- Start with 10 businesses: 4 independent clinics, 4 small registered hospitals/nursing homes, 2 diagnostic labs.
- Ask how rates are currently maintained; changes per month; who approves translations and fees; where rate cards are printed; whether they already have a website/IT vendor. Don't promise compliance.
- Show patient page, printed multilingual rate sheet and a locally simulated WhatsApp update. Ask for willingness to pay and one pilot.
- Offer a free initial demo, then test ₹2,000 setup and ₹299/month maintenance (not a commitment). Confirm each client's needs and obtain written scope before onboarding. No actual outreach without Anis's permission.
- Success metric: 3 of 10 agree to paid pilot and at least 2 actually update rates weekly or monthly. If not, interview again before building more.
- 10 × ₹299 = ₹2,990/month; 100 × ₹299 = ₹29,900/month gross recurring revenue, before expense, taxes, churn, support, payment fees; ₹2,000 setup optional once per clinic. No revenue guarantees.

## Product priorities
1. MVP static (delivered): local CRUD, validation, three labels, category filter/search, print, public snapshot, QR, contact settings, simulated update with preview and audit history.
2. Production pilot: authenticated clinic admin; clinic tenant isolation; database of published versions; public immutable slug with the *current* approved rate list; printable view and QR to stable URL. Update an official site using a controlled embedded link or rate-list widget. Contact fields only approved business contact details. No patient health information in rate-card application.
3. Real WhatsApp workflow (not connected): official WhatsApp Business Platform account and provider terms; verify callback signatures and sender ownership; map authorized numbers to tenant and role; parse structured text, validate service/rate/currency, reply with proposed changes, require explicit confirmation, record actor/time/before/after, deduplicate messages and replay, rate-limit and handle errors. Atomic publish to database and invalidate cached public rates. Support editable clinic profile with an authenticated admin. Verify integration costs/usage before activation; a personal WhatsApp account and GitHub Pages cannot receive trusted webhooks. Do not use unofficial WhatsApp scraping/bots.
4. Security: authenticated role-based access + tenant data policies, server-side schema validation, secrets only in backend environment, HTTPS, appropriate CSP, encrypted transport, logging of changes without sensitive content, backup/recovery, no untrusted rich HTML, rate limiting, independent review, test payment modes if subscription billing added.
5. Accessibility and usability: labelled fields, keyboard, screen readers, mobile reflow, Marathi/Hindi human-reviewed translations, date and currency formatting. Confirm actual rate card with establishment before publish. Never claim rates are medically authoritative or verification is government issued.
6. Commercial hosting: GitHub Pages for non-transactional prototype; before accepting paid customers, verify terms, choose suitable commercial backend/hosting and confirm actual costs; keep ₹0 hard constraint until user changes it.

## Launch checklist
- Confirm clinic or lab ownership and use only approved business identity; never put real patient data in public demo.
- Verify current notification and scope; doctor/establishment approves service names, translations, rates, date, contact and credentials.
- Print multilingual card at reception; test legibility and accessibility; show clear written estimate guidance.
- Confirm correct new rate across a separate device after server publishing; old static snapshot must visibly warn it is historical. Verify QR scan, audit log and rollback.
- Verify WhatsApp real API in an isolated test number environment with signed webhook and approval; do not activate real messaging or payments before owner approves terms and costs.
