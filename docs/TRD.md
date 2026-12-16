# Technical Requirements Document

Status: original snapshot cd5a0f7; dependency remediation committed and pushed as 4ad01b6 on develop-v2, confirmed by terminal log. Direct versions confirmed with npm ls --depth=0.

## Runtime and stack
TypeScript React single-page application, Vite build, Material UI theme/components, React Router BrowserRouter, static content constants, GitHub and existing hosting (confirm deploy settings before production).
Reported local Node v26.14.0, npm 11.21.3. Pin and test a supported Node/npm pairing across local and hosting before release; do not assume current local version equals hosting version.
Verified installed versions: React/React DOM 19.1.1, MUI 7.3.2, TypeScript 5.8.3, Vite 7.3.8, React Router DOM 7.18.7, Lodash 4.18.1, TS ESLint 8.76.0, ESLint 9.35.0. Refer to DEPENDENCIES.md for full top-level inventory. The full nested dependency tree was not supplied after the second update; inspect current lockfile as needed.

## Commands
- npm ci — install from lockfile
- npm run lint — ESLint
- npm run build — tsc -b && vite build
- npm run dev — local iteration (localhost)
- npm run preview — check built production assets locally
- npm audit — dependency findings (not comprehensive security certification)

## Implementation requirements
Reuse existing theme and constants where beneficial; create typed service/product/portfolio/course/job models and route-level pages. Avoid duplicate sources of customer-facing content. Use semantic HTML, keyboard focus, accessible interactive labels, responsive layout. Use route-level splitting and optimized static assets where measured. Use deploy-compatible SPA fallback for direct routes, without intercepting assets/forms. Ensure form endpoints and hosting support are verified. No production data persistence in this repo; do not introduce a backend silently.
Maintain deterministic lockfile, review all dependency diffs, use npm ci for reproducibility; resolve install-script warnings only after reviewing publisher/package/necessity and owner approval.
