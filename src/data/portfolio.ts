export const profile = {
  name: 'Axel Carlos Lopez',
  role: 'Full Stack Developer',
  summary: 'I’m a full-stack developer based in Buenos Aires, Argentina. I work at SOS Contador and study Computer Engineering at the Universidad de Buenos Aires.',
  resumeSummary: 'Full-stack developer with 2+ years building accounting software in TypeScript and Node.js on AWS. I build AI tools for accountants and automate support and payroll workflows.',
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
  overview: 'I build software that accountants in Argentina use to manage their clients’ books.',
  highlights: [
    'Built an MCP server with 40+ read-only tools so accountants can ask Claude or ChatGPT about sales and balances.',
    'Implemented single sign-on (SSO) and OAuth so each query respects the accountant’s permissions for the company they select.',
    'Refactored the invoice printing engine as I moved it to TypeScript, then integrated it with the legacy accounting system running in production.',
    'Rewrote accounting APIs with Hono and TypeScript. GitHub Actions runs functional tests against SQL Server before each deployment to AWS.',
    'Built a SvelteKit portal where developers can try requests against five APIs directly in the browser.',
    'Automated the first step of support investigations. Claude Code traces Jira and Freshdesk tickets through the codebase and drafts a report for me to review.',
    'Built a mobile signing flow with Svelte and Node.js so employees can download signed payslips even if the payroll notification fails.',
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
    description: 'An app for lending tools to neighbors. Owners approve requests for specific dates, and n8n reminds borrowers when a tool is overdue.',
    technologies: ['React', 'Next.js', 'TypeScript', 'Convex', 'Clerk', 'n8n'],
    bullets: [
      'Built a Next.js tool-lending app with Clerk sign-in and role-based access control in Convex.',
      'Used signed webhooks and idempotent n8n workflows to prevent duplicate loan reminders.',
    ],
  },
];
