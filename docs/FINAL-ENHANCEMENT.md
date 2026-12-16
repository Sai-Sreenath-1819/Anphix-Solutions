# Final enhancement and release checklist (not a production approval)

The owner approved image-free premium design, a service-only website, and brand positioning "Talent. Technology. Transformation." Named products, client projects and portfolio are not public scope. Eight service pages include newly approved website maintenance and business digitization/reporting. Offer scope-based services, not guaranteed outcomes.

## UI and performance
Solid navy hero with three useful business-division links; grouped service cards; CSS hover/focus effects respecting reduced motion. No additional dependencies or photos. Route-level lazy imports for secondary pages, no artificial loading delay. Compare actual initial bundle and career route requests after building. Prior measured user baseline 3618.52 kB JS, 466.88 kB gzip; Batch 2 529.27 kB JS, 171.68 kB gzip. Do not claim a measured improvement until local build confirms it.

## SEO and hosting
The site currently assumes https://www.anphix.com as canonical, inherited from original index.html. Verify preferred live domain and redirect behavior before deploy. If different, update public/sitemap.xml, public/robots.txt, index.html OG and JSON-LD values and VITE_PUBLIC_SITE_URL. Client-side per-route title, description, robots and canonical; not equivalent to server-rendered pages for all bots/social crawlers. Previous job details, enquiry duplicates, unapproved policy drafts and unknown routes use noindex. Sitemap excludes old job details, enquiry duplicates, drafts and removed products. Test real hosting direct URL rewrites, headers and Search Console after approved deploy. Preserve original Google verification token; verify correct ownership.
Reference: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics

## Security settings
public/_headers is written for Netlify static hosting; confirm actual host. Basic headers proposed; CSP is report-only pending real preview checks. MUI style injection uses inline CSS, hence the style allowance. Confirm response headers on the live/preview host and inspect CSP console reports; only enforce after testing all assets and approved enquiry channels. Do not claim actual headers are active from local preview. HTTPS and redirects require actual host checks. Audit, secret/history review, approved provider configuration and form tests are required.
Reference: https://docs.netlify.com/manage/routing/headers/

## Legal drafts and data handling (release blocker)
Privacy and terms pages start with draft notices; actual practices and applicable legal requirements must be confirmed by owner before production. Review operator identity and contact, actual data/hosting provider recipients, retention/deletion and rights-request process, intended uses, and service terms with qualified advice as appropriate. Don't enable VITE_PUBLIC_POLICY_APPROVED until approved text is finalized. Do not imply statutory compliance from these drafts. No private credentials in VITE variables.
Reference for privacy notice principles: https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023.pdf

## User/company details
Retain previously public email/phone until verified. Owner requested no WhatsApp button; only the existing public phone number is displayed. Display India without claiming a specific city or office address until confirmed. Verify the phone and email before release. Contact form defaults to an email draft; enable VITE_CONTACT_FORM_ENABLED and VITE_CONTACT_FORM_HOST only after authorized host testing confirms capture, dashboard access and delivery. Do not test with real applicant information. 
See BATCH2-INTEGRATION.md for form/delivery tests.


## Local regression checklist
- Homepage: original logo, navy image-free hero, no actual or implied portfolio.
- All eight service detail pages: correct scope, expandable cards, preselected enquiry links.
- Homepage and Services anchors, mobile navigation, focus and footer links.
- Old jobs remain visibly unconfirmed; course list remains enquiry-based; no fees or guarantees.
- Phone and email displayed; no WhatsApp button.
- Contact draft, validation, selection and privacy link work; unknown routes show an error.
- Inspect browser title/description/canonical and confirm noindex on old job detail, enquiry and draft pages.
- Both policy pages visibly marked as drafts; no live policy approval.
- Run npm run lint, npm run build and npm audit. Check actual JS chunk sizes and direct route reloads.
- Verify actual deploy preview HTTPS/static headers/rewrites and contact delivery separately before production.
