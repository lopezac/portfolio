import { education, experience, profile } from '../src/data/portfolio.ts';

export const coverLetter = {
  greeting: 'Dear Hiring Team,',
  paragraphs: [
    `I’m ${profile.shortName}, ${profile.introduction}. I work at ${experience.company} and study ${education.degree} at the ${education.university}.`,
    'I build tools that help accountants and their clients handle invoicing and payroll. What I enjoy most is making everyday tasks simpler, like giving employees a way to sign their payslips from their phones.',
    'I’d love to bring my full-stack experience to a team where I can work closely with other developers and keep growing, especially in backend development.',
  ],
  closing: 'You can learn more about me and my work at ',
  signOff: 'Best regards,',
};
