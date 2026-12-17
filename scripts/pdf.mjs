import { randomUUID } from 'node:crypto';
import { rename, rm, writeFile } from 'node:fs/promises';
import { buffer } from 'node:stream/consumers';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';
import { contacts, profile } from '../src/data/portfolio.ts';
import { checkPdf } from './check-pdf.mjs';

export const sectionColor = '#283764';
export const ink = '#191c26';
const body = '#20242c';
export const muted = '#4b5563';
export const link = '#2454be';
export const rule = '#d8deeb';
export const margin = 42;
export const bodySize = 11;
export const detailSize = 10;

export function createDocument(title) {
  const doc = new PDFDocument({
    size: 'A4',
    margin,
    lang: 'en',
    info: {
      Author: profile.name,
      Title: `${profile.name} - ${title}`,
      // PDFKit uses this timestamp in the document ID. Keep repeated builds identical.
      CreationDate: new Date('2026-12-12'),
    },
  });

  for (const weight of [400, 500, 600, 700]) {
    const font = import.meta.resolve(`@fontsource/instrument-sans/files/instrument-sans-latin-${weight}-normal.woff`);
    doc.registerFont(String(weight), fileURLToPath(font));
  }

  const right = doc.page.width - margin;
  const width = right - margin;
  let characterSpacing;

  doc.on('pageAdded', () => {
    throw new Error(`${title} exceeds one A4 page. Shorten the copy before rebuilding.`);
  });

  function type(size = bodySize, weight = 500, color = body) {
    // Instrument Sans has narrow spaces. Extra tracking preserves word boundaries in text extractors.
    characterSpacing = size * 0.015;
    doc.font(String(weight)).fontSize(size).fillColor(color);
  }

  function measure(text) {
    return doc.widthOfString(text, { characterSpacing });
  }

  function line(text, x, limit = right) {
    if (x + measure(text) > limit + 0.1) {
      throw new Error(`Shorten this line to fit the page: ${text}`);
    }
    doc.text(text, x, doc.y, { lineBreak: false, characterSpacing });
  }

  function contactLink(text, x, href) {
    type(detailSize, 400, link);
    line(text, x);
    const end = x + measure(text);
    const lineY = doc.y + 11.6;
    doc.save().strokeOpacity(0.45).moveTo(x, lineY).lineTo(end, lineY).lineWidth(0.5).stroke(link).restore();
    doc.link(x, doc.y - 1, end - x, 14, href);
    return end;
  }

  function header() {
    type(28, 700, ink);
    line(profile.name, margin);
    doc.y += 35;
    type(14, 400, muted);
    line(profile.role, margin);
    doc.y += 26;
    let x = margin;
    for (const { text, href } of Object.values(contacts)) {
      x = contactLink(text, x, href) + 14;
    }
    doc.y += 15;
  }

  function paragraph(text, { indent = 0, lineGap, size = bodySize } = {}) {
    type(size);
    doc.text(text, margin + indent, doc.y, { width: width - indent, lineGap, characterSpacing });
  }

  async function save(output, fields, links) {
    if (doc.y > doc.page.height - margin) {
      throw new Error(`${title} exceeds the bottom margin. Shorten the copy before rebuilding.`);
    }
    doc.end();
    const pdf = await buffer(doc);
    await checkPdf(pdf, title, fields, links);
    const temporary = new URL(`${randomUUID()}.tmp`, output);
    try {
      await writeFile(temporary, pdf);
      await rename(temporary, output);
    } finally {
      await rm(temporary, { force: true });
    }
  }

  header();
  return { doc, right, type, measure, line, paragraph, save };
}
