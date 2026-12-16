export const marketingNavigation = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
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
      "Search-friendly structure and enquiry-focused design",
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
    id: "maintenance",
    category: "Technology Solutions",
    title: "Website Maintenance & Technical Support",
    description: "Keep your existing website useful, up to date and easier to manage with support tailored to your requirements.",
    details: [
      "Content updates, bug fixes and usability refinements",
      "Hosting, domain and site health review",
      "Performance and security-focused maintenance planning",
    ],
  },
  {
    id: "digitization",
    category: "Technology Solutions",
    title: "Business Digitization & Reporting",
    description: "Move everyday manual processes towards organized digital records, simpler enquiry handling and clearer business information.",
    details: [
      "Digital forms, catalogues and workflow planning",
      "Business dashboards and reporting requirements",
      "Process improvement and practical automation planning",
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
