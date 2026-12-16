# User Journeys & Data Flow

## Existing routes and boundaries
Visitors see static frontend data; no application-owned accounts, database or payments.
Home → Services details / About / Contact. Careers → search/filter static JOBS → job detail → external embedded form. Learn → courses → external embedded form. Contact → client form → POST / with name/email/message → status based on HTTP response. Actual Netlify form detection, capture and delivery are unverified. Existing career and Learn embeds share an external form URL; distinguish the destinations.

## V2.0 journeys (planned)
Business: landing page → service category → detailed benefits and scope → contact with service context or direct approved WhatsApp enquiry → visible next step.
Product: Home/Products → read status/features → open correct live demo in a clear link → return / request quote.
Jobs: Careers → filter/search → active role → detail → job-specific application link or approved central application with job reference. Closed roles are marked closed; show logical empty state.
Learn: browse courses → review confirmed fees/duration → select course → enrol using approved course-specific form.
General: any route → global nav → contact/footer → accessible form, confirmation/failure; unknown route → 404 → home.
Mobile navigation should use same destination map and manage focus on close. Direct URLs, back/forward and hash navigation must work.

## Data stewardship
Public static content → bundle. Visitor details → approved external form endpoint only, with transparent notice and minimum fields. Display success only after a verified accepted response; receipt/delivery is a distinct backend/provider concern. Avoid logging personal submissions. Define recipients, access, retention and deletion with owner; confirm form links and collection permissions before launch. Never collect medical, payment or identity document data in this marketing site.
