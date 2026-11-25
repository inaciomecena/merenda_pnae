import { writeFileSync } from 'fs';
const API = 'http://localhost:3000/api/v1';
const login = await fetch(API + '/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'admin@seaf.gov.br', password: 'Admin@123' }) }).then(r => r.json());
const token = login.data.accessToken;
const H = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };

const imps = await fetch(API + '/importacoes?limit=200', { headers: H }).then(r => r.json());
const rows = imps.data.items || imps.data.data || imps.data;
const pendentes = rows.filter(r => r.anoExtraido === 2026 && r.status === 'PENDENTE_CONFERENCIA' && r.editalId);
console.log('pendentes:', pendentes.length);

const resumo = [];
for (const imp of pendentes) {
  const det = await fetch(API + '/importacoes/' + imp.id, { headers: H }).then(r => r.json());
  const itens = det.data?.edital?.itens || [];
  if (!itens.length) { console.log('SKIP | ' + imp.id + ' sem itens'); continue; }
  const payload = { itens: itens.map(i => ({ id: i.id, produtoOriginal: i.produtoOriginal || ('ITEM ' + i.numeroItem), quantidade: i.quantidade ? Number(i.quantidade) : null, unidade: i.unidade, precoUnitario: i.precoUnitario ? Number(i.precoUnitario) : null, valorTotal: i.valorTotal ? Number(i.valorTotal) : null })) };
  const resp = await fetch(API + '/importacoes/' + imp.id + '/confirmar', { method: 'POST', headers: H, body: JSON.stringify(payload) }).then(r => r.json());
  const itensConfirmados = resp.success ? (resp.data?.edital?.itens || []).filter(i => i.status === 'CONFIRMADO').length : 0;
  resumo.push({ importacao: imp.id, arquivo: (imp.arquivoNome||'').slice(0,50), ok: resp.success, itensConfirmados, total: itens.length });
  console.log((resp.success ? 'OK  ' : 'FAIL') + ' | ' + (imp.arquivoNome||'').slice(0,48).padEnd(48) + ' | confirmados=' + itensConfirmados + '/' + itens.length + (resp.success ? '' : ' | ' + JSON.stringify(resp.message).slice(0,80)));
}
writeFileSync('output/e2e/sdd018/confirmacao-lote.json', JSON.stringify(resumo, null, 2));
console.log('RESUMO: ' + resumo.filter(r=>r.ok).length + '/' + resumo.length + ' confirmadas');
