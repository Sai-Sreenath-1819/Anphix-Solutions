// src/constants/jobs.ts

type JobFields = {
  id: number;
  title: string;
  location: string;
  department: string;
  type: string;
  description: string;
};

export type ActiveJob = JobFields & {
  status: "active";
  summary: string;
  applicationSubject: string;
};

export type PreviousJob = JobFields & {
  status: "previous";
  posted: string;
};

export type Job = ActiveJob | PreviousJob;

export const HR_EMAIL = "hr@anphix.com";

export function jobApplicationHref(job: ActiveJob) {
  return `mailto:${HR_EMAIL}?subject=${encodeURIComponent(job.applicationSubject)}`;
}

export const JOBS: Job[] = [
  {
    id: 4,
    status: "active",
    title: "Freelance Recruiter",
    location: "Remote",
    department: "Recruitment",
    type: "Freelance / Commission-Based",
    summary: "Support IT and non-IT recruitment through candidate sourcing, screening and interview coordination.",
    applicationSubject: "Application – Freelance Recruiter",
    description: `
Anphix Solutions is looking for motivated freelance recruiters to support IT and non-IT recruitment requirements across multiple industries.

**Responsibilities**

- Source and screen candidates based on agreed job requirements.
- Identify relevant talent through professional networks and authorized sourcing channels.
- Coordinate interviews and candidate follow-ups.
- Maintain accurate recruitment records and handle candidate information responsibly.
- Support candidates throughout the recruitment process.

**Requirements**

- Good communication and interpersonal skills.
- Basic understanding of recruitment and candidate sourcing.
- Ability to work independently and meet agreed expectations.
- Freshers and experienced recruiters are welcome to apply; prior experience is preferred but not mandatory.

**Compensation**

- Commission-based earnings on successful placements, subject to agreed terms.
- No fixed monthly salary.
- Commission structure, eligibility and payment terms will be discussed and agreed before work begins.
    `,
  },
  {
    id: 5,
    status: "active",
    title: "Freelance Business Development Associate (BDA)",
    location: "Remote",
    department: "Business Development",
    type: "Freelance / Commission-Based",
    summary: "Generate qualified business leads, connect with potential clients and support sales opportunities across Anphix services.",
    applicationSubject: "Application – Freelance BDA",
    description: `
Anphix Solutions is looking for proactive freelance business development associates to identify business opportunities, acquire clients and promote our workforce, technology and learning services.

**Responsibilities**

- Identify and approach potential business clients through appropriate outreach.
- Generate qualified leads through professional networking.
- Promote recruitment, technology and digital business services.
- Coordinate client meetings and business proposals.
- Follow up with prospective clients and support deal closure.
- Build long-term professional relationships.

**Requirements**

- Strong communication and negotiation skills.
- Interest in sales, marketing and business development.
- Self-motivated and comfortable working independently.
- Freshers and experienced professionals are welcome to apply; previous B2B sales experience is an advantage.

**Compensation**

- Commission-based earnings on successfully closed business deals, subject to agreed terms.
- No fixed monthly salary.
- Commission structure, eligibility and payment terms will be discussed and agreed before work begins.
    `,
  },
  {
    id: 1,
    status: "previous",
    title: "Frontend Developer",
    location: "Remote",
    department: "Engineering",
    type: "Full-Time",
    posted: "Jan 12, 2025",
    description: `
We are looking for a Frontend Developer skilled in React, TypeScript, and Material-UI.
You will build beautiful, scalable interfaces for our products.

**Responsibilities:**
- Build responsive React applications
- Collaborate with backend and design teams
- Optimize performance for web and mobile

**Requirements:**
- 2+ years in React/TypeScript
- Strong knowledge of CSS and Material UI
- Familiarity with REST/GraphQL
    `,
  },
  {
    id: 2,
    status: "previous",
    title: "Backend Developer",
    location: "New York, USA",
    department: "Engineering",
    type: "Full-Time",
    posted: "Jan 05, 2025",
    description: `
We are hiring a Backend Developer experienced in Node.js, Java, or Spring Boot.

**Responsibilities:**
- Build scalable backend APIs
- Work with databases (Postgres/MySQL)
- Deploy and monitor services on AWS

**Requirements:**
- 3+ years backend development
- Experience with cloud infra
- Strong problem-solving skills
    `,
  },
  {
    id: 3,
    status: "previous",
    title: "UI/UX Designer",
    location: "San Francisco, USA",
    department: "Design",
    type: "Contract",
    posted: "Dec 28, 2024",
    description: `
Join our design team to create user-focused digital experiences.

**Responsibilities:**
- Design UI mockups and prototypes
- Collaborate with product teams
- Ensure design consistency across platforms

**Requirements:**
- 2+ years in UI/UX design
- Familiarity with Figma/Adobe XD
- Strong portfolio
    `,
  },
];
