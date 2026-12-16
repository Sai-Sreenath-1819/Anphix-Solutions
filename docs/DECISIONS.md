# Decision Log

Date format: YYYY-MM-DD (IST); append new entries, do not rewrite accepted decisions silently.

| ID | Decision | Reason | Status |
| --- | --- | --- | --- |
| D01 | Upgrade existing website instead of rebuilding | Preserve a working codebase and Git history | Accepted |
| D02 | Retain React/TS/Vite/MUI and original logo | Stable baseline, no unnecessary migration cost | Accepted |
| D03 | Use develop-v2, protect main | Isolate changes from production | Accepted |
| D04 | Premium corporate technology design; navy/teal/white | Supports both workforce and tech clients, preserves identity | Accepted |
| D05 | Three business divisions and product/portfolio showcases | Reflect broader company strategy | Accepted direction; details pending |
| D06 | Static frontend with approved external enquiry flows | Keep V2.0 simple and low-cost | Working assumption accepted in estimate; new backend out of scope |
| D07 | Remove security risks via reviewed compatible lockfile updates, no force | Preserve working baseline and verify changes | Implemented; verified local and remote develop-v2 at 4ad01b6 |
| D08 | Project documentation and 12-phase roadmap | Maintain handover, accountability, one task at a time | Accepted |
| D09 | Defer nonessential animation/dead dependency removal until implementation | Avoid destabilizing baseline; measure optimization later | Proposed |
| D10 | Separate job and training application destinations | Avoid routing applicants incorrectly | Required; destination confirmation pending |

Decision entry format: date, question, options, chosen option, rationale, impact, approver, evidence/commit, rollback or review date.
