export const profile = {
  name: 'Axel Carlos Lopez',
  role: 'Full Stack Developer',
  summary: [
    'I’m a full-stack developer based in Buenos Aires, Argentina.',
    'I build accounting software at SOS Contador and study Computer Engineering at the Universidad de Buenos Aires.',
  ],
  resumeSummary: 'Full-stack developer with 2+ years building accounting software in TypeScript and Node.js on AWS. At SOS Contador, I work on invoice printing, mobile payslip signing and AI tools for accountants.',
  email: 'lopezaxelcarlos@gmail.com',
  linkedIn: 'axelcarloslopez',
  github: 'lopezac',
  domain: 'axellopez.dev',
};

export const contacts = {
  email: { label: 'Email', text: profile.email, href: `mailto:${profile.email}` },
  linkedin: { label: 'LinkedIn', text: `linkedin.com/in/${profile.linkedIn}`, href: `https://www.linkedin.com/in/${profile.linkedIn}` },
  github: { label: 'GitHub', text: `github.com/${profile.github}`, href: `https://github.com/${profile.github}` },
  portfolio: { label: 'Portfolio', text: profile.domain, href: `https://${profile.domain}` },
};

export const experience = {
  company: 'SOS Contador',
  website: 'https://sos-contador.com',
  technologies: ['AWS', 'TypeScript', 'Node.js', 'Svelte', 'PostgreSQL', 'SQL Server'],
  title: 'Full Stack Developer',
  startDate: '2024-11',
  startLabel: 'Nov 2024',
  bullets: [
    'Built a Model Context Protocol (MCP) server with 40+ read-only tools for Claude and ChatGPT.',
    'Implemented single sign-on (SSO) and OAuth 2.1 with PKCE so AI tools respect each accountant’s permissions for the selected company.',
    'Automated Jira and Freshdesk ticket analysis with Claude Code, Python and Bash.',
    'Migrated the invoice printing engine to TypeScript and integrated it with the legacy accounting system in production.',
    'Rewrote accounting APIs with Hono and set up GitHub Actions to run functional tests against SQL Server before deploying to AWS.',
    'Built a mobile payslip signing flow with Svelte and Node.js. Automated PDF delivery with AWS Lambda, SQS and Step Functions.',
  ],
  highlights: [
    {
      title: 'Developer portal & AI integrations',
      description: 'I built the developer portal, single sign-on service and an MCP server with 40+ read-only tools for Claude and ChatGPT. Accountants sign in via OAuth 2.1 with PKCE and choose a company. Each query uses their permissions for that company.',
    },
    {
      title: 'Accounting APIs & testing',
      description: 'I rewrote the accounting API in TypeScript with Hono and documented the endpoints in OpenAPI. Each test suite creates a temporary company in SQL Server with its own invoices and payments, so up to 16 suites can run in parallel.',
    },
    {
      title: 'AWS infrastructure & deployments',
      description: 'I managed our development and production servers with Terraform and set up GitHub Actions to deploy each API independently. If a new version fails its health check, the deployment script restores the previous version automatically.',
    },
    {
      title: 'Document processing & payments',
      description: 'I migrated the PDF engine to TypeScript and connected it to the legacy accounting system. I used AWS Lambda, SQS and Step Functions to process batches and deliver invoices by email and WhatsApp. Invoices can include Mercado Pago QR codes or Banco Roela barcodes.',
    },
    {
      title: 'Ofinube document inbox',
      description: 'Employees can open a payslip on their computer and sign it on their phone. I redesigned the inbox in Svelte and built the Node.js service that updates the signed PDF and notifies the payroll system without resending the whole batch.',
    },
    {
      title: 'Support ticket automation',
      description: 'I automated the first pass on my Jira and Freshdesk tickets with Claude Code, Python and Bash. The workflow traces each issue through the codebase and produces a report with evidence, open questions and a suggested fix for me to review.',
    },
  ],
};

export const skills = [
  { label: 'Programming', items: ['TypeScript', 'JavaScript', 'Python', 'Java'] },
  { label: 'Frontend', items: ['React', 'Next.js', 'Svelte', 'SvelteKit', 'HTML', 'CSS', 'Tailwind CSS'] },
  { label: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'Hono', 'REST APIs', 'OpenAPI'] },
  { label: 'AI & Automation', items: ['MCP', 'AI agents', 'Claude Code', 'n8n', 'Workflow automation'] },
  { label: 'Databases', items: ['PostgreSQL', 'SQL Server', 'DynamoDB', 'Convex'] },
  { label: 'AWS', items: ['Lambda', 'EC2', 'ECS', 'Fargate', 'RDS', 'S3', 'SQS', 'API Gateway', 'CloudWatch'] },
  { label: 'Testing & DevOps', items: ['Vitest', 'Playwright', 'Docker', 'Terraform', 'Git', 'GitHub Actions', 'CI/CD'] },
];

export const languages = ['Spanish (Native)', 'English (C1)'];

export const education = {
  university: 'Universidad de Buenos Aires',
  faculty: 'Facultad de Ingeniería',
  website: 'https://fi.uba.ar/grado/carreras/ingenieria-en-informatica',
  degree: 'Computer Engineering',
  startDate: '2023',
  startLabel: '2023',
};

type PersonalProject = {
  title: string;
  description: string;
  technologies: string[];
  repository?: string;
  demo?: string;
  bullets: string[];
  resumePriority?: number;
};

export const personalProjects: PersonalProject[] = [
  {
    title: 'LendLoop',
    repository: `${contacts.github.href}/lendloop`,
    description: 'Neighbors can request tools for specific dates, and owners can approve loans and record returns. I put the availability check and loan creation in one Convex transaction to prevent double bookings when two approvals arrive at once.',
    technologies: ['React', 'Next.js', 'TypeScript', 'Convex', 'Clerk', 'Playwright'],
    bullets: [
      'Built a tool-lending app with TypeScript, React and Next.js. Handled sign-in with Clerk and enforced role-based access in Convex.',
      'Used signed webhooks and idempotent n8n workflows to prevent duplicate loan reminders.',
    ],
  },
];
