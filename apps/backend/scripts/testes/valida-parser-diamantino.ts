
import { SearchablePdfEditalParserService } from '../../src/modules/importador-editais/application/services/searchable-pdf-edital-parser.service';
import * as fs from 'fs';
import * as path from 'path';

const DIR = path.resolve(__dirname, '../../../../docs/dre-diamantino-editais');

async function main() {
  const parser = new SearchablePdfEditalParserService();
  const files = fs.readdirSync(DIR).filter((f) => /\.pdf$/i.test(f)).sort();
  const resumo: any[] = [];

  for (const file of files) {
    try {
      const buffer = fs.readFileSync(path.join(DIR, file));
      const parsed = await parser.parse(buffer, file);
      const pendentes = parsed.itens.filter((i) => i.pendenteConferencia).length;
      resumo.push({ file, ok: true, numero: parsed.numero, ano: parsed.ano, municipio: parsed.municipio, itens: parsed.itens.length, pendentes });
      console.log('OK   | ' + file.slice(0, 55).padEnd(55) + ' | nº ' + String(parsed.numero ?? '?') + '/' + String(parsed.ano ?? '?') + ' | ' + String(parsed.municipio ?? '?').slice(0, 22).padEnd(22) + ' | itens=' + parsed.itens.length + ' | pendentes=' + pendentes);
    } catch (e: any) {
      resumo.push({ file, ok: false, erro: e.message?.slice(0, 160) });
      console.log('FAIL | ' + file.slice(0, 55).padEnd(55) + ' | ' + (e.message || e).slice(0, 140));
    }
  }

  const ok = resumo.filter((r) => r.ok).length;
  console.log('RESUMO: ' + ok + '/' + resumo.length + ' PDFs processados | total itens=' + resumo.reduce((s, r) => s + (r.itens || 0), 0));
  fs.writeFileSync(path.join(__dirname, 'parser-diamantino-resultado.json'), JSON.stringify(resumo, null, 2));
}

main().catch((e) => { console.error(e); process.exit(1); });

