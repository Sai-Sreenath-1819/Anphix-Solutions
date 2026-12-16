# Dependencies and Approval Register

Source: original package.json at cd5a0f7 and user-provided npm ls --depth=0 from the updated lockfile committed/pushed as 4ad01b6.

Core approved direct dependencies: react, react-dom, @mui/material, @mui/system, @mui/icons-material, @emotion/react, @emotion/styled, react-router-dom. Development: TypeScript, Vite, @vitejs/plugin-react, ESLint and TS/React lint tooling, relevant @types.
Existing feature libraries: fuse.js, lodash (debounce), react-markdown, framer-motion, react-scroll, lottie-react, react-wavify, react-icons, aos, @emailjs/browser, emailjs-com.
Do not assume all installed packages are used. Source review found older emailjs-com deprecated, both EmailJS packages declared, and unused emailInfo.ts; verify references and integration before removal. Audit unused legacy animations/icons/scroller libraries as corresponding code changes; prefer reducing duplicates. No removal merely because package appears unused in one file.

## Version record
Original known lockfile: React/React DOM 19.1.1; MUI 7.3.2; Vite 7.1.5; React Router DOM 7.9.1; Lodash 4.17.21. Latest user-reported npm audit: 0. Verified installed direct packages (npm ls --depth=0):

| Package | Version |
| --- | --- |
| @emailjs/browser | 4.4.1 |
| @emotion/react | 11.14.0 |
| @emotion/styled | 11.14.1 |
| @eslint/js | 9.35.0 |
| @mui/icons-material | 7.3.2 |
| @mui/material | 7.3.2 |
| @mui/system | 7.3.2 |
| @types/aos | 3.0.7 |
| @types/lodash | 4.17.20 |
| @types/react-dom | 19.1.9 |
| @types/react-scroll | 1.8.10 |
| @types/react | 19.1.13 |
| @vitejs/plugin-react | 5.0.2 |
| aos | 2.3.4 |
| emailjs-com | 3.2.0 |
| eslint-plugin-react-hooks | 5.2.0 |
| eslint-plugin-react-refresh | 0.4.20 |
| eslint | 9.35.0 |
| framer-motion | 12.23.12 |
| fuse.js | 7.1.0 |
| globals | 16.4.0 |
| lodash | 4.18.1 |
| lottie-react | 2.4.1 |
| react-dom | 19.1.1 |
| react-icons | 5.5.0 |
| react-markdown | 10.1.0 |
| react-router-dom | 7.18.7 |
| react-scroll | 1.9.3 |
| react-wavify | 1.11.1 |
| react | 19.1.1 |
| typescript-eslint | 8.76.0 |
| typescript | 5.8.3 |
| vite | 7.3.8 |

Nested package versions after the second audit fix must be confirmed from the actual lockfile when relevant. Do not infer them from dry-run output.

## Change procedure
Justify feature/workaround, assess existing alternatives, license/lifecycle, size and security; request approval for new top-level packages. Use reviewed npm commands (no --force), inspect package/lockfile diff, npm ci, lint/build/audit/test. Do not indiscriminately approve lifecycle scripts; review source/publisher and exact package, necessity, risk and environment. Record decision, commit and rollback path. Lockfile is canonical; package.json ranges are not exact installed versions.
