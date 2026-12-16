# Anphix Solutions V2.0 — Development instructions

Status: initial working rules; 16 December 2026 (IST).
Read this file first, then docs/PRD.md, docs/ROADMAP.md, docs/CONSTRAINTS.md, docs/TRD.md and docs/HANDOVER.md. Read the relevant feature, design, security and test documents before editing.

## Working agreement
- Owner/product decision maker: Ananth (Founder, Anphix Solutions). Repository owned by collaborator Sai-Sreenath-1819. Respect both parties' work.
- Work on develop-v2; never develop directly on main, force-push, rewrite shared history, or deploy to production without explicit approval. Check branch and working tree first.
- Complete one small scoped step at a time. Inspect actual files and current lockfile; do not assume old ZIP contents remain current. Report planned edits and their reason, then inspect diffs and verify.
- Preserve React + TypeScript + Vite + MUI and the original Anphix logo unless separately approved.
- Prefer reusable components, typed data and centralized content. Keep styling aligned with DESIGN.md. Do not add dependencies without rationale and approval recorded in DEPENDENCIES.md.
- No fabricated clients, jobs, testimonials, credentials, prices or claims. Distinguish live demos, client work and planned products. Ask for missing business facts when necessary.
- No real applicant or customer data in test fixtures/logs. No secret values in source, commits or screenshots. Use SECURITY.md.
- Keep PRD scope small; no backend, auth, payments or dashboard by default. Do not add cost, change domain, policies or external forms silently.

## Definition of done for each step
1. Review diff, check affected routes and error states.
2. Run npm run lint, npm run build, and relevant local functional checks; audit when dependencies change.
3. Record actual outcomes (including failures and untested areas) in CHECKLIST.md or BUGS.md.
4. Update decisions and handover/roadmap if scope or checkpoint changed.
5. Stage only intended files; commit with descriptive message when verified. Push develop-v2 at approved milestones.
6. Tell Ananth what changed, what was tested, and any limitation. Never claim a test passed without evidence.

Use synthetic data for test submissions, and only submit to endpoints the owner authorizes. Preserve the actual working tree on failure; follow ROLLBACK.md rather than deleting or resetting broadly.
