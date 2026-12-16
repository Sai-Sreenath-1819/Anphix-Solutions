# Verification Checklist

Do not check a box for an untested item. Record command, environment, date, outcome, evidence/commit and tester.

## Phase 1 — observed/user-reported baseline
- [x] Original ZIP kept; cloned repository, branch develop-v2 created and pushed.
- [x] npm ci succeeded after retry (346 packages).
- [x] Original lint and production build passed; Vite 7.1.5, 22.72s; JS 3,612.60 kB / gzip 465.60 kB.
- [x] Original local 10/10 display/navigation tests reported passed by user.
- [x] Audit reduced from 22 → 7 → 0 through reviewed updates.
- [x] Post-update lint/build passed; Vite 7.3.8, 24.25s; JS 3,618.52 kB / gzip 466.88 kB.
- [x] Git status showed only package-lock.json change; production preview 10/10 regression checks user-reported passed.
- [x] Baseline commit 4ad01b6 created and pushed to origin/develop-v2; terminal output verified.
- [x] Capture exact post-update commit hash (4ad01b6), tracking and top-level dependencies; final git status showed only untracked documentation, no modified tracked files.
- [ ] Stage and commit documentation after content approval; verify clean tree and origin tracking.

## Feature and release checks
- [ ] npm ci (clean lockfile), lint, build, audit; document warnings and accepted exceptions.
- [ ] Home, nav, service detail + expand, About, Careers, job search/details, Learn, forms display, Contact.
- [ ] All new routes incl. direct URL refresh, browser back/forward, 404, external links; mobile navigation.
- [ ] Keyboard-only focus/order, labelled inputs/icons, heading semantics, contrast, reduced motion, zoom, error and loading states.
- [ ] Screens at 320, 375, 768, 1024 and 1440; no overflow/clipping; real device check.
- [ ] Verified business content, live demo links, approved jobs/courses/prices/portfolio/privacy.
- [ ] Controlled test contact and application submissions with owner-approved synthetic data; test delivery and failure, spam controls, no false success.
- [ ] Security review incl. secrets/headers/HTTPS/dependency scan; record applicability and limitations.
- [ ] Compare bundle and asset size with baseline; record real loading measurements (do not infer UX from bundle alone).
- [ ] Hosting branch/fallback/form settings verified; preview and production smoke tests; recovery path confirmed.
- [ ] Handover, release notes, exact SHA, owner approval.

The displayed forms and contact sections were tested for display only; submission, receipt and delivery are not verified.
