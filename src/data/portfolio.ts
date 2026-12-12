export const profile = {
  name: 'Axel Carlos Lopez',
  role: 'Full Stack Developer',
  summary: 'I build web apps with TypeScript, Node.js and AWS. At SOS Contador, I connect AI assistants to accounting software and automate the work behind payroll and support.',
  resumeSummary: 'Full stack developer with 2+ years of experience building web applications and APIs with TypeScript, Node.js and Svelte. I specialize in AI integrations and workflow automation on AWS.',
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
    'Built a SvelteKit developer portal with interactive OpenAPI documentation for 5 APIs and a Model Context Protocol (MCP) server with 40+ read-only accounting tools.',
    'Implemented single sign-on (SSO) and OAuth 2.1 with PKCE so Claude and ChatGPT can only access authorized data for the company a user selects.',
    'Automated Jira and Freshdesk ticket analysis with Claude Code, Python and Bash, generating investigation reports for human review.',
    'Built a mobile document signing workflow with Svelte, Node.js, Express and PostgreSQL that generates signed PDFs and updates the payroll system.',
    'Migrated the PDF engine to TypeScript and automated document processing and delivery with AWS Lambda, SQS and Step Functions.',
    'Rebuilt accounting APIs with TypeScript and Hono, added functional tests against SQL Server and automated AWS deployments with GitHub Actions, Docker and Terraform.',
  ],
  // Short, public examples. Keep customer data, internal screenshots and code out of the site.
  cases: [
    {
      topic: 'AI integrations',
      title: 'Which company does “our sales” mean?',
      description: 'An accountant can manage several companies. I built an MCP server that lets them pick one before asking Claude or ChatGPT about sales. The assistant can only read data they have permission to see.',
      tools: ['TypeScript', 'MCP', 'OAuth 2.1'],
    },
    {
      topic: 'Document signing',
      title: 'One signature is enough',
      description: 'An employee signs a payslip on their phone. What if the payroll system misses the update? I kept access to the signed PDF independent of that notification, so the employee can still download their copy.',
      tools: ['Svelte', 'Node.js', 'PostgreSQL'],
    },
    {
      topic: 'Workflow automation',
      title: 'A head start on support tickets',
      description: 'I built a scheduled workflow that reads my support tickets and asks Claude Code to trace each issue through the codebase. It gives me a report to review and leaves the code untouched.',
      tools: ['Claude Code', 'Python', 'Bash'],
    },
  ],
};

export const skillsInPractice = [
  { label: 'Web apps', example: 'I use Svelte for mobile signing flows and SvelteKit for developer tools, including a portal with interactive OpenAPI docs for five APIs.' },
  { label: 'Backend', example: 'I migrated accounting APIs to TypeScript and Hono, wrote functional tests against SQL Server and added permission checks in NestJS.' },
  { label: 'Cloud delivery', example: 'I set up GitHub Actions to run tests before deploying to AWS. I use ECS Fargate for web services and Lambda, SQS and Step Functions to process documents.' },
];

export const skills = [
  { label: 'Programming', items: ['TypeScript', 'JavaScript', 'Python', 'Java'] },
  { label: 'Frontend', items: ['Svelte', 'SvelteKit', 'HTML', 'CSS', 'Tailwind CSS'] },
  { label: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'Hono', 'REST APIs', 'OpenAPI'] },
  { label: 'AI & Automation', items: ['MCP', 'AI agents', 'Claude Code', 'Workflow automation'] },
  { label: 'Databases', items: ['PostgreSQL', 'SQL Server', 'DynamoDB'] },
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
    description: 'A neighborhood tool library. Borrowers request a date range and owners decide who can borrow their tools. I used Convex to enforce those permissions and n8n to send reminders without notifying someone twice if a job retries.',
    technologies: ['React', 'Next.js', 'TypeScript', 'Convex', 'Clerk', 'n8n'],
    bullets: [
      'Built a full-stack lending platform with role-based access control and secure authentication.',
      'Automated loan notifications and overdue reminders with n8n, signed webhooks and idempotent retries.',
    ],
  },
];
