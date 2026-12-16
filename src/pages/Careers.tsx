import { useState } from "react";
import { Link } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import PageIntro from "../components/ui/PageIntro";
import { JOBS } from "../constants/jobs";

export default function Careers() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("");
  const departments = Array.from(new Set(JOBS.map((job) => job.department))).sort();
  const needle = query.trim().toLowerCase();
  const filtered = JOBS.filter((job) =>
    (!department || job.department === department) &&
    (!needle || [job.title, job.location, job.department, job.type, job.description].some((value) => value.toLowerCase().includes(needle)))
  );

  return (
    <>
      <PageIntro title="Careers" description="Explore previously published roles and connect with us if you would like to discuss future career opportunities." />
      <section className="marketing-section" aria-labelledby="listings-heading">
        <div className="marketing-container">
          <h2 id="listings-heading" className="inner-heading">Previous job listings</h2>
          <p className="notice-panel" role="note">These listings were published previously. Current availability has not been confirmed. Please enquire about a role before submitting any application.</p>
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
          <p className="results-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? "listing" : "listings"} found</p>
          {filtered.length ? <div className="content-grid">
            {filtered.map((job) => (
              <article className="information-card job-card" key={job.id}>
                <p className="inner-category">Availability not confirmed</p>
                <h3>{job.title}</h3>
                <p>{job.location} · {job.type}</p>
                <p>{job.department} · Posted {job.posted}</p>
                <Link className="marketing-button marketing-button--outline" to={`/careers/${job.id}`}>View previous listing</Link>
              </article>
            ))}
          </div> : <div className="empty-panel"><h3>No matching listings</h3><p>Try changing your filters, or contact us regarding career opportunities.</p></div>}
          <div className="section-actions"><Link className="text-link" to="/contact?service=career">Register career interest</Link></div>
        </div>
      </section>
    </>
  );
}
