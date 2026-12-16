import { useState } from "react";
import { Link } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import PageIntro from "../components/ui/PageIntro";
import { courseCategories, courses } from "../constants/courseCatalog";

export default function Learn() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const needle = query.trim().toLowerCase();
  const filtered = courses.filter((course) =>
    (!category || course.category === category) &&
    (!needle || [course.title, course.summary, course.level, ...course.topics].some((value) => value.toLowerCase().includes(needle)))
  );

  return (
    <>
      <PageIntro title="Anphix Learn" description="Explore practical learning paths in data, AI, software, cloud, enterprise technologies and digital skills." />
      <section className="marketing-section" aria-labelledby="courses-heading">
        <div className="marketing-container">
          <h2 id="courses-heading" className="inner-heading">Explore our course catalogue</h2>
          <p className="inner-lead">Find a learning pathway that fits your goals. Enquire for confirmed trainer availability, upcoming batches, fees, duration and curriculum.</p>
          <div className="filter-panel">
            <label className="form-field">
              <span>Search courses</span>
              <div className="search-field">
                <SearchIcon aria-hidden="true" />
                <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Course or skill" />
              </div>
            </label>
            <label className="form-field">
              <span>Learning area</span>
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                <option value="">All learning areas</option>
                {courseCategories.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
              </select>
            </label>
            <button className="marketing-button marketing-button--outline" type="button" onClick={() => { setQuery(""); setCategory(""); }}>Clear filters</button>
          </div>
          <p className="results-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? "course" : "courses"} found</p>
          {filtered.length ? (
            <div className="course-groups">
              {courseCategories.map((group) => {
                const groupCourses = filtered.filter((course) => course.category === group.id);
                if (!groupCourses.length) return null;
                return (
                  <section className="course-group" key={group.id} aria-labelledby={`learn-${group.id}`}>
                    <h3 id={`learn-${group.id}`} className="course-group-heading">{group.title}</h3>
                    <div className="content-grid course-grid">
                      {groupCourses.map((course) => (
                        <article key={course.id} className="information-card course-card">
                          <span className="service-icon" aria-hidden="true"><SchoolOutlinedIcon /></span>
                          <p className="inner-category">{course.level}</p>
                          <h4>{course.title}</h4>
                          <p>{course.summary}</p>
                          <ul>{course.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
                          <Link className="marketing-button marketing-button--outline" to={`/anphix-learn-apply?course=${course.id}`}>Enquire about course</Link>
                        </article>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="empty-panel"><h3>No matching courses</h3><p>Try a different search or learning area.</p></div>
          )}
          <div className="notice-panel" role="note">Course topics and learning levels are indicative. Individual programmes are subject to trainer and batch availability. An enquiry does not guarantee enrolment, certification or job placement.</div>
        </div>
      </section>
    </>
  );
}
