# RateClinic — multilingual clinic rate-card MVP

**Live demo:** https://shaikhanis.github.io/clinic-rate-card/

An independent product-validation prototype for clinics, hospitals and labs in Maharashtra, built with zero paid dependencies. Fictional clinic, sample charges and placeholder phone. Contact email is the project owner's; not a real medical practice or an official government service.

## Try it

- **Patient rates:** search, filter, select English / हिन्दी / मराठी / all three languages, print the full multilingual list.
- **QR and sharing:** a real QR code generated client-side; scan it to open a public read-only demo snapshot. Copy/share the link or open WhatsApp's share composer (no messages sent from this app).
- **Doctor dashboard:** add/edit/remove a service, set the three translations, rate, clinic/doctor labels, address, email and phone. Save in browser localStorage. Download JSON backup and reset.
- **WhatsApp-style update simulator:** enter `CONSULT 650` or multiple lines (`CBC 400`), review the parsed changes, apply them locally and generate a new share link. Invalid/duplicate codes, invalid or negative amounts are rejected.
- **Business plan:** pilot target and illustrative pricing on the in-app tab; fuller [business and production plan](BUSINESS-PLAN.md).

This is a **static demo, not a production portal**. It has no backend, authentication, real doctor verification, patient records, real WhatsApp webhooks or automatic cross-device synchronization. Edits persist only in the browser; links contain an unsigned public snapshot and older QR links are not updated. Never enter confidential data. The fictitious phone is disabled until a real number is configured. No messages are sent automatically.

## Run locally

Open `index.html` using a static server (e.g. `python -m http.server 8080`), then visit `http://localhost:8080`. For validation and snapshot unit checks run `node test.js`. No build step, API token or paid service required.

## Project structure
```
index.html     semantic views and forms
style.css      responsive layout and print stylesheet
app.js         state, validation, QR, snapshot, simulation
test.js        rate validation and snapshot tests
qr-generator.js  MIT QR Code Generator 1.4.4 (Kazuhiko Arase)
BUSINESS-PLAN.md  market validation, security and deployment roadmap
```

QR generator library MIT license: https://www.npmjs.com/package/qrcode-generator ; vendor source retains original copyright. See QR-LICENSE.txt.

## Regulatory source
The Maharashtra October 16, 2026 [Government circular](https://gr.maharashtra.gov.in/gr/202610161056253317/mr) is for covered establishments under the existing nursing-home registration law; it calls for prominent, readable, updated Marathi/English prices. The [December 2026 Clinical Establishments Bill](https://prsindia.org/bills/states/the-maharashtra-clinical-establishments-registration-and-regulation-bill-2026) Clause 11 proposes multilingual and website display; commencement and rules require confirmation. Do not claim every doctor must create a personal website. The MMC official KYD verification plate is separate and cannot be replaced with this product QR. Not a legal compliance certification.
