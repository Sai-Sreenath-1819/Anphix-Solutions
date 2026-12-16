import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { services } from "../constants/marketingContent";
import { JOBS } from "../constants/jobs";
import { policyApproved, siteOrigin } from "../constants/siteConfig";

type Metadata = { title: string; description: string; index: boolean };
const homeDescription = "Anphix Solutions provides recruitment and workforce support, website development, digital business solutions, technical training and career development.";

function getMetadata(path: string): Metadata {
  if (path === "/") return { title: "Anphix Solutions | Talent, Technology, Transformation", description: homeDescription, index: true };
  if (path === "/services") return { title: "Our Services | Anphix Solutions", description: "Explore recruitment, workforce support, web development, software, maintenance, business digitization and career-focused learning.", index: true };
  if (/^\/services\/[^/]+$/.test(path)) {
    const service = services.find((item) => item.id === path.split("/")[2]);
    if (service) return { title: `${service.title} | Anphix Solutions`, description: service.description, index: true };
  }
  if (path === "/careers") return { title: "Careers & Career Enquiries | Anphix Solutions", description: "Explore commission-based freelance recruiter and business development opportunities and previously published job listings.", index: true };
  if (/^\/careers\/[^/]+$/.test(path)) {
    const job = JOBS.find((item) => String(item.id) === path.split("/")[2]);
    if (job?.status === "active") return { title: `${job.title} | Anphix Solutions`, description: job.summary + " Commission-based freelance role. Apply by email.", index: true };
    if (job) return { title: `${job.title} — Previous Listing | Anphix Solutions`, description: "Previously published role. Current availability has not been confirmed.", index: false };
  }
  if (path === "/anphix-learn") return { title: "Anphix Learn | Technical Training & Career Skills", description: "Explore technical learning pathways in AI, data engineering, analytics, software development, cloud, cybersecurity and enterprise platforms. Enquire for availability.", index: true };
  if (path === "/anphix-learn-apply") return { title: "Course Enquiries | Anphix Learn", description: "Request current course information and discuss enrolment availability.", index: false };
  if (path === "/contact") return { title: "Contact Us | Anphix Solutions", description: "Discuss your workforce, website, digital technology or learning requirements with Anphix Solutions.", index: true };
  if (path === "/privacy") return { title: "Privacy Notice | Anphix Solutions", description: "Information about website enquiries and personal information handling.", index: policyApproved };
  if (path === "/terms") return { title: "Website Terms | Anphix Solutions", description: "Information about the use of the Anphix Solutions website.", index: policyApproved };
  return { title: "Page Not Found | Anphix Solutions", description: "The requested page could not be found.", index: false };
}

function putMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

export default function SeoManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const meta = getMetadata(path);
    document.title = meta.title;
    putMeta("name", "description", meta.description);
    putMeta("name", "robots", meta.index ? "index, follow" : "noindex, follow");
    putMeta("property", "og:title", meta.title);
    putMeta("property", "og:description", meta.description);
    putMeta("property", "og:url", siteOrigin + path);
    putMeta("property", "og:image", siteOrigin + "/Anphix_Logo.png");
    putMeta("name", "twitter:title", meta.title);
    putMeta("name", "twitter:description", meta.description);
    putMeta("name", "twitter:image", siteOrigin + "/Anphix_Logo.png");
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (meta.index) {
      const el = canonical || document.createElement("link");
      el.rel = "canonical";
      el.href = siteOrigin + path;
      if (!canonical) document.head.appendChild(el);
    } else {
      canonical?.remove();
    }
  }, [pathname]);

  return null;
}
