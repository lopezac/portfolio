import assert from 'node:assert/strict';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { contacts, education, experience, languages, profile, skills } from '../src/data/portfolio.ts';

// Check what an independent parser can read from the final bytes, before replacing the PDF.
export async function checkResume(pdf, projects) {
  const task = getDocument({ data: new Uint8Array(pdf) });
  try {
    const document = await task.promise;
    assert.equal(document.numPages, 1, 'Expected a one-page resume');
    const page = await document.getPage(1);
    const { width, height } = page.getViewport({ scale: 1 });
    const { items } = await page.getTextContent();
    const text = items.map(item => item.str + (item.hasEOL ? ' ' : '')).join('').replace(/\s+/g, ' ').trim();

    assert.match(text, /linkedin\.com\/in\/\S+/, 'Missing visible LinkedIn URL');
    assert.match(text, /github\.com\/\S+/, 'Missing visible GitHub URL');
    const expected = [
      profile.name, profile.role, ...Object.values(contacts).map(c => c.text),
      'Professional Summary', profile.resumeSummary,
      'Experience', experience.company, experience.title, `${experience.startLabel} – Present`,
      ...experience.technologies, ...experience.bullets,
      ...(projects.length ? ['Projects'] : []),
      ...projects.flatMap(p => [p.title, ...p.bullets]),
      'Technical Skills', ...skills.flatMap(s => [s.label, s.items.join(', ')]),
      'Education', education.university, education.faculty, `${education.startLabel} – Present`, education.degree,
      'Languages', ...languages,
    ];
    let offset = 0;
    for (const field of expected) {
      const index = text.indexOf(field, offset);
      assert(index >= 0, `Missing or out of order in extracted PDF text: ${field}`);
      offset = index + field.length;
    }

    const links = (await page.getAnnotations()).filter(a => a.subtype === 'Link');
    const urls = [
      ...Object.values(contacts).map(c => c.href),
      experience.website,
      ...projects.map(p => p.demo ?? p.repository).filter(Boolean),
      education.website,
    ];
    assert(urls.every(url => /^(https:\/\/|mailto:)/.test(url)), 'Expected HTTPS or email links');
    assert.deepEqual(links.map(a => a.url), urls.map(url => new URL(url).href), 'Invalid PDF links');

    let previous;
    for (const item of items.filter(item => item.str.trim())) {
      const [, , , , x, y] = item.transform;
      assert(x >= 0 && x + item.width <= width && y >= 0 && y + item.height <= height,
        `Text outside page: ${item.str}`);
      if (previous) {
        const drop = previous.y - y;
        // Adjacent text runs may use different weights and slightly different baselines.
        const separate = Math.abs(drop) < 2 ? x >= previous.right - 1 : drop >= item.height * 0.8;
        assert(separate, `Possible overlap or incorrect reading order at: ${item.str}`);
      }
      previous = { y, right: x + item.width };
    }
    console.log(`Resume checks passed: 1 page, ${expected.length} fields in order, ${links.length} links, text bounds and spacing.`);
  } finally {
    await task.destroy();
  }
}
