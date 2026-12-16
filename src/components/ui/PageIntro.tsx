import { Link } from "react-router-dom";

type PageIntroProps = {
  title: string;
  description: string;
  trail?: { label: string; to: string };
};

export default function PageIntro({ title, description, trail }: PageIntroProps) {
  return (
    <section className="inner-hero" aria-labelledby="page-heading">
      <div className="marketing-container inner-hero-content">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          {trail && <><Link to={trail.to}>{trail.label}</Link><span aria-hidden="true">/</span></>}
          <span aria-current="page">{title}</span>
        </nav>
        <h1 id="page-heading">{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
