# Constraints & Change Approval

- Main branch and deployed production configuration are protected by project process; no direct commits, force pushes, drops or unapproved changes. Use develop-v2 and reviewed PR; confirm deployment provider settings.
- Keep original backup folder and existing Git history. Do not overwrite original logo or client assets; add optimized derivatives only. Retain original files or known prior commit for rollback.
- No paid tools, hosting upgrades, purchases, new custom domains, payment commitments or API plans without owner approval.
- No new dependency merely for aesthetics. Prefer React/MUI existing tools; justify additions and note exact versions. Avoid force audit fix and unexpected package range changes.
- No new backend/auth/admin/payment/medical or candidate data systems without separate requirements, threat assessment and approval.
- Protect .env*, keys, personal data, production access and form responses; allow tracked .env.example only. Verify .gitignore before environments are introduced. Do not expose secrets via VITE_*.
- No invented jobs, education claims, testimonials, client logos, compliance promises, pricing or availability. Confirm live links, terms and user-facing content.
- Never delete files broadly, run destructive Git operations, or mutate real customer data during testing. Inspect actual working tree; stage scoped changes.
- Keep all alternative decisions and exceptions in DECISIONS.md with who approved them.
