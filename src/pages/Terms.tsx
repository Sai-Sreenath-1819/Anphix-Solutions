import PageIntro from "../components/ui/PageIntro";
import { COMPANY_INFO } from "../constants/companyInfo";
import { policyApproved } from "../constants/siteConfig";

export default function Terms() {
  return (
    <>
      <PageIntro title="Website terms" description="Information about using the Anphix Solutions website and making service enquiries." />
      <section className="marketing-section">
        <article className="marketing-container policy-content inner-content">
          {!policyApproved && <p className="notice-panel" role="note">Draft for owner review — not approved for public release. Review actual business practices and obtain appropriate legal advice where needed.</p>}
          <h2>Website information</h2>
          <p>This website provides general information about workforce services, technology solutions and learning opportunities. Descriptions are intended to assist enquiries and do not represent a guaranteed offer or agreed deliverable.</p>
          <h2>Service agreements</h2>
          <p>Project scope, deliverables, timelines, fees, responsibilities and any applicable service terms are agreed separately with the customer. Submission of an enquiry alone does not create a service agreement.</p>
          <h2>Careers and learning</h2>
          <p>Previously published job listings are shown with an availability notice where current status is unconfirmed. A career enquiry does not guarantee an active vacancy, interview or job offer. Course availability, fees, curriculum, dates and enrolment conditions are confirmed separately; training does not guarantee employment.</p>
          <h2>Appropriate use</h2>
          <p>Please use this website for legitimate enquiries and information. Do not attempt to disrupt its operation, access restricted areas, abuse forms or submit another person's confidential information without appropriate authorization.</p>
          <h2>External destinations</h2>
          <p>Links and communication services provided by third parties may have their own availability and terms. Review them before use. We do not control third-party websites or communication platforms.</p>
          <h2>Brand and content</h2>
          <p>The Anphix brand assets and website content are provided for information about our services. Please obtain permission for use of brand materials beyond ordinary reference and any rights allowed by law.</p>
          <h2>Contact</h2>
          <p>Questions about these website terms or service arrangements can be directed to <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>.</p>
        </article>
      </section>
    </>
  );
}
