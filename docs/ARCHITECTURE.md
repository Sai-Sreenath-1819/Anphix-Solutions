# Application Architecture

## Existing (uploaded source cd5a0f7)
src/main.tsx — React StrictMode, ThemeProvider, BrowserRouter
src/App.tsx — routes, Navbar, Footer and forced 800 ms loading screen
src/pages/Home.tsx — Hero → Services → About → Contact
src/pages/Careers.tsx — static JOBS, Fuse fuzzy search, department filter
src/pages/JobDetails.tsx — route parameter, Markdown description, embedded Google Form
src/pages/Learn.tsx → AnphixLearnApply.tsx — static course content and embedded Google Form
src/components/ — reusable navbar, hero, services, footer, contact, about; unused FlipCard
src/constants/ — company information, services, jobs, course content, nav, social links, obsolete EmailJS settings
src/hooks/useNavigation.ts — scroll navigation and active section handling
src/assets/ and public/ — logos, hero animation, icons
src/theme.ts — MUI styling

## Existing routes
/ ; /careers ; /careers/:jobId ; /anphix-learn ; /anphix-learn-apply
No wildcard 404 route in baseline. No local database or account authentication. Contact posts form-encoded data to /; form collection needs actual hosting verification. Careers and Learn use the same external form URL in the original code; verify separate destinations.

## Proposed topology (not implemented)
Browser → App layout + route router → page/feature components → typed content data
Shared components: shell, service cards, product/status cards, CTA, form state, footer.
Pages: Home, About, Services index/detail, Products index/detail or external demo CTA, Portfolio, Careers/JobDetails, Learn/Apply, Contact, privacy/terms, NotFound.
External boundaries: approved form provider; verified social links; demo domains; email/tel/WhatsApp links.
Prefer smaller reusable modules, lazy routes when appropriate and centralized branding/tokens. Keep contact configuration and product/demo statuses in one source of truth. Avoid duplication and unnecessary database.
