# Booking integrations on existing websites — sales path (Tovernet Beauty and beyond)

Date: 2026-12-23 · Status: sales/marketing plan; depends on the booking SDK, which is **not built**.
Canonical technical plan: KsięgaI `docs/plans/service-commerce/18-booking-sdk-directory.md` (PR on
`docs/booking-sdk-directory-2026-12-23`). Delivery checklist: `TOVER_BEAUTY_BOOKING_INTEGRATION.md`
(PR #7, draft). This file covers only what the website and sales process need; it does not restate
the SDK design.

## 1. Acquisition ladder

1. **Integrate** KsięgaI/Dalvo public booking into the customer's existing site (no site replacement).
2. **Profile**: activate their public business profile and opt-in directory listing (free where eligible). Do not claim directory demand comparable to established marketplaces; show only measured directory-origin bookings.
3. **Relationship**: support, care plan, booking usage reviews.
4. **Evidence-based modernisation**: run the free assessment (`../services/FREE_INFRASTRUCTURE_ASSESSMENT.md`) when the site limits bookings.
5. **Website package** (Start/Firma/Pro) when justified.
6. **Cross-sell**: KsięgaI invoicing, Pay deposits (when eligible), automation.

## 2. Platform support matrix (what we may say, by stage)

| Platform | Method | Say now | Say after pilot |
|---|---|---|---|
| Any site | Public booking link / button to KsięgaI profile | "Możemy dodać przycisk rezerwacji prowadzący do Twojego profilu" (profile booking is live) | same |
| WordPress | Script/Web Component embed (or plugin later) | "W przygotowaniu" | "Rezerwacje bezpośrednio na stronie WordPress" after a working pilot site |
| Static HTML | Script/Web Component | "W przygotowaniu" | after pilot |
| React / Next.js | React wrapper | "W przygotowaniu" | after package publication |
| Site builders (Wix, Squarespace, etc.) | iframe/link fallback where the builder allows custom code | Do not claim | Per builder, only after test |
| Developer docs | Quickstarts in the owning repo, indexed from `/pl/dla-deweloperow/` | Not listed | Listed when published |

## 3. Website work (tovernet-nest)

- `/pl/integracje/` section "Rezerwacje na Twojej stronie": status label, how it works, platforms (by stage), pilot sign-up form (lead source `booking_integration`), link to profile booking that already works.
- Beauty landing (`/strony-dla-salonow-kosmetycznych/` upgraded): three paths — no site → package with booking (when available); good site → integration; outdated site → modernisation. Demo clearly labelled.
- In-person demo: the beauty demo site + a real KsięgaI booking profile on test data; show the same calendar from the business side.
- No package inclusion for booking until available and approved in versioned offer templates.

## 4. Metrics

Lead → integration pilot → first real booking → repeat bookings → profile opt-in → care plan →
modernisation/package → KsięgaI paid features. Separate direct-site vs directory-origin bookings.
