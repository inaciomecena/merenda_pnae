import { SearchablePdfEditalParserService } from '../../src/modules/importador-editais/application/services/searchable-pdf-edital-parser.service';
import { PDFParse } from 'pdf-parse';
import * as fs from 'fs';
import * as path from 'path';

const DIR = path.resolve(__dirname, '../../../../docs/dre-diamantino-editais');
const FILE = 'EDITAL - CHAMADA PÚBLICA 003 2026 - DIAMANTINO.docx.pdf';

async function main() {
  const buffer = fs.readFileSync(path.join(DIR, FILE));
  const p = new PDFParse({ data: buffer });
  const result = await p.getText();
  const parser: any = new SearchablePdfEditalParserService();
  const cleaned = parser.cleanLines(result.text);
  const sec = parser.extractItemsSection(cleaned, cleaned.findIndex((l: string) => /PRODUTO COM/i.test(l)));
  console.log('secao:', sec.length);
  const blocks = parser.parseItems(sec);
  console.log('blocos:', blocks.length);
  blocks.slice(0, 3).forEach((b: any, i: number) => console.log(i + ':', JSON.stringify(b).slice(0, 180)));
  await p.destroy();
}
main().catch((e) => { console.error(e); process.exit(1); });
