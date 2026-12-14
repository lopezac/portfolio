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

for (const weight of [400, 700]) {
  const font = import.meta.resolve(`@fontsource/instrument-sans/files/instrument-sans-latin-${weight}-normal.woff`);
  doc.registerFont(String(weight), fileURLToPath(font));
}

const right = doc.page.width - margin;
const width = right - margin;
const bottom = doc.page.height - margin;
const bodySize = 11;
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

function header() {
  type(28, 700, ink);
  line(profile.name, margin);
  y += 35;
  type(14, 400, muted);
  line(profile.role, margin);
  y += 26;
  type(10, 400, link);
  let x = margin;
  for (const { text, href } of Object.values(contacts)) {
    line(text, x);
    doc.link(x, y - 1, measure(text), 14, href);
    x += measure(text) + 14;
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

function entry(title, startLabel) {
  const period = `· ${startLabel} – Present`;
  type(12, 700, ink);
  line(title, margin);
  const dateX = margin + measure(title) + 7;
  type(bodySize, 400, muted);
  line(period, dateX);
  y += 19;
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
entry(`${experience.title} | ${experience.company}`, experience.startLabel);
bullets(experience.bullets);

if (projects.length) {
  section('Projects');
  for (const project of projects) {
    const url = project.demo ?? project.repository;
    type(12, 700, url ? link : ink);
    line(project.title, margin);
    const titleWidth = measure(project.title);
    if (url) doc.link(margin, y, titleWidth, 15, url);
    type();
    line(`· ${project.technologies.join(', ')}`, margin + titleWidth + 6);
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
entry(`${education.university}, ${education.faculty}`, education.startLabel);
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
