import { Link } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Hero from "../components/Hero";
import Services from "../components/Services";
import ProductShowcase from "../components/ProductShowcase";
import About from "../components/About";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <ProductShowcase />
      <About />
      <section className="marketing-cta" aria-labelledby="next-step-heading">
        <div className="marketing-container cta-layout">
          <div>
            <h2 id="next-step-heading">Let's take the next step together.</h2>
            <p>Tell us what you want to achieve. We'll help you explore the right way forward.</p>
          </div>
          <Link className="marketing-button marketing-button--primary" to="/#contact">
            Start a Conversation <ArrowForwardIcon fontSize="small" />
          </Link>
        </div>
      </section>
      <Contact />
    </>
  );
}
