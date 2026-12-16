# Mental Model — How the Site Works

Anphix Solutions is a marketing and information website. Think of it as a digital brochure with smart navigation and contact pathways, not a software platform with accounts and database.

## Five layers
1. Content: service, job, course, product and company data live in frontend constants. A developer updates the data and builds again.
2. Pages: React renders the appropriate screen for the URL; components break repeated layouts into smaller reusable parts.
3. Styling: Material UI theme controls shared colors, spacing and responsive rules; original logo assets provide identity.
4. Actions: visitors read details, search jobs locally, open live demo links, or contact/apply through approved external forms. Actual receipt depends on the external provider configuration.
5. Delivery: GitHub tracks revisions; Vite builds static files. Hosting serves them; production must deploy the reviewed branch only. A change on develop-v2 is not automatically a production release (verify hosting settings).

## Example
Visitor opens Products; a card for Dine says live QR menu demo; visitor clicks the known demo link. This does not create a restaurant order inside the corporate website. A prospect can open the approved enquiry path; there is no internal CRM in baseline.
Job seeker searches current static job data, opens a role and follows the approved application; application data is managed by the approved external form workflow, not the website database.

## Safe change map
New service description → typed content and relevant service page → test route/CTA.
Color or font → theme/design tokens → verify contrast across all pages.
New page → route + nav/footer links as needed → direct URL/404/mobile test.
New dependency → approved registry process → lockfile + test.
Contact changes → centralized company info + actual provider/recipient check → verify only authorized test messages.
Always read the current files, not just the diagram. If new backend is approved, update mental model, architecture and threat model before implementation.
