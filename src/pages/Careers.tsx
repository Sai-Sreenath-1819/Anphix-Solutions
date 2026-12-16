import { useState } from "react";
import { Link } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import PageIntro from "../components/ui/PageIntro";
import { HR_EMAIL, JOBS, jobApplicationHref, type ActiveJob, type PreviousJob } from "../constants/jobs";

export default function Careers() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("");
  const departments = Array.from(new Set(JOBS.map((job) => job.department))).sort();
  const needle = query.trim().toLowerCase();
  const filtered = JOBS.filter((job) =>
    (!department || job.department === department) &&
    (!needle || [job.title, job.location, job.department, job.type, job.description].some((value) => value.toLowerCase().includes(needle)))
  );
  const current = filtered.filter((job): job is ActiveJob => job.status === "active");
  const previous = filtered.filter((job): job is PreviousJob => job.status === "previous");

  return (
    <>
      <PageIntro title="Careers" description="Explore current freelance opportunities with Anphix Solutions and previously published job listings." />
      <section className="marketing-section" aria-labelledby="listings-heading">
        <div className="marketing-container">
          <h2 id="listings-heading" className="inner-heading">Explore career opportunities</h2>
          <div className="filter-panel">
            <label className="form-field">
              <span>Search roles</span>
              <div className="search-field"><SearchIcon aria-hidden="true" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Role, location or skill" type="search" /></div>
            </label>
            <label className="form-field">
              <span>Department</span>
              <select value={department} onChange={(e) => setDepartment(e.target.value)}>
                <option value="">All departments</option>
                {departments.map((dep) => <option key={dep}>{dep}</option>)}
              </select>
            </label>
            <button type="button" className="marketing-button marketing-button--outline" onClick={() => {setQuery(""); setDepartment("");}}>Clear filters</button>
          </div>
          <p className="results-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? "listing" : "listings"} found ({current.length} current, {previous.length} previous)</p>
          {current.length > 0 && (
            <section className="career-group career-group--current" aria-labelledby="current-jobs-heading">
              <h3 id="current-jobs-heading" className="course-group-heading">Current freelance opportunities</h3>
              <p className="inner-lead">Both roles are commission-based, with no fixed monthly salary. Send your updated resume to <a className="text-link" href={`mailto:${HR_EMAIL}`}>{HR_EMAIL}</a>.</p>
              <div className="content-grid course-grid">
                {current.map((job) => (
                  <article className="information-card course-card job-card" key={job.id}>
                    <p className="inner-category">Commission-based freelance role</p>
                    <h4>{job.title}</h4>
                    <p>{job.location} · {job.department}</p>
                    <p>{job.summary}</p>
                    <div className="career-card-actions">
                      <Link className="marketing-button marketing-button--outline" to={`/careers/${job.id}`}>View role details</Link>
                      <a className="marketing-button marketing-button--primary" href={jobApplicationHref(job)}>Apply via Email</a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
          {previous.length > 0 && (
            <section className="career-group career-group--previous" aria-labelledby="previous-jobs-heading">
              <h3 id="previous-jobs-heading" className="course-group-heading">Previous job listings</h3>
              <p className="notice-panel" role="note">These listings were published previously. Current availability has not been confirmed. Please enquire about a role before submitting any application.</p>
              <div className="content-grid">
                {previous.map((job) => (
                  <article className="information-card course-card job-card" key={job.id}>
                    <p className="inner-category">Availability not confirmed</p>
                    <h4>{job.title}</h4>
                    <p>{job.location} · {job.type}</p>
                    <p>{job.department} · Posted {job.posted}</p>
                    <Link className="marketing-button marketing-button--outline" to={`/careers/${job.id}`}>View previous listing</Link>
                  </article>
                ))}
              </div>
            </section>
          )}
          {!filtered.length && <div className="empty-panel"><h3>No matching listings</h3><p>Try changing your filters, or contact us regarding career opportunities.</p></div>}
          <div className="section-actions"><Link className="text-link" to="/contact?service=career">Register career interest</Link></div>
        </div>
      </section>
    </>
  );
}
