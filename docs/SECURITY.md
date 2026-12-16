# Security and Privacy Requirements

Application is currently static SPA with external forms, no app-owned account/database/payment system. Threat model: malicious form input, spam, link abuse, leaked credentials, supply-chain updates, hosting/routing mistakes and privacy leakage. A zero audit report is one check, not a security certification.

## Controls and release gates
- Secret management: inspect tracked source and history for accidental credentials, including earlier commits; if an actual secret is found, stop sharing it, inform owner, revoke/rotate with authorized provider and plan remediation. Do not rewrite shared Git history without coordination. Public client configuration is not a private secret; never place secret keys in VITE_* variables (browser exposed).
- External integrations: verify owner-controlled endpoints and URL schemes; confirm Google Forms/Netlify handling, spam controls and recipient access. Form display != successful submission/delivery. Use server/provider validation or controls where available, constrain field lengths, provide clear accessible errors, rate limit/bot protection where actually supported. Do not expose form administration.
- Avoid rendering unsanitized HTML from users; validate input, URLs and output contexts; use existing safe rendering paths. Do not add unsafe HTML/eval to application code. Review Lottie eval warning when redesigning. Use safe external-link handling as appropriate.
- Minimize data collection; identify recipient, retention, access and removal process; get owner-approved clear privacy text. No medical, identity document, payment, password or confidential applicant data in this marketing site. Separate application/enrolment destinations.
- Hosting: verify HTTPS, CSP and other suitable headers (test external form needs and resource loading before enforcing CSP), direct route fallback and environment separation. Do not disable TLS or expose dev server externally.
- Dependency hygiene: use lockfile, inspect updates/lifecycle scripts, audit and retest, record exceptions. Latest user audit 22 → 7 → 0; detailed security checks remain open.
- Test using approved synthetic data only. Never claim compliance, privacy or security guarantees from a single scan.

## Not applicable at baseline
Account passwords/session cookies, app auth/RBAC/RLS, SQL parameterization, uploads, backend APIs/response trimming: not present in current static scope. If added, first design server authorization, validated schema, database policies, encryption/retention, upload limits and rate controls, then verify. Do not mark these as passing tests.
