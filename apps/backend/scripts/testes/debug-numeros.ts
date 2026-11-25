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
  // achar padrões de início de item numerado
  const inicios: string[] = [];
  section.forEach((l, i) => {
    if (/^\d+\s*\.\s*[A-ZÁÀÃÂÉÊÍÓÔÕÚÇ]/.test(l) || /^\d+\.\s*$/.test(l) || /^\d+$/.test(l)) {
      inicios.push(i + ': ' + l.slice(0, 60));
    }
  });
  console.log('CANDIDATOS A INICIO DE ITEM: ' + inicios.length);
  inicios.slice(0, 40).forEach((s) => console.log(s));
  // ver contexto em torno do item 10/11
  const i10 = lines.findIndex((l) => /10\s*\.\s*[A-Z]/.test(l));
  console.log('=== CONTEXTO ITEM 10-12 ===');
  lines.slice(Math.max(0, i10 - 6), i10 + 30).forEach((l, k) => console.log(String(Math.max(0, i10 - 6) + k).padStart(4) + ': ' + l.slice(0, 120)));
  await p.destroy();
}
main().catch((e) => { console.error(e); process.exit(1); });
