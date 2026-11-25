import { SearchablePdfEditalParserService } from '../../src/modules/importador-editais/application/services/searchable-pdf-edital-parser.service';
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
  console.log('TOTAL LINHAS: ' + lines.length);
  const idx = lines.findIndex((l) => /PRODUTO COM/i.test(l) || (/ESPECIFICA/i.test(l) && /QUANTIDADE|MEDIDA/i.test(l)));
  console.log('IDX TABELA: ' + idx);
  console.log('=== CONTEXTO TABELA ===');
  lines.slice(Math.max(0, idx - 5), idx + 35).forEach((l, i) => console.log(String(idx - 5 + i).padStart(4) + ': ' + l.slice(0, 150)));
  const parser = new SearchablePdfEditalParserService();
  const parsed = await parser.parse(buffer, FILE);
  console.log('=== ITENS EXTRAIDOS (6) ===');
  parsed.itens.slice(0, 6).forEach((it, i) => console.log((i + 1) + ': ' + JSON.stringify(it).slice(0, 260)));
  await p.destroy();
}
main().catch((e) => { console.error(e); process.exit(1); });
