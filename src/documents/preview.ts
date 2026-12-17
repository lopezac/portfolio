import { readFile } from 'node:fs/promises';

export async function GET() {
  const pdf = await readFile('src/documents/Axel_Lopez_Cover_Letter.pdf');
  return new Response(pdf, {
    headers: { 'Content-Type': 'application/pdf', 'Cache-Control': 'no-store' },
  });
}
