// Enquiry-based catalogue. Topics and levels are indicative, not confirmed batches.
export const courseCategories = [
  {
    "id": "data-ai",
    "title": "Data, Analytics & AI"
  },
  {
    "id": "development",
    "title": "Programming & Software Development"
  },
  {
    "id": "cloud-security",
    "title": "Cloud, DevOps & Cybersecurity"
  },
  {
    "id": "enterprise",
    "title": "Enterprise Platforms"
  },
  {
    "id": "marketing",
    "title": "Digital Marketing & Business Skills"
  }
] as const;

type Course = {
  id: string;
  title: string;
  category: typeof courseCategories[number]["id"];
  level: "Beginner" | "Intermediate" | "Advanced";
  summary: string;
  topics: readonly string[];
};

export const courses = [
  {
    "id": "data-analytics",
    "title": "Data Analytics & Power BI",
    "category": "data-ai",
    "level": "Beginner",
    "summary": "Explore data preparation, analysis and visual storytelling to support business decisions.",
    "topics": [
      "Excel and SQL fundamentals",
      "Power Query and Power BI dashboards",
      "Data interpretation and reporting practice"
    ]
  },
  {
    "id": "data-engineering",
    "title": "Data Engineering",
    "category": "data-ai",
    "level": "Intermediate",
    "summary": "Explore how reliable data pipelines move, transform and organize information for reporting and applications.",
    "topics": [
      "SQL, Python and data modelling",
      "ETL/ELT, data warehouses and orchestration",
      "Spark and pipeline design fundamentals"
    ]
  },
  {
    "id": "generative-ai",
    "title": "Generative AI & AI Agents",
    "category": "data-ai",
    "level": "Intermediate",
    "summary": "Explore practical applications of language models, prompting and agent-assisted workflows.",
    "topics": [
      "LLM concepts and prompt design",
      "Retrieval-augmented generation and tooling",
      "Agent workflows, evaluation and responsible AI"
    ]
  },
  {
    "id": "ai-ml",
    "title": "Artificial Intelligence & Machine Learning",
    "category": "data-ai",
    "level": "Advanced",
    "summary": "Develop an understanding of machine learning workflows, model evaluation and practical AI applications.",
    "topics": [
      "Python, statistics and data preparation",
      "Supervised and unsupervised learning",
      "Model evaluation and introductory deep learning"
    ]
  },
  {
    "id": "oracle-sql",
    "title": "Oracle SQL & PL/SQL",
    "category": "development",
    "level": "Beginner",
    "summary": "Build relational database knowledge and explore procedural programming in Oracle.",
    "topics": [
      "SQL queries, joins and subqueries",
      "Constraints, grouping and database design",
      "PL/SQL blocks, routines and exception handling"
    ]
  },
  {
    "id": "python",
    "title": "Python Programming",
    "category": "development",
    "level": "Beginner",
    "summary": "Develop core programming skills through structured problem-solving and Python practice.",
    "topics": [
      "Python syntax and control flow",
      "Functions, collections and files",
      "Practical exercises and debugging"
    ]
  },
  {
    "id": "full-stack",
    "title": "Full Stack Web Development",
    "category": "development",
    "level": "Beginner",
    "summary": "Explore the technologies and workflows used to build complete web applications.",
    "topics": [
      "HTML, CSS, JavaScript and React",
      "Backend APIs and database fundamentals",
      "Authentication and deployment concepts"
    ]
  },
  {
    "id": "software-testing",
    "title": "Software Testing & Automation",
    "category": "development",
    "level": "Beginner",
    "summary": "Explore systematic software testing and practical test automation workflows.",
    "topics": [
      "Test cases, defects and test planning",
      "API testing and automation fundamentals",
      "Browser automation and regression testing"
    ]
  },
  {
    "id": "cloud-computing",
    "title": "AWS & Azure Cloud Computing",
    "category": "cloud-security",
    "level": "Intermediate",
    "summary": "Explore cloud infrastructure, managed services and foundational cloud design practices.",
    "topics": [
      "Cloud compute, storage and networking",
      "Identity, monitoring and access controls",
      "AWS and Azure fundamentals"
    ]
  },
  {
    "id": "devops",
    "title": "DevOps & Cloud Automation",
    "category": "cloud-security",
    "level": "Intermediate",
    "summary": "Understand development and operations workflows for reliable software delivery.",
    "topics": [
      "Git, Linux and CI/CD concepts",
      "Docker, Kubernetes and infrastructure as code",
      "Monitoring and deployment practices"
    ]
  },
  {
    "id": "cybersecurity",
    "title": "Cybersecurity",
    "category": "cloud-security",
    "level": "Intermediate",
    "summary": "Build knowledge of security concepts, risk management and defensive practices.",
    "topics": [
      "Network security and identity fundamentals",
      "Secure configuration and vulnerability management",
      "Incident response and authorized practice labs"
    ]
  },
  {
    "id": "servicenow",
    "title": "ServiceNow Administration & Development",
    "category": "enterprise",
    "level": "Intermediate",
    "summary": "Explore service management concepts and platform configuration practices.",
    "topics": [
      "ITSM and platform fundamentals",
      "Forms, workflows and access controls",
      "Scripting and platform development concepts"
    ]
  },
  {
    "id": "salesforce",
    "title": "Salesforce Administration & Development",
    "category": "enterprise",
    "level": "Intermediate",
    "summary": "Explore customer relationship management and application configuration on the Salesforce platform.",
    "topics": [
      "CRM data models and administration",
      "Reports, permissions and automation",
      "Apex and Lightning development fundamentals"
    ]
  },
  {
    "id": "ai-digital-marketing",
    "title": "AI-Powered Digital Marketing",
    "category": "marketing",
    "level": "Beginner",
    "summary": "Explore digital marketing planning and responsible AI-assisted content and analysis.",
    "topics": [
      "SEO, social media and content strategy",
      "AI-assisted drafting and campaign planning",
      "Analytics, measurement and responsible use"
    ]
  }
] as const satisfies readonly Course[];
