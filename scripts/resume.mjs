import { education, experience, languages, personalProjects, profile, skills } from '../src/data/portfolio.ts';
import { bodySize, createDocument, detailSize, margin, accent } from './pdf.mjs';

const projects = personalProjects
  .filter(project => project.resumePriority !== undefined)
  .toSorted((a, b) => (b.resumePriority ?? 0) - (a.resumePriority ?? 0))
  .slice(0, 3);

const { doc, right, type, measure, line, paragraph, save } = createDocument(profile.role);
const lineGap = projects.length ? 1.2 : 2.3;
const sectionGap = projects.length ? 10 : 16;

function section(title) {
  doc.y += sectionGap;
  type(14, 700);
  line(title, margin);
  doc.moveTo(margin + measure(title) + 10, doc.y + 10)
    .lineTo(right, doc.y + 10).lineWidth(0.4).stroke(accent);
  doc.y += 23;
}

function entryTitle(title, href) {
  type(12, 700);
  line(title, margin);
  if (href) doc.link(margin, doc.y, measure(title), 15, href);
}

function period(startLabel) {
  const text = `${startLabel} – Present`;
  type(detailSize, 400);
  line(text, right - measure(text));
}

function bullets(items) {
  for (const text of items) {
    doc.y += projects.length ? 4 : 9;
    type(bodySize, 400);
    line('•', margin + 1);
    paragraph(text, { indent: 13, lineGap });
  }
}

section('Professional Summary');
paragraph(profile.resumeSummary, { lineGap });

section('Experience');
entryTitle(experience.company, experience.website);
const roleX = margin + measure(experience.company) + 8;
doc.y += 12 - detailSize;
type(detailSize, 400);
line(experience.title, roleX);
period(experience.startLabel);
doc.y += 15;
bullets(experience.bullets);

if (projects.length) {
  section('Projects');
  for (const project of projects) {
    entryTitle(project.title, project.demo ?? project.repository);
    doc.y += 16;
    bullets(project.bullets);
    doc.y += 4;
  }
}

section('Technical Skills');
type(bodySize, 700);
const skillsX = margin + Math.max(...skills.map(({ label }) => measure(label))) + 12;
for (const { label, items } of skills) {
  type(bodySize, 700);
  line(label, margin, skillsX);
  paragraph(items.join(', '), { indent: skillsX - margin, lineGap: 0 });
  doc.y += (projects.length ? 16 : 19) - doc.currentLineHeight();
}

section('Education');
entryTitle(`${education.university}, ${education.faculty}`, education.website);
doc.y += 12 - detailSize;
period(education.startLabel);
doc.y += 17;
type();
line(education.degree, margin);
doc.y += doc.currentLineHeight();

section('Languages');
type();
line(languages.join(' · '), margin);

await save(new URL('../public/Axel_Lopez_Resume_CV.pdf', import.meta.url), [
  'Professional Summary', profile.resumeSummary,
  'Experience', experience.company, experience.title, `${experience.startLabel} – Present`,
  ...experience.bullets,
  ...(projects.length ? ['Projects'] : []),
  ...projects.flatMap(p => [p.title, ...p.bullets]),
  'Technical Skills', ...skills.flatMap(s => [s.label, s.items.join(', ')]),
  'Education', education.university, education.faculty, `${education.startLabel} – Present`, education.degree,
  'Languages', ...languages,
], [
  experience.website,
  ...projects.map(p => p.demo ?? p.repository).filter(Boolean),
  education.website,
]);
