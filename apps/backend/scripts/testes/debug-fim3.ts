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
  const i52 = section.findIndex((l) => /^52\s*\.\s*SALSA/i.test(l));
  section.slice(i52 + 20, i52 + 85).forEach((l, k) => console.log(String(i52 + 21 + k).padStart(4) + ': ' + l.slice(0, 110)));
  await p.destroy();
}
main().catch((e) => { console.error(e); process.exit(1); });
