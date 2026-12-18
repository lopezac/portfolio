export const education = {
  university: 'Universidad de Buenos Aires',
  faculty: 'Facultad de Ingeniería',
  website: 'https://fi.uba.ar/grado/carreras/ingenieria-en-informatica',
  degree: 'Computer Engineering',
  startDate: '2023',
  startLabel: '2023',
};

export const experience = {
  company: 'SOS Contador',
  website: 'https://sos-contador.com',
  title: 'Full Stack Developer',
  startDate: '2024-11',
  startLabel: 'Nov 2024',
  bullets: [
    'Migrated the invoice printing engine to TypeScript and integrated it with the legacy accounting system in production.',
    'Rewrote accounting APIs in TypeScript with Hono. Set up GitHub Actions to run functional tests against SQL Server before deploying each API to AWS.',
    'Built a mobile payslip signing flow with Svelte and Node.js. Automated PDF delivery with AWS Lambda, SQS and Step Functions.',
    'Built a Model Context Protocol (MCP) server in TypeScript on Node.js, giving Claude and ChatGPT access to 40+ read-only accounting tools.',
    'Built a single sign-on (SSO) service shared by multiple applications. AI tools use OAuth 2.1 with PKCE and respect each accountant’s company-specific permissions.',
    'Automated Jira and Freshdesk ticket analysis with Claude Code, Python and Bash.',
  ],
  highlights: [
    {
      title: 'Developer portal & AI integrations',
      description: 'I built the developer portal and single sign-on service. I also wrote a Node.js MCP server in TypeScript that lets accountants query their data through 40+ read-only tools in Claude and ChatGPT. Accountants sign in via OAuth 2.1 with PKCE and choose a company. Each query respects their permissions for that company.',
    },
    {
      title: 'Accounting APIs & testing',
      description: 'I rewrote the accounting API in TypeScript with Hono and documented the endpoints in OpenAPI. Each test suite creates a temporary company in SQL Server with its own invoices and payments, so up to 16 suites can run in parallel.',
    },
    {
      title: 'AWS infrastructure & deployments',
      description: 'I used Terraform to manage our development and production servers on AWS. I set up GitHub Actions to deploy each API independently. If a new version fails its health check, the deployment script restores the previous version automatically.',
    },
    {
      title: 'Document processing & payments',
      description: 'I migrated the PDF engine to TypeScript and connected it to the legacy accounting system. I used AWS Lambda, SQS and Step Functions to process batches and deliver invoices by email and WhatsApp. Invoices can include Mercado Pago QR codes or Banco Roela barcodes.',
    },
    {
      title: 'Ofinube document inbox',
      description: 'Employees can open a payslip on their computer and sign it on their phone. I redesigned the inbox in Svelte and built the Node.js service behind it. The service uses PostgreSQL to track documents and notifies the payroll system when a payslip is signed, without resending the whole batch.',
    },
    {
      title: 'Support ticket automation',
      description: 'I automated the first pass on my Jira and Freshdesk tickets with Claude Code, Python and Bash. The workflow traces each issue through the codebase and produces a report with evidence, open questions and a suggested fix for me to review.',
    },
  ],
};

const location = 'Buenos Aires, Argentina';
const role = experience.title;
const introduction = `a ${role.toLowerCase().replace('full stack', 'full-stack')} based in ${location}`;

export const profile = {
  shortName: 'Axel Lopez',
  introduction,
  name: 'Axel Carlos Lopez',
  role,
  summary: [
    `I’m ${introduction}.`,
    `I build accounting software at ${experience.company} and study ${education.degree} at the ${education.university}.`,
  ],
  resumeSummary: `Full-stack developer based in ${location}, with 2+ years of experience building accounting software. At ${experience.company}, I use TypeScript, Node.js and AWS for invoice printing, mobile payslip signing and AI tools for accountants.`,
  email: 'lopezaxelcarlos@gmail.com',
  linkedIn: 'axelcarloslopez',
  github: 'lopezac',
  domain: 'axellopez.dev',
  repository: 'https://github.com/lopezac/portfolio',
};

export const contacts = {
  email: { label: 'Email', text: profile.email, href: `mailto:${profile.email}` },
  linkedin: { label: 'LinkedIn', text: `linkedin.com/in/${profile.linkedIn}`, href: `https://www.linkedin.com/in/${profile.linkedIn}` },
  github: { label: 'GitHub', text: `github.com/${profile.github}`, href: `https://github.com/${profile.github}` },
  portfolio: { label: 'Portfolio', text: profile.domain, href: `https://${profile.domain}` },
};

export const skills = [
  { label: 'Programming', items: ['TypeScript', 'JavaScript', 'Python', 'Java'] },
  { label: 'Frontend', items: ['React', 'Next.js', 'Svelte', 'SvelteKit', 'Astro', 'HTML', 'CSS', 'Tailwind CSS'] },
  { label: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'Hono', 'REST APIs', 'OpenAPI'] },
  { label: 'AI & Automation', items: ['MCP', 'AI agents', 'Claude Code', 'n8n', 'Workflow automation'] },
  { label: 'Databases', items: ['PostgreSQL', 'SQL Server', 'SQLite', 'DuckDB', 'DynamoDB'] },
  { label: 'Cloud', items: ['AWS (Lambda, EC2, ECS, Fargate, RDS, S3, SQS, API Gateway, CloudWatch)', 'Cloudflare Workers'] },
  { label: 'Testing & DevOps', items: ['Vitest', 'Playwright', 'Docker', 'Terraform', 'Git', 'GitHub Actions', 'CI/CD'] },
];

export const languages = ['Spanish (Native)', 'English (C1)'];

type PersonalProject = {
  title: string;
  description: string;
  repository?: string;
  demo?: string;
  bullets: string[];
  resumePriority?: number;
};

export const personalProjects: PersonalProject[] = [
  {
    title: 'FindChamba',
    repository: 'https://github.com/lopezac/findchamba',
    description: 'I built a job search app with Next.js and React so I could browse openings offline. It combines job listings from seven hiring platforms with company boards on HiringRoom. DuckDB reads the downloads, and SQLite keeps a searchable catalog on my computer. I can filter by role, skills and location, then apply on the employer’s site.',
    bullets: [
      'Built a local job search app with Next.js and React that imports listings with DuckDB and stores them in SQLite for offline browsing.',
    ],
  },
  {
    title: 'Personal portfolio',
    repository: profile.repository,
    description: 'I built this site with Astro and TypeScript and deployed it on Cloudflare Workers. The site and my résumé share the same data, so I can update both in one place. Each build generates the PDF with PDFKit and checks its text, links and layout with PDF.js.',
    bullets: [
      'Built an Astro portfolio on Cloudflare Workers and generated a one-page résumé from the same TypeScript data, with automated PDF checks.',
    ],
  },
];
