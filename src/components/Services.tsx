import { useState, type ComponentType } from "react";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import AssignmentIndOutlinedIcon from "@mui/icons-material/AssignmentIndOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import AnalyticsOutlinedIcon from "@mui/icons-material/AnalyticsOutlined";
import { Link } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { services } from "../constants/marketingContent";
import SectionHeading from "./ui/SectionHeading";
import ServiceCard from "./ui/ServiceCard";

type ServiceId = typeof services[number]["id"];

const icons: Record<ServiceId, ComponentType> = {
  recruitment: GroupsOutlinedIcon,
  hr: AssignmentIndOutlinedIcon,
  web: LanguageOutlinedIcon,
  software: SettingsOutlinedIcon,
  maintenance: BuildOutlinedIcon,
  digitization: AnalyticsOutlinedIcon,
  training: SchoolOutlinedIcon,
  career: TrendingUpOutlinedIcon,
};
const divisions = [
  { id: "workforce", category: "Workforce Solutions", description: "Recruitment and practical workforce support." },
  { id: "technology", category: "Technology Solutions", description: "Web, software, digitization and ongoing technical support." },
  { id: "learning", category: "Anphix Learn", description: "Structured technical learning and career-readiness support." },
] as const;

export default function Services() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="services" className="marketing-section" aria-labelledby="services-heading">
      <div className="marketing-container">
        <SectionHeading id="services-heading" title="Solutions for your business." description="Choose the expertise you need, whether you're building a team, improving a digital process or planning your next career step." />
        <div className="service-divisions">
          {divisions.map((division) => (
            <section key={division.id} id={division.id} className="service-division" aria-labelledby={`division-${division.id}`}>
              <div className="division-heading"><h3 id={`division-${division.id}`}>{division.category}</h3><p>{division.description}</p></div>
              <div className="division-service-grid">
                {services.filter((service) => service.category === division.category).map((service) => (
                  <ServiceCard key={service.id} {...service} icon={icons[service.id]} expanded={expanded === service.id}
                    onToggle={() => setExpanded(expanded === service.id ? null : service.id)} />
                ))}
              </div>
            </section>
          ))}
        </div>
        <div className="section-actions"><Link className="text-link" to="/#contact">Tell us what your business needs <ArrowForwardIcon fontSize="small" /></Link></div>
      </div>
    </section>
  );
}
