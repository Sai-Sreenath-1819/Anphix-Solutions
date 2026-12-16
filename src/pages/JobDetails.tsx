import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { JOBS } from "../constants/jobs";
import PageIntro from "../components/ui/PageIntro";

export default function JobDetails() {
  const { jobId } = useParams();
  const job = JOBS.find((item) => String(item.id) === jobId);
  if (!job) return (
    <section className="marketing-section">
      <div className="marketing-container empty-panel">
        <h1>Listing not found</h1><p>This listing may have been removed.</p>
        <Link className="marketing-button marketing-button--primary" to="/careers">Return to Careers</Link>
      </div>
    </section>
  );

  return (
    <>
      <PageIntro title={job.title} description={`${job.location} · ${job.department} · ${job.type}`} trail={{ label: "Careers", to: "/careers" }} />
      <section className="marketing-section">
        <div className="marketing-container inner-layout">
          <div className="inner-content">
            <p className="notice-panel" role="note">Previous listing — posted {job.posted}. Current availability has not been confirmed.</p>
            <h2>Original role description</h2>
            <div className="job-markdown"><ReactMarkdown>{job.description}</ReactMarkdown></div>
          </div>
          <aside className="inner-sidebar">
            <h2>Interested in this role?</h2>
            <p>Ask whether similar opportunities are available. This is an enquiry, not a confirmed job application.</p>
            <Link className="marketing-button marketing-button--primary" to={`/contact?service=career&job=${job.id}`}>Enquire about this role</Link>
            <Link className="text-link" to="/careers">Browse previous listings</Link>
          </aside>
        </div>
      </section>
    </>
  );
}
