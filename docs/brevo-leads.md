# Brevo leads list (edition 2027)

The home page form (`components/lead-form.tsx`) posts `{ email }` to [`/api/lead`](../app/api/lead/route.ts). The route adds the contact to a dedicated Brevo list. Do not reuse list 45: its automation sends the 2026 ticket discount code.

## Setup

1. In [Brevo → Contacts → Lists](https://my.brevo.com/lists), create a list (e.g. "SWS 2027 – lista d'attesa") and note its ID.
2. In Vercel, add `BREVO_LEADS_LIST_ID=<id>` to the Production environment (`BREVO_API_KEY` is already there). Redeploy.
3. Optional: create an automation "Contact added to list" → welcome email.

## Preview locally

Run `BREVO_PREVIEW=1 npm run dev` and submit the form: nothing is sent to Brevo.

## Tracking

Successful sign-ups fire the Umami event `lead-2027` (`position`) and, with cookie consent, the Meta Pixel `Lead` event. Links that scroll to the form use the Umami event `lead-link`; mentor and sponsor cards open an email to the organisers (`contact-email`).
