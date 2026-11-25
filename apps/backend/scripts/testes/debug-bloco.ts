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
  const section = lines.slice(idx + 1);
  const i2 = section.findIndex((l) => /^2\s*\.\s*AB[ÓO]BORA/i.test(l));
  console.log('=== BLOCO ITEM 2 (20 linhas) ===');
  section.slice(i2, i2 + 20).forEach((l, k) => console.log(String(k + 1).padStart(3) + ': "' + l.slice(0, 100) + '"'));
  await p.destroy();
}
main().catch((e) => { console.error(e); process.exit(1); });
