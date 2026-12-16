export const marketingNavigation = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/#services" },
  { label: "Products", to: "/#products" },
  { label: "About", to: "/#about" },
  { label: "Careers", to: "/careers" },
  { label: "Anphix Learn", to: "/anphix-learn" },
] as const;

export const services = [
  {
    id: "recruitment",
    category: "Workforce Solutions",
    title: "Recruitment & Staffing",
    description: "Find the right people for your business with focused sourcing, screening and hiring support.",
    details: [
      "Permanent hiring and role-specific talent sourcing",
      "Specialized IT and non-IT recruitment",
      "Interview coordination and onboarding support",
    ],
  },
  {
    id: "hr",
    category: "Workforce Solutions",
    title: "HR & Workforce Support",
    description: "Build a more structured approach to hiring and workforce operations with practical, tailored support.",
    details: [
      "Recruitment process support and requirement planning",
      "Employer branding and HR advisory enquiries",
      "Verification and compliance support subject to agreed scope",
    ],
  },
  {
    id: "web",
    category: "Technology Solutions",
    title: "Website & E-commerce Development",
    description: "Create an online presence that communicates your value, showcases your offerings and turns interest into enquiries.",
    details: [
      "Responsive corporate and small business websites",
      "Product catalogues and e-commerce experiences",
      "Maintenance and enhancement discussions",
    ],
  },
  {
    id: "software",
    category: "Technology Solutions",
    title: "Software & Business Automation",
    description: "Simplify repetitive work with focused digital solutions built around your business processes.",
    details: [
      "Custom web applications and digital workflows",
      "Business dashboards and data-driven interfaces",
      "Requirements discovery and integration planning",
    ],
  },
  {
    id: "training",
    category: "Anphix Learn",
    title: "Technical Training",
    description: "Build practical technical knowledge through structured learning, exercises and relevant project work.",
    details: [
      "Explore current programme availability and course details",
      "Technical fundamentals and practical skill development",
      "Career-focused learning for aspiring professionals",
    ],
  },
  {
    id: "career",
    category: "Anphix Learn",
    title: "Career Development",
    description: "Present your capabilities with greater clarity and prepare for the next stage of your professional journey.",
    details: [
      "Resume and profile optimization",
      "Interview preparation and communication skills",
      "Career readiness support based on agreed requirements",
    ],
  },
] as const;

export const products = [
  {
    id: "dine",
    title: "Anphix Dine",
    audience: "Restaurants",
    description: "Give diners a quick way to explore your menu using a mobile-friendly QR experience.",
    features: ["Digital QR menus", "Menu categories and search", "Mobile-friendly experience"],
    status: "Live demo",
    url: "https://anphix-dine.netlify.app/demo",
  },
  {
    id: "venue",
    title: "Anphix Venue360",
    audience: "Event venues",
    description: "Showcase your venue, facilities and event spaces in a digital brochure that is easy to share.",
    features: ["Venue showcase", "Photo galleries and brochure", "Enquiry pathways"],
    status: "Live demo",
    url: "https://venue360.anphix.com",
  },
] as const;

export const plannedProducts = [
  { title: "Hospital Queue Management", status: "Planned", description: "A proposed digital queue and appointment solution." },
  { title: "Digital Wedding Invitations", status: "In development", description: "Customizable invitation experiences for wedding celebrations." },
] as const;
