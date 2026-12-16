import { Link } from "react-router-dom";
import PageIntro from "../components/ui/PageIntro";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import { courses } from "../constants/courseCatalog";

export default function Learn() {
  return (
    <>
      <PageIntro title="Anphix Learn" description="Build practical knowledge, develop technical confidence and take a structured approach to your career growth." />
      <section className="marketing-section" aria-labelledby="courses-heading">
        <div className="marketing-container">
          <h2 id="courses-heading" className="inner-heading">Explore our course catalogue</h2>
          <p className="inner-lead">Enquire about course availability, upcoming batches, exact duration, fees and curriculum before enrolling.</p>
          <div className="content-grid course-grid">
            {courses.map((course) => (
              <article key={course.id} className="information-card course-card">
                <span className="service-icon" aria-hidden="true"><SchoolOutlinedIcon /></span>
                <h3>{course.title}</h3>
                <p>{course.summary}</p>
                <ul>{course.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
                <Link className="marketing-button marketing-button--outline" to={`/anphix-learn-apply?course=${course.id}`}>Enquire about course</Link>
              </article>
            ))}
          </div>
          <div className="notice-panel">Course topics are indicative. We will confirm the current programme details as part of your enquiry; no seat or placement is guaranteed.</div>
        </div>
      </section>
    </>
  );
}
