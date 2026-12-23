# Service: free digital infrastructure assessment ("Bezpłatna analiza strony i infrastruktury cyfrowej")

Date: 2026-12-23 · Status: plan. **Do not launch before the tax review in §8 and legal review of the
terms.** Working public name avoids "doradztwo"; the final name follows the tax advice.

## 1. Purpose and honesty

Lead generation: start a relationship with businesses and find paid implementation work. The page,
form and report state plainly: *"Analiza jest bezpłatna. Robimy ją, ponieważ chcemy zaproponować
wdrożenie lub opiekę. Nie musisz z niej korzystać."* Legal conclusions, contract interpretation and
tax questions are referred to qualified professionals; the report never gives legal or tax advice.

## 2. Two levels of evidence

| Level | Needs | Covers |
|---|---|---|
| **A. Public diagnostics** (default, free) | Only the website address and company name | Design and usability review; performance (Lighthouse/PageSpeed lab data, CrUX field data if available); mobile responsiveness (renders at 320–1440); accessibility (automated axe checks + manual keyboard sample, clearly labelled as partial); SEO foundations (indexability, titles, canonical, sitemap, structured data, GSC not required); domain: registrar, expiry date, registrant type where public (WHOIS/RDAP), DNS and mail records (MX/SPF/DMARC); hosting: provider (IP/ASN), TLS certificate validity; CMS/technology fingerprint and outdated versions visible publicly; booking/payment/business-software integration opportunities |
| **B. Authorised review** (optional, after written consent and NDA if requested) | Read-only access granted by the client through provider invitations; documents the client chooses to share | Account access map (who holds registrar, hosting, CMS, analytics, Google Business Profile), backups, infrastructure costs (invoices), brand assets, licences and IP documentation (what exists, not legal validity), contracts only as a list of what exists |

Never: passwords or secrets via forms or e-mail; logging into systems without written authorisation;
testing that could disrupt a site (no load tests, no vulnerability exploitation, no scanning beyond
normal page requests); conclusions about who legally owns something.

## 3. Tovernet Website Quality Standard (TWQS) v0.1

Each check has: ID, what is checked, method, evidence captured, result ∈ {spełnia, nie spełnia, nie
sprawdzono, wymaga dostępu}. **No numerical score** is assigned; findings without evidence are not
reported. Every finding cites its evidence (screenshot, tool output with date, record value).

| Area | Checks (IDs in the checklist file, to be created with the first pilot) |
|---|---|
| Ownership & control | Domain registrant is the business (public data or client confirmation); expiry > 60 days; registrar/hosting access held by the business (level B); DNS documented |
| Security hygiene (public) | Valid TLS, HTTP→HTTPS redirect, no mixed content, CMS/plugins not visibly outdated, security headers present (informational) |
| Mobile & usability | No horizontal scroll at 320/375; tap targets; readable text; contact/phone visible on first screen; primary action clear |
| Performance | LCP/CLS/INP (field if available, else lab, labelled); page weight; image formats |
| Accessibility | Automated violations (axe) count by rule with examples; keyboard reachability of main nav and form; contrast of key text — marked "automated + sample, not a full audit" |
| SEO foundations | Indexable, unique titles/descriptions, one H1, canonical, sitemap, robots, structured data validity, Google Business Profile link (if public) |
| Content & conversion | Services and prices findable; contact options; trust details (company data required by law: name, address, NIP/KRS where applicable — reported as observation, not legal assessment) |
| Integrations | Booking, payments, invoicing, forms → opportunities with KsięgaI/Dalvo (status-labelled) |
| Backups & continuity (B) | Backup exists, location, last restore test |
| Costs (B) | Annual hosting/domain/licence costs from documents provided |

## 4. Workflow

1. **Landing page** `/pl/audyt-strony-internetowej/` (SEO doc) with sample report (on Tovernet's own site, not a client's), scope A vs B, honesty statement, FAQ.
2. **Request form**: website URL, company name or NIP (lookup via existing `tovernetStart.lookup`), contact e-mail/phone, optional "what bothers you" (choices), consent to contact (separate from marketing consent). No password fields. Turnstile/throttle as in self-start.
3. **Lead creation** in KsięgaI CRM (not in tovernet-nest): reuse `tovernetLead.submit` with source `assessment` → CRM lead + task "Przygotuj analizę" with due date (target turnaround decided by founder — not promised publicly until measured).
4. **Assessment**: run scripted level-A collectors (later: a KsięgaI worker; first pilots manual using `scripts/visual-qa.mjs`, PageSpeed API, RDAP, DNS lookups), fill the TWQS checklist, attach evidence.
5. **Report PDF**: Tovernet design system, company data, date, scope, method, findings by area with evidence and severity in words (pilne / ważne / do rozważenia), what was not checked, honesty statement, next-step options with catalogue prices or "wycena". Generated from structured data (same legal PDF toolchain pattern as `scripts/legal-build.mjs`).
6. **Qualification** (CRM fields): has site y/n, situation (outdated/good/none), ownership risk, booking need, budget signal, decision-maker reached, fit for package vs custom.
7. **Follow-up tasks**: call within agreed window, send report, propose: modernisation, takeover/care plan, booking integration, KsięgaI. Personalised proposal via existing offer templates (`lib/tovernet/offers/templates/`) and QR/resume link when built.
8. **Close the loop**: outcome recorded; PostHog funnel `assessment_requested → report_sent → proposal_sent → accepted` (no PII).

## 5. Dependencies

KsięgaI CRM lead/task API (exists for Tovernet leads — verify task creation), PDF generation, PageSpeed API key (server-side), RDAP/DNS lookups (server-side), offer templates, QR resume links (not built).

## 6. Pilot

10 assessments for businesses already in contact (owner's contact list), level A only; measure time per assessment, report usefulness (ask), conversion to proposal. Then decide automation level.

## 7. Risks

Free work that never converts (cap per week); reports read as criticism of a competitor (neutral language, evidence only); personal data in screenshots (crop/blur); clients treating findings as legal opinions (disclaimer).

## 8. Tax and legal review required before launch (flag for professional)

Tovernet sp. z o.o. uses the **subjective VAT exemption, art. 113 ust. 1 ustawy o VAT** (`lib/seller.ts`). Questions for a tax adviser:
1. Art. 113 ust. 13 excludes from the subjective exemption taxpayers providing certain services, including **"usług w zakresie doradztwa"** (pkt 2 lit. b, with exceptions). Could a website/infrastructure assessment — free or paid — be classified as advisory and endanger the exemption for the whole company? Offering it free does **not** automatically remove this risk.
2. Is a free assessment a gratuitous supply of services (art. 8 ust. 2) and, given its business purpose (lead generation), outside VAT? How should it be documented?
3. Does naming ("analiza", "audyt", "przegląd") affect classification, or only the actual content (PKWiU)? Which wording and scope keep it an ancillary marketing activity linked to the sale of websites/IT services?
4. Impact on the 200 000 zł exemption limit if a paid "level B" assessment is ever offered.
Legal (separately): terms of the free assessment, limitation of liability, consent texts, handling of client documents (GDPR: processor/controller roles for level B).
