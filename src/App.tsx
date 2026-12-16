import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Careers from "./pages/Careers";
import JobDetails from "./pages/JobDetails";
import Learn from "./pages/Learn";
import Apply from "./pages/AnphixLearnApply";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetails from "./pages/ServiceDetails";
import ContactPage from "./pages/ContactPage";
import "./styles/marketing.css";
import "./styles/innerPages.css";

function NotFound() {
  return (
    <section className="marketing-section not-found">
      <div className="marketing-container">
        <p className="marketing-kicker">Page not found</p>
        <h1>Let's get you back on track.</h1>
        <p>The page may have moved or is no longer available.</p>
        <Link className="marketing-button marketing-button--primary" to="/">
          Return to homepage
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (hash) {
        const target = document.getElementById(hash.slice(1));
        if (target) {
          target.scrollIntoView({ block: "start" });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  return (
    <div className="anphix-site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="anphix-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:serviceId" element={<ServiceDetails />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/:jobId" element={<JobDetails />} />
          <Route path="/anphix-learn" element={<Learn />} />
          <Route path="/anphix-learn-apply" element={<Apply />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
