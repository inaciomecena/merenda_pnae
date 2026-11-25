import { PDFParse } from 'pdf-parse';
import * as fs from 'fs';
import * as path from 'path';

const DIR = path.resolve(__dirname, '../../../../docs/dre-diamantino-editais');
const FILE = 'EDITAL - CHAMADA PÚBLICA 003 2026 - DIAMANTINO.docx.pdf';

async function main() {
  const buffer = fs.readFileSync(path.join(DIR, FILE));
  const p = new PDFParse({ data: buffer });
  const r = await p.getText();
  const lines = r.text.split(/\r?\n/).map((l) => l.replace(/\t+/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean);
  const idx = lines.findIndex((l) => /PRODUTO COM/i.test(l));
  const section = lines.slice(idx);
  const i9 = section.findIndex((l) => /^9\s*\.\s*BANANA NANICA/i.test(l));
  console.log('=== ITEM 9 ATÉ ITEM 11 ===');
  section.slice(i9, i9 + 50).forEach((l, k) => console.log(String(i9 + k).padStart(4) + ': ' + l.slice(0, 120)));
  await p.destroy();
}
main().catch((e) => { console.error(e); process.exit(1); });
