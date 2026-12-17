import { coverLetter } from '../src/documents/cover-letter.ts';
import { contacts, profile } from '../src/data/portfolio.ts';
import { createDocument, ink, link, margin, rule, sectionColor } from './pdf.mjs';

const { doc, right, line, measure, paragraph, type, save } = createDocument('Cover Letter');
const { greeting, paragraphs, closing, signOff } = coverLetter;
const { portfolio } = contacts;
const size = 12.75;

doc.y += 18;
doc.moveTo(margin, doc.y).lineTo(right, doc.y).lineWidth(0.65).stroke(rule);
doc.y += 40;
type(14, 700, sectionColor);
line(greeting, margin);
doc.y += 40;

for (const text of paragraphs) {
  paragraph(text, { size, lineGap: 6 });
  doc.y += 18;
}

type(size);
line(closing, margin);
const x = margin + measure(closing);
type(size, 500, link);
line(portfolio.text, x);
doc.link(x, doc.y, measure(portfolio.text), doc.currentLineHeight(), portfolio.href);
const end = x + measure(portfolio.text);
type(size);
line('.', end);

doc.y += 60;
line(signOff, margin);
doc.y += 24;
type(13, 700, ink);
line(profile.shortName, margin);
doc.y += doc.currentLineHeight();

await save(new URL('../src/documents/Axel_Lopez_Cover_Letter.pdf', import.meta.url), [
  greeting, ...paragraphs, `${closing}${portfolio.text}.`, signOff, profile.shortName,
], [portfolio.href]);
