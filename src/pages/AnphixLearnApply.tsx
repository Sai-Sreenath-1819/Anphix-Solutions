import { Link, useSearchParams } from "react-router-dom";
import PageIntro from "../components/ui/PageIntro";
import { courses } from "../constants/courseCatalog";

export default function Apply() {
  const [params] = useSearchParams();
  const selected = courses.find((course) => course.id === params.get("course"));

  return (
    <>
      <PageIntro title={selected ? selected.title + " enquiry" : "Course enquiries"} description="Request confirmed programme details and discuss the next available learning opportunity." trail={{ label: "Anphix Learn", to: "/anphix-learn" }} />
      <section className="marketing-section">
        <div className="marketing-container">
          <div className="inner-content">
            {selected ? (
              <div className="information-card">
                <h2>Request course information</h2>
                <p className="inner-category">{selected.level}</p>
                <p>{selected.summary}</p>
                <ul>{selected.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
                <p>We will confirm trainer and batch availability, duration, fees, schedule and curriculum before enrolment. An enquiry does not confirm a seat or guarantee certification or placement.</p>
                <Link className="marketing-button marketing-button--primary" to={`/contact?service=training&course=${selected.id}`}>Contact the learning team</Link>
              </div>
            ) : (
              <div className="content-grid course-grid">
                {courses.map((course) => <article className="information-card" key={course.id}><h2>{course.title}</h2><p>{course.summary}</p><Link className="marketing-button marketing-button--outline" to={`/contact?service=training&course=${course.id}`}>Request information</Link></article>)}
              </div>
            )}
          </div>
          <div className="section-actions"><Link className="text-link" to="/anphix-learn">View all courses</Link></div>
        </div>
      </section>
    </>
  );
}
