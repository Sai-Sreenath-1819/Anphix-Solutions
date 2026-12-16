import { Link, useParams } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PageIntro from "../components/ui/PageIntro";
import { services } from "../constants/marketingContent";
import { serviceDetails } from "../constants/serviceDetails";

export default function ServiceDetails() {
  const { serviceId } = useParams();
  const service = services.find((item) => item.id === serviceId);

  if (!service) {
    return (
      <section className="marketing-section">
        <div className="marketing-container empty-panel">
          <h1>Service not found</h1><p>Browse the services currently listed on our website.</p>
          <Link className="marketing-button marketing-button--primary" to="/services">View services</Link>
        </div>
      </section>
    );
  }

  const detail = serviceDetails[service.id];
  return (
    <>
      <PageIntro title={service.title} description={detail.summary} trail={{ label: "Services", to: "/services" }} />
      <section className="marketing-section">
        <div className="marketing-container inner-layout">
          <article className="inner-content">
            <p className="inner-category">{service.category}</p>
            <h2>How we can help</h2>
            <p>{service.description}</p>
            <div className="capability-grid">
              {detail.capabilities.map((item) => (
                <div className="information-card" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></div>
              ))}
            </div>
            <h2>Our approach</h2>
            <ol className="process-list">
              <li><strong>Understand.</strong> Discuss your goals, current situation and constraints.</li>
              <li><strong>Align.</strong> Agree the scope, responsibilities, expectations and next steps.</li>
              <li><strong>Execute.</strong> Work through the agreed services with clear communication.</li>
            </ol>
          </article>
          <aside className="inner-sidebar">
            <h2>Who this is for</h2>
            <p>{detail.audience}</p>
            <h3>What we aim to support</h3>
            <ul>{detail.outcomes.map((item) => <li key={item}>{item}</li>)}</ul>
            <Link className="marketing-button marketing-button--primary" to={`/contact?service=${service.id}`}>Discuss your requirements <ArrowForwardIcon fontSize="small" /></Link>
            {service.id === "training" && <Link className="text-link" to="/anphix-learn">Explore courses</Link>}
          </aside>
        </div>
      </section>
    </>
  );
}
