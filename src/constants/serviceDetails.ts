import { services } from "./marketingContent";

type ServiceId = typeof services[number]["id"];

type Detail = {
  summary: string;
  audience: string;
  capabilities: { title: string; text: string }[];
  outcomes: string[];
};

export const serviceDetails: Record<ServiceId, Detail> = {
  recruitment: {
    summary: "Hire with clarity, consistency and a sourcing approach built around the requirements of your organization.",
    audience: "Employers, growing teams and recruitment partners looking for qualified candidates.",
    capabilities: [
      { title: "Requirement discovery", text: "Understand the role, required experience, technical skills, work model and hiring expectations." },
      { title: "Candidate sourcing", text: "Source relevant talent for IT and non-IT requirements using an agreed search approach." },
      { title: "Screening and coordination", text: "Review profiles against the stated criteria and help coordinate the interview and feedback process." },
      { title: "Hiring support", text: "Discuss selection, offer coordination and onboarding support based on the engagement." },
    ],
    outcomes: ["Clearer recruitment priorities", "Relevant candidate profiles", "A more structured selection process"],
  },
  hr: {
    summary: "Support workforce decisions with practical processes, clear documentation and a service scope tailored to your organization.",
    audience: "Small and growing businesses, HR teams and employers needing additional workforce support.",
    capabilities: [
      { title: "Hiring process support", text: "Help define the recruitment workflow, responsibilities and candidate communication." },
      { title: "Workforce planning discussion", text: "Understand staffing priorities and identify the type of support that fits the business." },
      { title: "Employer branding", text: "Discuss how job information and the employer experience can be communicated consistently." },
      { title: "Coordinated compliance enquiries", text: "Explore documentation, verification and compliance-related needs; specific services depend on the agreed scope and available qualified partners." },
    ],
    outcomes: ["Better-defined processes", "Consistent hiring communication", "Clarity on support responsibilities"],
  },
  web: {
    summary: "Make your business easier to discover, understand and contact with a digital experience designed around your customers.",
    audience: "Small businesses, established organizations, shops, service providers and startups.",
    capabilities: [
      { title: "Corporate and business websites", text: "Design clear, responsive pages that explain services, build credibility and guide visitors towards enquiries." },
      { title: "E-commerce and catalogues", text: "Discuss product presentation, catalogue management and suitable order workflows based on business needs." },
      { title: "Mobile-first design", text: "Prioritize readable content, accessible navigation and convenient actions across screen sizes." },
      { title: "Maintenance and improvements", text: "Plan updates, hosting arrangements and future refinements within an agreed scope." },
    ],
    outcomes: ["Clearer online presence", "Better visitor navigation", "A relevant enquiry or ordering pathway"],
  },
  software: {
    summary: "Reduce unnecessary manual effort by identifying the right digital workflow before building a solution.",
    audience: "Organizations looking to improve a repetitive process, internal workflow or business interface.",
    capabilities: [
      { title: "Discovery and process mapping", text: "Understand the existing process, data requirements and users before recommending a technical approach." },
      { title: "Custom web applications", text: "Discuss interfaces and features that support the specific work your team needs to do." },
      { title: "Workflow automation", text: "Identify repetitive activities and explore practical ways to reduce manual steps." },
      { title: "Dashboards and integrations", text: "Scope reporting interfaces and integrations with systems, subject to access and feasibility." },
    ],
    outcomes: ["Clearly defined requirements", "A simpler target workflow", "A solution designed around practical use"],
  },
  maintenance: {
    summary: "Support the long-term usefulness of your website through planned updates, practical troubleshooting and ongoing improvements.",
    audience: "Businesses with an existing website, including small teams without dedicated web support.",
    capabilities: [
      { title: "Content and usability", text: "Discuss updates to service information, navigation, contact details and mobile usability." },
      { title: "Website health", text: "Review performance, accessibility, broken links and technical issues as part of the agreed maintenance scope." },
      { title: "Hosting and domain support", text: "Help identify hosting or domain configuration issues, subject to authorized access." },
      { title: "Maintenance planning", text: "Agree responsibilities, update frequency, backup arrangements and support expectations before work begins." },
    ],
    outcomes: ["A clearer maintenance plan", "More current website information", "Prioritized technical improvements"],
  },
  digitization: {
    summary: "Make everyday business information easier to capture, organize and use by identifying practical digital improvements.",
    audience: "Small and growing businesses using manual records, spreadsheets or disconnected processes.",
    capabilities: [
      { title: "Process assessment", text: "Map how work, information and customer enquiries flow through your business." },
      { title: "Digital records and forms", text: "Discuss appropriate ways to collect and organize necessary business information with clear access responsibilities." },
      { title: "Reporting and dashboards", text: "Define the measures, source data and views needed for better operational visibility." },
      { title: "Practical integrations", text: "Explore feasible automation and integration options, including their cost and ongoing support needs." },
    ],
    outcomes: ["More organized information", "Clearer business reporting needs", "Prioritized digitization opportunities"],
  },
  training: {
    summary: "Build a foundation in technical concepts, develop hands-on practice and explore skills relevant to your career goals.",
    audience: "Students, graduates and professionals interested in technical upskilling.",
    capabilities: [
      { title: "Foundational learning", text: "Develop understanding of core concepts before moving into more advanced topics." },
      { title: "Practical exercises", text: "Use exercises and project-based practice as appropriate to the selected course." },
      { title: "Structured progression", text: "Work through topics in a sequence that supports your starting level." },
      { title: "Course guidance", text: "Discuss available batches, schedules, fees and specific learning outcomes before enrolment." },
    ],
    outcomes: ["A clearer learning direction", "Practical skill-building opportunities", "Course selection based on your goals"],
  },
  career: {
    summary: "Present your experience honestly and confidently while preparing for the next step in your professional journey.",
    audience: "Job seekers, graduates and professionals looking to improve their career readiness.",
    capabilities: [
      { title: "Resume optimization", text: "Review the structure, wording and relevance of your actual skills and experience." },
      { title: "Profile improvement", text: "Present your professional strengths clearly across relevant career profiles." },
      { title: "Interview preparation", text: "Practise explanations of your experience, skills and relevant scenarios." },
      { title: "Career readiness", text: "Discuss your goals and identify practical areas for improvement without promising job placement." },
    ],
    outcomes: ["More focused career documents", "Clearer communication of your capabilities", "Better preparation for relevant opportunities"],
  },
};
