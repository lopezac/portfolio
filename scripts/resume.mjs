import { randomUUID } from 'node:crypto';
import { rename, rm, writeFile } from 'node:fs/promises';
import { buffer } from 'node:stream/consumers';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';
import { contacts, education, experience, languages, personalProjects, profile, skills } from '../src/data/portfolio.ts';
import { checkResume } from './check-resume.mjs';

const projects = personalProjects
  .toSorted((a, b) => (b.resumePriority ?? 0) - (a.resumePriority ?? 0))
  .slice(0, 3);

const sectionColor = '#283764';
const ink = '#191c26';
const body = '#393e47';
const muted = '#636b78';
const link = '#2454be';
const rule = '#d8deeb';
const margin = 42;
const doc = new PDFDocument({
  size: 'A4',
  margin,
  lang: 'en',
  info: {
    Author: profile.name,
    Title: `${profile.name} - ${profile.role}`,
    // PDFKit uses this timestamp in the document ID. Keep repeated builds identical.
    CreationDate: new Date('2026-12-12'),
  },
});

for (const weight of [400, 600, 700]) {
  const font = import.meta.resolve(`@fontsource/instrument-sans/files/instrument-sans-latin-${weight}-normal.woff`);
  doc.registerFont(String(weight), fileURLToPath(font));
}

const right = doc.page.width - margin;
const width = right - margin;
const bottom = doc.page.height - margin;
const bodySize = 11;
const detailSize = 10;
const lineGap = projects.length ? 1.2 : 2.3;
const sectionGap = projects.length ? 10 : 20;
let y = margin;
let characterSpacing;

doc.on('pageAdded', () => {
  throw new Error('Resume exceeds one A4 page. Shorten the copy before rebuilding.');
});

function type(size = bodySize, weight = 400, color = body) {
  // Instrument Sans has narrow spaces. Extra tracking preserves word boundaries in text extractors.
  characterSpacing = size * 0.015;
  doc.font(String(weight)).fontSize(size).fillColor(color);
}

function measure(text) {
  return doc.widthOfString(text, { characterSpacing });
}

function line(text, x, limit = right) {
  if (x + measure(text) > limit + 0.1) {
    throw new Error(`Shorten this resume line to fit the page: ${text}`);
  }
  doc.text(text, x, y, { lineBreak: false, characterSpacing });
}

function contactLink(text, x, href) {
  type(detailSize, 400, link);
  line(text, x);
  const end = x + measure(text);
  const lineY = y + 11.6;
  doc.save().strokeOpacity(0.45).moveTo(x, lineY).lineTo(end, lineY).lineWidth(0.5).stroke(link).restore();
  doc.link(x, y - 1, end - x, 14, href);
  return end;
}

function header() {
  type(28, 700, ink);
  line(profile.name, margin);
  y += 35;
  type(14, 400, muted);
  line(profile.role, margin);
  y += 26;
  let x = margin;
  for (const { text, href } of Object.values(contacts)) {
    x = contactLink(text, x, href) + 14;
  }
  y += 15;
}

function section(title) {
  y += sectionGap;
  type(14, 700, sectionColor);
  line(title, margin);
  doc.moveTo(margin + measure(title) + 10, y + 10)
    .lineTo(right, y + 10).lineWidth(0.65).stroke(rule);
  y += 23;
}

function entryTitle(title, href) {
  type(12, 700, ink);
  line(title, margin);
  if (href) doc.link(margin, y, measure(title), 15, href);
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
  y += paddingY;
  for (const item of items) {
    const tagWidth = measure(item) + 2 * paddingX;
    if (x + tagWidth > right) {
      x = margin;
      y += height + 5;
    }
    doc.save().roundedRect(x, y - paddingY, tagWidth, height, 4).fill('#eaf0f9').restore();
    line(item, x + paddingX, right - paddingX);
    x += tagWidth + 6;
  }
  y += height - paddingY;
}

function paragraph(text, indent = 0) {
  type();
  doc.text(text, margin + indent, y, { width: width - indent, lineGap, characterSpacing });
  y = doc.y;
}

function bullets(items) {
  for (const text of items) {
    y += projects.length ? 4 : 9;
    type(bodySize, 400, ink);
    line('•', margin + 1);
    paragraph(text, 13);
  }
}

header();
section('Professional Summary');
paragraph(profile.resumeSummary);

section('Experience');
entryTitle(experience.company, experience.website);
const roleX = margin + measure(experience.company) + 8;
y += 12 - detailSize;
type(detailSize, 400, muted);
line(experience.title, roleX);
period(experience.startLabel);
y += 19;
techStack(experience.technologies);
bullets(experience.bullets);

if (projects.length) {
  section('Projects');
  for (const project of projects) {
    entryTitle(project.title, project.demo ?? project.repository);
    y += 16;
    bullets(project.bullets);
    y += 4;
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
  y += projects.length ? 16 : 19;
}

section('Education');
entryTitle(`${education.university}, ${education.faculty}`, education.website);
y += 12 - detailSize;
period(education.startLabel);
y += 17;
type();
line(education.degree, margin);
y += doc.currentLineHeight();

section('Languages');
type();
line(languages.join(' · '), margin);
if (y + doc.currentLineHeight() > bottom) {
  throw new Error('Resume exceeds the bottom margin. Shorten the copy before rebuilding.');
}

doc.end();
const pdf = await buffer(doc);
await checkResume(pdf, projects);
const output = new URL('../public/resume.pdf', import.meta.url);
const temporary = new URL(`resume-${randomUUID()}.tmp`, output);
try {
  await writeFile(temporary, pdf);
  await rename(temporary, output);
} finally {
  await rm(temporary, { force: true });
}
