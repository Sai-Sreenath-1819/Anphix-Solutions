import PageIntro from "../components/ui/PageIntro";
import { COMPANY_INFO } from "../constants/companyInfo";
import { policyApproved } from "../constants/siteConfig";

export default function Privacy() {
  return (
    <>
      <PageIntro title="Privacy notice" description="How information may be handled when you use the Anphix Solutions website or contact us." />
      <section className="marketing-section">
        <article className="marketing-container policy-content inner-content">
          {!policyApproved && <p className="notice-panel" role="note">Draft for owner review — not approved for public release. Confirm data handling, retention, provider details and applicable legal requirements before publication.</p>}
          <h2>Information you choose to share</h2>
          <p>Our enquiry interface asks for your name, email address, selected service and message. You may instead contact us by telephone, email or an available messaging channel. Please do not include passwords, identification documents, payment card information, medical details or other sensitive information in a general enquiry.</p>
          <h2>Purpose of enquiries</h2>
          <p>Information you submit may be used to understand your request, respond to questions, discuss service availability and arrange any agreed next steps. A website enquiry is not automatically an application, enrolment or service agreement.</p>
          <h2>How contact details are shared with us</h2>
          <p>Where the enquiry interface prepares an email, the information is passed to your email application as a draft and you decide whether to send it. Where online submission is enabled, the selected website form provider processes the submitted fields. Messaging and email services also have their own privacy practices. Website hosting may process ordinary technical logs as part of operating the site.</p>
          <h2>Retention and access</h2>
          <p>Information should be retained only for relevant enquiry and service purposes, or as required by applicable obligations. Access should be limited to those who need it to handle the enquiry.</p>
          {!policyApproved && <p className="notice-panel">Before approval: confirm actual recipients, provider arrangements, retention periods, access restrictions and deletion procedures.</p>}
          <h2>Your questions and requests</h2>
          <p>To ask about your information or request correction, access or removal where applicable, contact <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>. Requests should be handled according to the applicable requirements and verified procedures.</p>
          <h2>External links and updates</h2>
          <p>Third-party websites and communication services have their own policies. Review their terms before sharing information. This notice should be updated when our actual website or data handling practices change.</p>
        </article>
      </section>
    </>
  );
}
