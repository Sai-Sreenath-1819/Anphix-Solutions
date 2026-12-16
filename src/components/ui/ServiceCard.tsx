import type { ComponentType } from "react";
import { Link } from "react-router-dom";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

type ServiceCardProps = {
  id: string;
  title: string;
  category: string;
  description: string;
  details: readonly string[];
  icon: ComponentType;
  expanded: boolean;
  onToggle: () => void;
};

export default function ServiceCard({
  id, title, category, description, details, icon: Icon, expanded, onToggle,
}: ServiceCardProps) {
  return (
    <article className="service-card">
      <span className="service-icon" aria-hidden="true"><Icon /></span>
      <p className="service-category">{category}</p>
      <h3>{title}</h3>
      <p className="service-description">{description}</p>
      <div className="card-action-row"><Link className="text-link" to={`/services/${id}`}>View service <ArrowForwardIcon fontSize="small" /></Link></div>
      <button
        type="button"
        className="detail-button"
        aria-expanded={expanded}
        aria-controls={`details-${id}`}
        onClick={onToggle}
      >
        {expanded ? "Hide details" : "More details"}
        {expanded ? <RemoveIcon fontSize="small" /> : <AddIcon fontSize="small" />}
      </button>
      <div id={`details-${id}`} hidden={!expanded} className="service-details">
        <ul>{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        <Link className="text-link" to={`/contact?service=${id}`}>Discuss your needs <ArrowForwardIcon fontSize="small" /></Link>
      </div>
    </article>
  );
}
