# In-person sales: the website as a sales presentation (Galaxy S23 Ultra)

Date: 2026-12-23 · Status: requirements for the website side. Engine (quote, contract, signature,
Tap to Pay, CRM) is owned by KsięgaI — canonical plan formerly in the retired ksef-ai repo (`docs/sales/MOBILE_WEBSITE_SALES_PLAN.md`); its home in quarzasiphix/ksiegai is to be confirmed — do not open ksef-ai
(proposed, not implemented). Shared catalogue/checkout: `WEBSITE_CHECKOUT_INTEGRATION.md`.

## 1. What exists today vs what is planned

| Capability | Status | Where |
|---|---|---|
| Three-tier packages Start/Firma/Pro + care plans | Live | catalogue `tovernetCatalog.list`, `/cennik/`, industry pages |
| Instalments (10 payments) | Live | `lib/tovernet/payments.ts`, 19-instalments.md |
| Self-service checkout with NIP/KRS lookup | Live | `SelfServiceCheckout.tsx` |
| Personal offers (prepared by the owner) | Live | `/oferta*`, offer templates |
| Self-start (package → NIP → e-mail → personal offer) | Built on the old redesign branch; backend was local-only on 2026-11-17 — verify | redesign branch `StartFlow.tsx` |
| Deferred initial payment for qualifying businesses | Not approved as public terms | decision needed; never advertise "0 zł" without approved terms |
| On-the-spot quotation on the phone | Planned (KsięgaI sales mode) | MOBILE_WEBSITE_SALES_PLAN.md |
| Contract signed on the phone (S Pen) | Planned; basic electronic signature only after legal check | same |
| Tap to Pay | Native seams exist in KsięgaI Android app; Tovernet flow planned | same |
| QR onboarding / resume link | Not built | §3 |
| CRM + task handoff | KsięgaI CRM exists; automatic handoff from Tovernet orders planned | WEBSITE_CHECKOUT_INTEGRATION.md |
| Package comparison tool | `/cennik/` exists; mobile-first comparison to be redesigned | this redesign |

## 2. Meeting flow and the page that serves each step

1. **Open** — homepage or industry page on the phone (light theme, prices visible). Page: `/strony-dla-{branża}/`.
2. **Show proof** — case study screenshots, live client sites. Page: `/pl/projekty/` filtered by industry.
3. **Show the product** — demo site for their industry; KsięgaI/booking demo on test data (labelled).
4. **Compare packages** — `/cennik/` mobile comparison: tiers stacked, inclusions, revisions, care plan, instalment terms, VAT line.
5. **Identify the company** — NIP/KRS lookup (existing).
6. **Offer** — personal offer or self-service checkout; later the KsięgaI sales mode for quote + signature + Tap to Pay.
7. **Hand over** — QR code with a scoped resume link so the owner can finish later on their own phone.
8. **After** — CRM lead/deal and tasks in KsięgaI (no separate Tovernet CRM).

## 3. QR resume link (requirements for the owning backend)

Opaque, single-purpose token (quote/offer ID scope), expiry (e.g. 14 days, decided by founder),
revocable, no personal data or prices in the URL, attribution `source=in_person` stored server-side,
shown on a dedicated full-screen QR view (≥ 240px code + short URL text), works when scanned by any
camera app, lands on the same offer/checkout as online. Tests: expired, revoked, reused after
purchase, opened on another device.

## 4. Design requirements (from the design skill)

Light surfaces; 48px controls; primary action in the thumb zone; no hover-only info; text ≥ 16px;
prices tabular; demo links in same tab with "Wróć do oferty"; works offline-tolerant (catalogue
fallback text, never fake success); presentation mode = normal site (no separate sales app in
tovernet-nest).

## 5. Founder decisions (2026-12-23)

- **S1** Deferred payment, including 0 zł upfront, is an optional B2B arrangement negotiated per deal. It is never the default public price and never appears on public pages.
- **S2** QR offer links support expiry and revocation; proposed offer-access period: 7 days. Authentication tokens (panel login, invite links) follow their own secure lifecycle and are not extended by offer access.
- **S3** Approved demo list: still open.
- **S4** Preferred close: personalised offer, agreement review, then signing and payment according to the agreed terms. Unimplemented steps (on-phone signature, Tap to Pay) are not simulated; until they exist the close uses the existing offer link and checkout.
- Website rebuilds use Start/Firma/Pro when the scope fits; refreshes and takeovers are quoted individually; branding/rebranding is an additional service.
