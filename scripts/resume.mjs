import { education, experience, languages, personalProjects, profile, skills } from '../src/data/portfolio.ts';
import { bodySize, createDocument, detailSize, ink, margin, muted, rule, sectionColor } from './pdf.mjs';

const projects = personalProjects
  .toSorted((a, b) => (b.resumePriority ?? 0) - (a.resumePriority ?? 0))
  .slice(0, 3);

const { doc, right, type, measure, line, paragraph, save } = createDocument(profile.role);
const lineGap = projects.length ? 1.2 : 2.3;
const sectionGap = projects.length ? 10 : 20;

function section(title) {
  doc.y += sectionGap;
  type(14, 700, sectionColor);
  line(title, margin);
  doc.moveTo(margin + measure(title) + 10, doc.y + 10)
    .lineTo(right, doc.y + 10).lineWidth(0.65).stroke(rule);
  doc.y += 23;
}

function entryTitle(title, href) {
  type(12, 700, ink);
  line(title, margin);
  if (href) doc.link(margin, doc.y, measure(title), 15, href);
}

function period(startLabel) {
  const text = `${startLabel} – Present`;
  type(detailSize, 400, muted);
  line(text, right - measure(text));
}

function techStack(items) {
  type(detailSize, 600, sectionColor);
  const paddingX = 6;
  const paddingY = 3;
  const height = doc.currentLineHeight() + 2 * paddingY;
  let x = margin;
  doc.y += paddingY;
  for (const item of items) {
    const tagWidth = measure(item) + 2 * paddingX;
    if (x + tagWidth > right) {
      x = margin;
      doc.y += height + 5;
    }
    doc.save().roundedRect(x, doc.y - paddingY, tagWidth, height, 4).fill('#eaf0f9').restore();
    line(item, x + paddingX, right - paddingX);
    x += tagWidth + 6;
  }
  doc.y += height - paddingY;
}

function bullets(items) {
  for (const text of items) {
    doc.y += projects.length ? 4 : 9;
    type(bodySize, 400, ink);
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
type(detailSize, 400, muted);
line(experience.title, roleX);
period(experience.startLabel);
doc.y += 19;
techStack(experience.technologies);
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
type(bodySize, 700, ink);
const skillsX = margin + Math.max(...skills.map(({ label }) => measure(label))) + 12;
for (const { label, items } of skills) {
  type(bodySize, 700, ink);
  line(label, margin, skillsX);
  type();
  line(items.join(', '), skillsX);
  doc.y += projects.length ? 16 : 19;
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
  ...experience.technologies, ...experience.bullets,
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
