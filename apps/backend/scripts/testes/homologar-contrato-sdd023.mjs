import { readFileSync, writeFileSync } from 'fs';
const API = 'http://localhost:3000/api/v1';
const token = readFileSync('/tmp/pnae_token', 'utf8').trim();
const H = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };
const classificacoes = JSON.parse(readFileSync('output/e2e/sdd018/classificacao-sdd023.json', 'utf8'));

const resultados = [];
for (const c of classificacoes) {
  if (!c.ok) continue;
  const hResp = await fetch(API + '/chamadas-publicas/' + c.chamadaId + '/homologacao', { method: 'POST', headers: H, body: JSON.stringify({ fundamentacao: 'Resultado consolidado após prazo de recursos - teste SDD-023' }) }).then(r => r.json());
  if (!hResp.success) { console.log('FAIL homologar', c.chamada, JSON.stringify(hResp.message).slice(0, 60)); continue; }
  const contratoResp = await fetch(API + '/chamadas-publicas/projetos/' + c.projetoId + '/encaminhar-contrato', { method: 'POST', headers: H }).then(r => r.json());
  console.log((contratoResp.success ? 'OK  ' : 'FAIL') + ' | ' + c.chamada + ' | ' + (contratoResp.success ? 'contrato=' + (contratoResp.data.numero || contratoResp.data.id).toString().slice(0, 30) + ' valor=' + contratoResp.data.valorInicial : JSON.stringify(contratoResp.message).slice(0, 60)));
  resultados.push({ chamada: c.chamada, homologada: true, contrato: contratoResp.data?.id, valor: contratoResp.data?.valorInicial });
}
console.log('RESUMO contratos:', resultados.filter(r => r.contrato).length, '/', resultados.length);
