# Bug and Risk Ledger

Initial findings from uploaded source and local command outputs; reproduction/status must be updated after implementation.

| ID | Issue / evidence | Priority | Status / next action |
| --- | --- | --- | --- |
| B01 | Contact form configured in React; no static HTML declaration in uploaded project | High | Verify actual hosting collection/delivery, implement supported integration |
| B02 | Careers and Learn reference same Google Form URL | High | Confirm separate destinations and correct routing |
| B03 | Static dated job data (2024/25) | High | Confirm real active listings or show empty state |
| B04 | Course pricing differs from later business decisions | High | Confirm course catalog/prices |
| B05 | Social preview uses %PUBLIC_URL%/preview.png; asset absent | Medium | Correct URLs/assets |
| B06 | Schema metadata service area US inconsistent with Indian positioning | Medium | Verify actual service area, remove incorrect claims |
| B07 | Missing wildcard 404 and no bundled deployment fallback config | Medium | Verify host and implement appropriate routing |
| B08 | 800 ms artificial loading; large Lottie/duplicate logo | Medium | Measure and optimize |
| B09 | Build warns about react-wavify annotation, lottie-web eval and >500 kB chunks | Medium | Evaluate removal/use alternatives and measured changes |
| B10 | Some icon/iframe/action semantics incomplete; index.css not imported | Medium | Verify accessibility, styling; fix scoped to redesign |
| B11 | npm install ECONNRESET/EPERM initially, lint/build blocked | Resolved | Successful npm ci, lint/build; document cache/retry steps |
| B12 | Original audit 22 findings | Resolved in scan | Updated lockfile; latest npm audit 0; ongoing security review still needed |
| B13 | esbuild postinstall allowScripts warning | Review | Build passed without approving extra scripts; verify clean install/release environment |
| B14 | Unused legacy EmailJS/config and FlipCard | Low | Confirm references then remove in scoped cleanup |
| B15 | Contact form no in-flight disable and no explicit accessible status | Medium | Verify double submit/failure/status feedback |

New issue template: ID, date, reporter, severity, steps to reproduce, expected/actual, environment, evidence, suspected cause, fix commit, regression test, status. Do not mark unresolved risks fixed on assumptions alone.
