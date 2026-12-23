# Tover Beauty — website booking integration and directory rollout
Created: 2026-12-23
Last modified: 2026-12-23

Status: product roadmap / TODO; not live functionality or a published offer. See [ecosystem vision](../white-label-ecosystem-vision.md) and [shared website sales flow](WEBSITE_CHECKOUT_INTEGRATION.md). Technical ownership and canonical plan: [KsięgaI booking SDK and directory](https://github.com/quarzasiphix/ksiegai/blob/main/docs/plans/service-commerce/18-booking-sdk-directory.md).

## Sales and delivery concept

Tover Beauty is the industry website solution for beauty salons, hairdressers and barbers. Their own branded website should integrate KsięgaI/Dalvo public service booking without requiring customers to install an app or leave the website (hosted booking link as fallback). The business manages the same service catalogue, staff availability, appointments and customers in KsięgaI/Dalvo. Optional deposits/payments depend on supported configuration.

An eligible business can opt into a free bookable public profile in the KsięgaI/Dalvo business directory, adding another discovery channel. One authoritative calendar for Tovernet website and public profile; external systems require verified synchronization or a safe manual schedule. This is a staged alternative/direct booking channel, not a guarantee of matching another marketplace's reach or generating new clients.

## Frontend / delivery TODO

- [ ] Audit current Tover Beauty concept, reusable website components and KsięgaI public-profile booking functionality before making any changes. Reuse the canonical SDK once available; no duplicate scheduling/backend or privileged keys in customer sites.
- [ ] Add a reusable booking module to beauty client website templates: service selection, availability, booking CTA (inline or modal), customer-brand styling, responsive/accessibility behaviour and hosted link fallback. Use customer-specific public integration ID and permitted origin.
- [ ] Create a clearly identified demo and a proof-of-concept on one consenting salon's website. Verify the same appointment inventory across the site and directory, mobile performance and actual confirmation/cancellation behavior before marketing it.
- [ ] Connect onboarding/delivery checklist to shared website quote/project flow: claim or create business account, review catalogue and public staff fields, set durations/hours/policies, configure embed/domain, opt in to directory listing separately, and test bookings. Provide customer handoff/training and a support/export path.
- [ ] Integrate booking and free public listing into versioned beauty offer templates and package comparisons only after the actual benefit is available and pricing/entitlements approved. Follow the [offer rules](../offers/README.md): unbuilt features stay roadmap, not included. Keep website implementation/maintenance separate from basic booking and optional payment/advanced features.
- [ ] Update localized beauty solution marketing and SEO: website with appointment booking, branded booking, calendar management, online reservation and independent direct channel. Link to real, published directory profiles with permission; avoid duplicate SEO pages, ranking guarantees and unverified competitor claims.
- [ ] Support in-person demonstration: show website booking, business calendar, public profile and eligible deposit flow. Use same quotation/contract/delivery workflow as other Tovernet websites. Explain optional directory discovery honestly; never require a business to leave its existing booking platform.
- [ ] Prepare customer setup guide: social/QR/Google Business Profile links where eligible; safe parallel booking until interoperable availability is verified. Don't claim integration or import without authorization, compatibility and tests.

## Acceptance and measurement

An independently branded website and public profile can create appointments in the same backend, with no overlapping reservation for the same resource. Client can opt out of discovery without losing direct bookings. Sales materials distinguish verified current features from implementation/roadmap, and respect existing agreements. Track conversion from lead to offer to activated website, first booking, completed appointments by channel, directory-origin new customers and support needs with consent-aware, non-PII metrics. Promote discovery benefits only after real evidence. No changes to production, billing, client data or contracts are made by this documentation.
