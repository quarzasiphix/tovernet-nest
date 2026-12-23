# Tovernet Websites — shared self-checkout and assisted mobile sales

Date: 2026-12-20 · Status: proposed plan
Canonical engine spec: KsięgaI mobile website sales plan — formerly in the retired ksef-ai repo; canonical location in quarzasiphix/ksiegai to be confirmed (do not open ksef-ai)
KsięgaI task: 87d2f228-ab03-4e20-95e6-99117ae3de45

Related marketing redesign and execution backlog: [corporate redesign](../redesign/CORPORATE_REDESIGN.md) and [implementation TODO](../redesign/CORPORATE_REDESIGN_TODO.md). The redesign must preserve the shared catalog, assisted/self-service flow and existing contracts; the sales rollout is not blocked on the complete redesign. Website-side requirements for in-person selling: [IN_PERSON_SALES.md](IN_PERSON_SALES.md); booking acquisition path: [BOOKING_SDK_SALES_PATH.md](BOOKING_SDK_SALES_PATH.md).

## Commercial model
Tovernet Websites should have one product catalog and two distribution channels: customer self-service on the website, and assisted selling from the founder's Galaxy S23 Ultra. A Dutch business owner should be able to start on either channel and finish on the other. The website is the acquisition and presentation layer, not a second accounting/payment system. KsięgaI/Dalvo owns the quote, contract, invoice and payment records.

## Packages
Map existing Start / Firma / Pro / Partner (custom) and maintenance offerings into published versioned catalog entries. Confirm current website content and commercial terms before implementation. Approve Dutch EUR prices independently; don't convert historical PLN prices automatically or hardcode illustrative sales prices. Show one-time setup, optional recurring maintenance, included pages/features, revisions, content responsibilities, delivery assumptions, hosting/domain responsibilities, taxes and deposit/balance terms. Custom work should produce an enquiry or assisted quote, not an unrestricted public price override.

## Public customer journey
1. Localized NL/EN landing page with clear outcome-oriented packages, examples and a visible CTA to configure/order; alternative request a demo/contact for custom work.
2. Select package and approved add-ons; see transparent EUR subtotal, recurring amount and deposit/balance schedule. Tax determination may require buyer information first.
3. Enter KVK/company, billing details, contact and VAT ID where applicable; verify details via backend and show a manual-review path if unavailable. Reuse the factuurgegevens / billing-details funnel where appropriate, never treat public data as buyer consent.
4. Save server-generated quote and show a readable, downloadable agreement with versioned terms, quote expiry and acceptance controls. Identify the authorized representative.
5. Pay the eligible deposit via backend-issued hosted checkout (iDEAL if enabled); alternatively request a meeting or deferred payment. Do not mark the order paid based on a browser redirect.
6. Confirm only verified payment; deliver agreement, invoice and payment confirmation; collect onboarding information (domain, copy, images, brand, services, goals). Use secure invitations for access, never collect passwords in plaintext.
7. Customer can return via expiring, scoped link to their quote/order or contact sales. No personal data in URL or analytics.

## In-person journey
Agent uses the same package catalog and demo links, starts or resumes authorized quote, reviews scope/terms with customer, collects signature via S Pen, then uses KsięgaI native Tap to Pay on the phone or sends the hosted checkout. Payment is allocated to the appropriate persisted invoice using existing payment infrastructure. Send the same document bundle and trigger the same delivery handoff as public checkout. No requirement to make the public website a native payment terminal.

## Architecture / responsibilities
- `tovernet-nest`: localized presentation, package comparison, lead acquisition, public quote/configurator UI, opaque resume link, hosted payment redirect and confirmation page. The current package.json confirms Next 14, next-intl, Stripe JS and PostHog dependencies and an exported-site build companion; verify actual route layout before naming routes. Keep static-compatible frontend and use supported backend endpoints rather than introducing server-only Next handlers that break static export.
- KsięgaI monorepo (quarzasiphix/ksiegai; ksef-ai is retired) / Dalvo: authoritative versioned catalog, quotes/orders, tenant/auth, price calculation, VAT validation, agreement and evidence, invoicing, provider-neutral payment and delivery/CRM. Use public scoped endpoints for customer operations and authenticated workspace gateway for staff. Never embed privileged credentials in website bundle.
- Existing invoice checkout/Terminal integrations: payment provider chooses supported channel; authoritative state is backend-confirmed allocation. Distinguish deposits, balances and recurring maintenance.
- Proposed integration contract: published catalog query (market/locale/currency), create quote (package version + allowed extras), quote read/accept via scoped token, create payment session (quote/order and approved invoice reference), read redacted order status. Names and shapes must be aligned with actual API conventions before coding. Server validates every price and business ID; browser input is never authoritative.
- Public checkout and mobile UI share package IDs, quote snapshots, order ID, acceptance evidence and receipt references. Avoid duplicate checkout/payment creation on retries and cross-channel resume.

## Delivery integration
On confirmed deposit (or approved zero-deposit policy), idempotently create/link CRM customer, deal, website delivery project and checklist: requirements, copy/media, domain/DNS, design approval, implementation, accessibility/SEO baseline, launch acceptance, invoice balance and maintenance activation. Keep client progress visible through approved customer-facing status; internal notes and margin stay private. Record how leads arrived (website, referral, in-person) and attribute conversion without collecting PII in PostHog.

## Rollout and tests
- Phase 0: inspect actual package pages/routes and existing Tovernet website self-checkout task; approve Dutch package/prices and terms.
- Phase 1: publish shared catalog and NL/EN comparison/configurator; implement quote creation/resume and clear tax/deposit display.
- Phase 2: contract acceptance and backend-issued payment link, confirmation and onboarding; align with mobile signature/Terminal flow.
- Phase 3: founder pilot in Amsterdam/Haarlem, test customer-originated quote resumed on S23 Ultra, then optimize and generalize to Dalvo.
- Tests: package/price parity, locale/currency, invalid KVK/VAT, scope/version changes, expired tokens, cross-tenant access, payment retries/webhook replay/refunds, signed unpaid vs confirmed paid, exactly-once onboarding, export build and mobile accessibility.
- Metrics: qualified enquiries, package→quote conversion, quote→agreement, agreement→deposit, median time to close, maintenance attach, channel attribution; no raw signatures, contact/billing details or payment credentials in analytics.

## Open decisions
Actual NL prices and included scope; tax/invoice treatment and contract requirements; merchant eligibility for EUR card-present and iDEAL; public route names and APIs; delivery SLA, deposit percentage, maintenance billing and cancellation policy. These require approval or verification, not assumptions. Documentation only; no production implementation or deployment performed.
