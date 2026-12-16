import { Link } from "react-router-dom";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SectionHeading from "./ui/SectionHeading";

const commitments = [
  { title: "Understand first", text: "We start by understanding the problem, your priorities and the outcome you need." },
  { title: "Build with purpose", text: "We focus on solutions that fit your requirements, budget and everyday work." },
  { title: "Keep it practical", text: "We value transparent communication, thoughtful execution and continuous improvement." },
];

export default function About() {
  return (
    <section id="about" className="marketing-section" aria-labelledby="about-heading">
      <div className="marketing-container about-layout">
        <div>
          <SectionHeading id="about-heading" title="A growth partner for people and businesses" />
          <p className="about-intro">Anphix Solutions brings workforce services, technology solutions and learning together under one brand. Our goal is to help organizations solve practical business challenges while supporting individuals as they grow their skills and careers.</p>
          <p className="about-intro">We believe progress starts with the right people, the right approach and a commitment to meaningful outcomes.</p>
          <Link className="text-link" to="/#contact">Get to know us <ArrowForwardIcon fontSize="small" /></Link>
        </div>
        <div className="approach-panel">
          <h3>How we work</h3>
          {commitments.map((item) => (
            <div className="approach-item" key={item.title}>
              <CheckCircleOutlineIcon aria-hidden="true" />
              <div><h4>{item.title}</h4><p>{item.text}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
