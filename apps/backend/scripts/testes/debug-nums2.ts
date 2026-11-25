import { SearchablePdfEditalParserService } from '../../src/modules/importador-editais/application/services/searchable-pdf-edital-parser.service';
import * as fs from 'fs';
import * as path from 'path';

const DIR = path.resolve(__dirname, '../../../../docs/dre-diamantino-editais');
const FILE = 'EDITAL - CHAMADA PÚBLICA 003 2026 - DIAMANTINO.docx.pdf';

async function main() {
  const buffer = fs.readFileSync(path.join(DIR, FILE));
  const parser = new SearchablePdfEditalParserService();
  const parsed = await parser.parse(buffer, FILE);
  console.log('ITENS: ' + parsed.itens.length);
  parsed.itens.forEach((it) => console.log('  nº ' + it.numeroItem + ' | ' + it.produtoOriginal.slice(0, 50) + ' | pend=' + it.pendenteConferencia));
}
main().catch((e) => { console.error(e); process.exit(1); });
