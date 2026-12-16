import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import SectionHeading from "./ui/SectionHeading";
import { COMPANY_INFO } from "../constants/companyInfo";
import { services } from "../constants/marketingContent";
import { courses } from "../constants/courseCatalog";
import { JOBS } from "../constants/jobs";
import { canSubmitEnquiries, whatsappNumber } from "../constants/enquiryConfig";

type Status = { kind: "idle" | "sending" | "success" | "error" | "draft"; text: string };
type Enquiry = { name: string; email: string; service: string; message: string };

export default function Contact() {
  const [params] = useSearchParams();
  const initialService = services.find((service) => service.id === params.get("service"));
  const course = courses.find((item) => item.id === params.get("course"));
  const job = JOBS.find((item) => String(item.id) === params.get("job"));
  const [enquiry, setEnquiry] = useState<Enquiry>({
    name: "", email: "", service: initialService?.id || "",
    message: course ? `I would like to enquire about ${course.title}.` : job ? `I would like to enquire about opportunities related to ${job.title}.` : "",
  });
  const [status, setStatus] = useState<Status>({ kind: "idle", text: "" });

  function update(field: keyof Enquiry, value: string) {
    setEnquiry((previous) => ({ ...previous, [field]: value }));
    if (status.kind !== "sending") setStatus({ kind: "idle", text: "" });
  }

  const serviceLabel = services.find((service) => service.id === enquiry.service)?.title || "General enquiry";
  const draft = `Name: ${enquiry.name.trim()}\nEmail: ${enquiry.email.trim()}\nService: ${serviceLabel}\n\n${enquiry.message.trim()}`;
  const emailLink = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent("Anphix Solutions — " + serviceLabel)}&body=${encodeURIComponent(draft)}`;
  const whatsappLink = whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Anphix Solutions, I would like to discuss " + (enquiry.service ? serviceLabel : "your services") + ".")}` : "";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.kind === "sending") return;
    if (!enquiry.name.trim() || !enquiry.email.trim() || !enquiry.message.trim()) {
      setStatus({ kind: "error", text: "Please fill in your name, email address and message." });
      return;
    }
    if (!canSubmitEnquiries) {
      window.location.href = emailLink;
      setStatus({ kind: "draft", text: "An email draft has been requested. Review and send it in your email app. No message has been submitted through this website." });
      return;
    }
    const honeypot = new FormData(event.currentTarget).get("bot-field");
    setStatus({ kind: "sending", text: "Submitting your enquiry…" });
    const data = new URLSearchParams({
      "form-name": "business-enquiry",
      "bot-field": typeof honeypot === "string" ? honeypot : "",
      name: enquiry.name.trim(),
      email: enquiry.email.trim(),
      service: serviceLabel,
      message: enquiry.message.trim(),
    });

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: data.toString(),
      });
      if (!response.ok) throw new Error("Submission not accepted");
      setStatus({ kind: "success", text: "The website accepted your enquiry. If you need to follow up, contact us directly by email." });
      setEnquiry({ name: "", email: "", service: "", message: "" });
    } catch {
      setStatus({ kind: "error", text: "We could not confirm your submission. Please try again or use the direct email option below." });
    }
  }

  return (
    <section id="contact" className="marketing-section marketing-section--tinted" aria-labelledby="contact-heading">
      <div className="marketing-container">
        <SectionHeading id="contact-heading" title="Let's discuss your requirements" description="Contact our team about workforce solutions, technology services or learning. Tell us what you need and we can discuss the next steps." />
        <div className="contact-layout">
          <aside className="contact-panel">
            <h3>Get in touch</h3>
            <a className="contact-method" href={`mailto:${COMPANY_INFO.email}`}><EmailOutlinedIcon aria-hidden="true" /><span><strong>Email</strong>{COMPANY_INFO.email}</span></a>
            <a className="contact-method" href={`tel:${COMPANY_INFO.phone.replace(/\s/g, "")}`}><PhoneOutlinedIcon aria-hidden="true" /><span><strong>Phone</strong>{COMPANY_INFO.phone}</span></a>
            {whatsappLink && <a className="marketing-button marketing-button--outline" href={whatsappLink} target="_blank" rel="noopener noreferrer"><WhatsAppIcon fontSize="small" /> WhatsApp enquiry<span className="sr-only"> (opens in a new tab)</span></a>}
            <p className="contact-location">{COMPANY_INFO.address}</p>
            <p className="small-note">Please share only the details needed for your enquiry. Do not send passwords, payment information, identity documents or other sensitive information.</p>
          </aside>
          <form className="enquiry-form information-card" name="business-enquiry" method="POST" onSubmit={submit}>
            <h3>Send an enquiry</h3>
            <input type="hidden" name="form-name" value="business-enquiry" />
            <p hidden><label>Leave this field empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
            <label className="form-field"><span>Your name</span><input name="name" value={enquiry.name} onChange={(e) => update("name", e.target.value)} autoComplete="name" maxLength={100} required disabled={status.kind === "sending"} /></label>
            <label className="form-field"><span>Email address</span><input name="email" type="email" value={enquiry.email} onChange={(e) => update("email", e.target.value)} autoComplete="email" maxLength={254} required disabled={status.kind === "sending"} /></label>
            <label className="form-field"><span>What can we help with?</span><select name="service" value={enquiry.service} onChange={(e) => update("service", e.target.value)} disabled={status.kind === "sending"}><option value="">General enquiry</option>{services.map((service) => <option key={service.id} value={service.id}>{service.title}</option>)}</select></label>
            <label className="form-field"><span>Your message</span><textarea name="message" rows={5} value={enquiry.message} onChange={(e) => update("message", e.target.value)} maxLength={2000} required disabled={status.kind === "sending"} /></label>
            <p className="small-note">{canSubmitEnquiries ? "Your enquiry will be sent to the configured website form service." : "This form prepares an email in your email app. You choose when to send it."}</p>
            <button className="marketing-button marketing-button--primary" type="submit" disabled={status.kind === "sending"}>{status.kind === "sending" ? "Submitting…" : canSubmitEnquiries ? "Submit enquiry" : "Prepare email"}</button>
            {status.text && <p role={status.kind === "error" ? "alert" : "status"} className={`form-status form-status--${status.kind}`}>{status.text}</p>}
            {status.kind === "error" && <a className="text-link" href={emailLink}>Open email instead</a>}
          </form>
        </div>
      </div>
    </section>
  );
}
