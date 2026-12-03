# Inquiry Integration Plan

## Current behavior

The inquiry form collects:

- Name, required.
- Business/company name.
- Email, required and browser-validated.
- Contact number.
- Inquiry type, required.
- Product of interest.
- Estimated quantity.
- Message, required.

The browser uses native form constraints and `reportValidity()`. On a valid submission, the form serializes its values to `marketlink-inquiry-draft` in `localStorage` with a timestamp.

No request leaves the browser. There is no API route, database write, email provider call, recipient, retry, server validation, or delivery receipt.

The button says **Prepare inquiry** and the status message says the inquiry was saved on this device and that an email/form endpoint must be connected before launch. This is materially truthful and should remain until delivery exists. It must not be replaced by “Sent,” “Submitted,” or “We received your inquiry” before the server confirms delivery.

## Recommended architecture

```text
Browser form
  → POST /api/inquiries over HTTPS
  → server-side schema validation and normalization
  → spam/rate-limit checks
  → approved email or CRM provider
  → provider response stored in structured logs
  → minimal success/error response
  → browser announces confirmed delivery or actionable failure
```

For the current Vercel-hosted static site, a small Vercel Function is the simplest likely backend boundary. The frontend must never contain provider secrets or recipient configuration.

## Suggested request contract

`POST /api/inquiries`

Accepted fields should be allowlisted and length-limited. The server should reject unexpected fields, normalize whitespace, validate email and inquiry type, and treat estimated quantity as user-provided text rather than a guaranteed number.

Example response categories:

- `202` or `200`: provider accepted the message; show a confirmed-delivery message.
- `400`: invalid fields; preserve the draft and identify fields that need correction.
- `429`: rate limited; preserve the draft and ask the user to try later.
- `500/502/503`: delivery unavailable; preserve the draft and avoid claiming receipt.

Do not return provider error bodies, stack traces, recipient addresses, or secret metadata to the browser.

## Spam and abuse controls

Use layered controls appropriate to actual traffic:

- Server-side rate limits by privacy-conscious request signals.
- Hidden honeypot field with server-side enforcement.
- Minimum completion-time heuristic.
- Strict content and payload size limits.
- Origin/method/content-type checks.
- CAPTCHA or Turnstile only if approved and needed; provide an accessible failure path.
- Provider-level suppression/bounce handling.
- Structured abuse logging without retaining unnecessary personal data.

No control should rely exclusively on client JavaScript.

## Provider options requiring approval

Potential transactional email providers include Resend, Postmark, SendGrid, Amazon SES, or a business-approved CRM/form platform. Phase 06 does not select or configure one.

Selection should consider:

- Verified sending domain and DNS access.
- Philippine data/privacy requirements and business retention policy.
- Recipient routing and backup ownership.
- Pricing and volume.
- Delivery logs, suppression handling, and support.
- Vendor data-processing terms.
- Whether inquiries must enter a CRM rather than email only.

## Environment-variable names

Exact names should be chosen during implementation. A likely minimum is:

- `INQUIRY_PROVIDER_API_KEY`
- `INQUIRY_FROM_EMAIL`
- `INQUIRY_RECIPIENT_EMAIL`
- `INQUIRY_REPLY_TO_MODE`
- Optional `INQUIRY_SPAM_SECRET`

Values must be configured as protected Vercel environment variables, scoped separately to preview and production. They must not be committed, printed in logs, exposed through `VITE_` prefixes, or copied into screenshots.

## Error and UX behavior

- Keep the submit button disabled only while a request is in flight.
- Use a visible, keyboard-reachable `role="status"` message.
- On network/provider failure, say the inquiry was **not delivered** and preserve the user's draft.
- On confirmed server success, clear or mark the local draft only after the server response.
- Provide a retry path that does not duplicate successful submissions; use an idempotency key if the provider supports one.
- Record an internal request ID, not secret provider data, for support correlation.

## Required business approvals

1. Destination inbox or CRM and responsible owner.
2. Approved sender identity and verified domain.
3. Provider and expected cost.
4. Privacy notice, consent wording, retention period, and deletion process.
5. Spam-control policy.
6. SLA or response expectation, if any, before publishing it.
7. Test contacts authorized to receive preview submissions.

## Launch recommendation

If the site launches before backend approval, keep **Prepare inquiry** and the explicit local-save message, and provide a verified alternative contact method only when the business supplies one. If inquiry conversion is a launch requirement, production promotion must remain blocked until an end-to-end test proves browser → server → provider → approved inbox/CRM delivery and failure handling.
