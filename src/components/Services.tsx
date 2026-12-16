import { useState } from "react";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import AssignmentIndOutlinedIcon from "@mui/icons-material/AssignmentIndOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import { Link } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { services } from "../constants/marketingContent";
import SectionHeading from "./ui/SectionHeading";
import ServiceCard from "./ui/ServiceCard";

const icons = [GroupsOutlinedIcon, AssignmentIndOutlinedIcon, LanguageOutlinedIcon, SettingsOutlinedIcon, SchoolOutlinedIcon, TrendingUpOutlinedIcon] as const;

export default function Services() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="services" className="marketing-section" aria-labelledby="services-heading">
      <div className="marketing-container">
        <SectionHeading
          id="services-heading"
          title="Solutions built around your business"
          description="Whether you need the right people, effective software or practical learning, start with the outcome you want to achieve."
        />
        <div className="division-grid" aria-label="Our business divisions">
          <div><GroupsOutlinedIcon aria-hidden="true" /><strong>Workforce Solutions</strong><span>Find and develop talent</span></div>
          <div><LanguageOutlinedIcon aria-hidden="true" /><strong>Technology Solutions</strong><span>Build better digital experiences</span></div>
          <div><SchoolOutlinedIcon aria-hidden="true" /><strong>Anphix Learn</strong><span>Develop career-ready skills</span></div>
        </div>
        <div className="service-grid">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              {...service}
              icon={icons[index]}
              expanded={expanded === service.id}
              onToggle={() => setExpanded(expanded === service.id ? null : service.id)}
            />
          ))}
        </div>
        <div className="section-actions">
          <Link className="text-link" to="/#contact">Tell us what your business needs <ArrowForwardIcon fontSize="small" /></Link>
        </div>
      </div>
    </section>
  );
}
