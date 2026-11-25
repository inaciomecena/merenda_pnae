import { readFileSync, readdirSync, writeFileSync } from 'fs';
import { resolve, basename } from 'path';

const DIR = resolve('docs/dre-diamantino-editais');
const API = 'http://localhost:3000/api/v1';
const email = 'admin@seaf.gov.br';
const senha = 'Admin@123';

const logue = async () => {
  const r = await fetch(API + '/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password: senha }) });
  const j = await r.json();
  if (!j.success) throw new Error('login falhou: ' + JSON.stringify(j));
  return j.data.accessToken;
};

const processados = new Set([
  'EDITAL - CHAMADA PÚBLICA 003 2026 - DIAMANTINO.docx.pdf',
  'EDITAL - CHAMADA PÚBLICA 013 2026 - NOVA MUTUM.docx.pdf',
  'EDITAL - CHAMADA PÚBLICA 011 2026 - NOVA MARINGÁ.docx.pdf',
]);

(async () => {
  const token = await logue();
  const files = readdirSync(DIR).filter((f) => /.pdf$/i.test(f) && !f.startsWith('_') && !processados.has(f));
  const resultados = [];
  for (const file of files) {
    const buf = readFileSync(resolve(DIR, file));
    const form = new FormData();
    form.append('arquivo', new Blob([buf], { type: 'application/pdf' }), file);
    form.append('processarAutomaticamente', 'true');
    try {
      const resp = await fetch(API + '/importacoes/pdf', { method: 'POST', headers: { Authorization: 'Bearer ' + token }, body: form });
      const j = await resp.json();
      if (!j.success) throw new Error(j.message?.join?.(', ') || 'erro');
      const d = j.data;
      const itensCompletos = d.edital?.itens?.filter(i => !i.pendenteEdicao).length ?? '?';
      resultados.push({ file, ok: true, id: d.id, status: d.status, itens: d.quantidadeItens, completos: itensCompletos, municipio: d.municipioNome, numero: d.numeroExtraido });
      console.log('OK   | ' + file.slice(0, 55).padEnd(55) + ' | ' + d.numeroExtraido + ' | ' + d.municipioNome + ' | itens=' + d.quantidadeItens + ' completos=' + itensCompletos + ' | ' + d.status);
    } catch (e) {
      resultados.push({ file, ok: false, erro: String(e.message || e).slice(0, 200) });
      console.log('FAIL | ' + file.slice(0, 55).padEnd(55) + ' | ' + String(e.message || e).slice(0, 150));
    }
  }
  writeFileSync('output/e2e/sdd018/lote-importacoes.json', JSON.stringify(resultados, null, 2));
  console.log('RESUMO: ' + resultados.filter(r => r.ok).length + '/' + resultados.length + ' importados');
})();
