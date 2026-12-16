import { Link } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";

const divisions = [
  { title: "Workforce Solutions", description: "Build stronger teams.", to: "/services#workforce", Icon: GroupsOutlinedIcon },
  { title: "Technology Solutions", description: "Create smarter business operations.", to: "/services#technology", Icon: LanguageOutlinedIcon },
  { title: "Learning & Career", description: "Develop practical, career-ready skills.", to: "/anphix-learn", Icon: SchoolOutlinedIcon },
] as const;

export default function Hero() {
  return (
    <section id="home" className="marketing-hero" aria-labelledby="hero-heading">
      <div className="marketing-container hero-layout hero-layout--modern">
        <div className="hero-copy">
          <p className="hero-kicker">Talent. Technology. Transformation.</p>
          <h1 id="hero-heading">Build stronger teams.<br /><span>Grow smarter businesses.</span></h1>
          <p>Anphix Solutions brings workforce services, digital technology and professional learning together to support practical, sustainable business growth.</p>
          <div className="hero-actions">
            <Link to="/#services" className="marketing-button marketing-button--primary">
              Explore Our Services <ArrowForwardIcon fontSize="small" />
            </Link>
            <Link to="/#contact" className="marketing-button marketing-button--light-outline">
              Discuss Your Requirements
            </Link>
          </div>
        </div>
        <nav className="hero-divisions" aria-label="Explore business divisions">
          {divisions.map(({ title, description, to, Icon }) => (
            <Link to={to} key={title} className="hero-division-link">
              <span className="hero-division-icon"><Icon aria-hidden="true" /></span>
              <span className="hero-division-text"><strong>{title}</strong><span>{description}</span></span>
              <ArrowOutwardIcon className="hero-division-arrow" aria-hidden="true" fontSize="small" />
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
