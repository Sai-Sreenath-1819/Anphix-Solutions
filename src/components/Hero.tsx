import { Link } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function Hero() {
  return (
    <section id="home" className="marketing-hero" aria-labelledby="hero-heading">
      <div className="marketing-container hero-layout">
        <div className="hero-copy">
          <p className="hero-kicker">Workforce • Technology • Learning</p>
          <h1 id="hero-heading">Empowering businesses.<br /><span>Building the future.</span></h1>
          <p>From finding the right talent to building practical digital solutions, Anphix Solutions helps businesses grow, operate efficiently, and adapt to a changing world.</p>
          <div className="hero-actions">
            <Link to="/#services" className="marketing-button marketing-button--primary">
              Explore Solutions <ArrowForwardIcon fontSize="small" />
            </Link>
            <Link to="/#contact" className="marketing-button marketing-button--light-outline">
              Discuss Your Project
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
