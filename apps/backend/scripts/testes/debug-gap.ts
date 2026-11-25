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
  // contexto entre item 9 e 11 (linha 170 do dump anterior)
  console.log('=== LINHAS 170-215 ===');
  lines.slice(170, 215).forEach((l, k) => console.log(String(171 + k).padStart(4) + ': ' + l.slice(0, 120)));
  await p.destroy();
}
main().catch((e) => { console.error(e); process.exit(1); });
