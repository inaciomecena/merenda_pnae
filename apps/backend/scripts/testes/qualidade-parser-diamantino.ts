import { SearchablePdfEditalParserService } from '../../src/modules/importador-editais/application/services/searchable-pdf-edital-parser.service';
import * as fs from 'fs';
import * as path from 'path';

const DIR = path.resolve(__dirname, '../../../../docs/dre-diamantino-editais');
const parser = new SearchablePdfEditalParserService();

async function main() {
  const files = fs.readdirSync(DIR).filter((f) => /\.pdf$/i.test(f)).sort();
  const resultados: any[] = [];
  for (const file of files) {
    const parsed = await parser.parse(fs.readFileSync(path.join(DIR, file)), file);
    const completos = parsed.itens.filter((i) => !i.pendenteConferencia).length;
    const qtdValida = parsed.itens.filter((i) => i.quantidade && i.quantidade > 0).length;
    const unidades = [...new Set(parsed.itens.map((i) => i.unidade).filter(Boolean))];
    const sequencia = parsed.itens.every((i, idx) => i.numeroItem === idx + 1);
    resultados.push({ file, itens: parsed.itens.length, completos, pendentes: parsed.itens.length - completos, qtdValida, unidades, sequencia });
    console.log((completos >= 1 ? 'PASS' : 'WARN') + ' | ' + file + ' | itens=' + parsed.itens.length + ' completos=' + completos + ' pendentes=' + (parsed.itens.length - completos) + ' qtd=' + qtdValida + ' seq=' + sequencia + ' unidades=' + unidades.join(','));
  }
  const diamantino = resultados.find((r) => r.file.includes('003 2026 - DIAMANTINO'));
  if (!diamantino || diamantino.itens < 50 || !diamantino.sequencia || diamantino.completos < 40) {
    throw new Error('Critério de qualidade do edital de Diamantino não atingido.');
  }
  fs.writeFileSync(path.join(DIR, 'parser-qualidade-resultado.json'), JSON.stringify(resultados, null, 2));
  console.log('RESUMO: ' + resultados.length + ' PDFs | Diamantino: ' + diamantino.itens + ' itens, ' + diamantino.completos + ' completos, ' + diamantino.pendentes + ' pendentes, sequência=' + diamantino.sequencia);
}
main().catch((e) => { console.error(e); process.exit(1); });
