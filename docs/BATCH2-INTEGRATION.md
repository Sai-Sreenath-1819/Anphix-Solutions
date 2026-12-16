# Service-only V2.0 — Batch 2 integration and verification

Owner has removed all public product showcases, project demo links and portfolio; Phase 6 excluded. Do not publish named customer projects or planned products. Site uses text, icons and original logo without people photos.

## Content decisions
- Keep original old job listings for reference only, as requested. Status and dates are prominently identified as unconfirmed; route visitors to an enquiry, not a misleading active application. Replace with confirmed openings only when owner provides them.
- Course catalogue names and indicative topics; fees, duration, batches and exact curriculum confirmed by enquiry. No guaranteed placement or automatic enrolment.
- Display India without claiming a city or registered office; retain existing phone and email pending release verification.
- No WhatsApp button; display the existing telephone number.

## Contact
Default local and production behavior is an email draft via the visitor's mail app; not a delivered online submission. Direct email and phone remain provided. Use .env.local for local public configuration only and do not commit it:
VITE_CONTACT_FORM_ENABLED=false
VITE_CONTACT_FORM_HOST= (exact production host only when verified)
VITE_* values are public browser configuration, not secrets.

A separate static form definition public/contact-form.html matches the visible form fields and sets the honeypot. public/_redirects provides SPA direct-route rewrites for Netlify if that is the actual host. The online form is opt-in: verify the host, form detection and free-tier limits; use an authorized deploy preview or test domain, confirm dashboard capture & recipient notification using synthetic data, configure exact host and enable the flag only after owner approval, then rebuild. HTTP acceptance is not proof of email delivery. Do not use production settings in local preview. For other hosts, keep email draft fallback until an approved provider is configured.
Netlify documentation (reviewed 16 Dec 2026): https://docs.netlify.com/manage/forms/setup/ and https://docs.netlify.com/manage/routing/redirects/rewrites-proxies/

## Verify
- Confirm branch develop-v2 and clean tree before applying pack.
- Run npm run lint, npm run build, npm audit, git status --short. Validate default email fallback, form required fields and service preselection without sending real data.
- Open /services; click each of eight service details, test enquiry link, back navigation and unknown route.
- Careers filter/search, three prior listings, role detail, unconfirmed status and career enquiry.
- Learn catalogue, selected course enquiry and correct preselection; no unconfirmed fees.
- Header, footer and home contact anchors, dedicated contact page, responsiveness, keyboard navigation. Verify portfolio and product links/names are absent from public UI.
- Hosting direct URL refresh and form capture to be tested separately, not claimed verified locally.
Record actual results, remaining limitations and commit SHA in CHANGELOG, CHECKLIST and HANDOVER after local tests.

Final enhancement revision: WhatsApp UI and configuration removed at owner request; display the existing phone number only.
