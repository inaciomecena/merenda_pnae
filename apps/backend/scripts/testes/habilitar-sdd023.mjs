import { readFileSync, writeFileSync } from 'fs';
const API = 'http://localhost:3000/api/v1';
const token = readFileSync('/tmp/pnae_token', 'utf8').trim();
const H = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };
const projetos = JSON.parse(readFileSync('output/e2e/sdd018/projetos-sdd023.json', 'utf8'));
const resultados = [];
for (const p of projetos) {
  if (!p.ok) continue;
  const resp = await fetch(API + '/chamadas-publicas/projetos/' + p.projeto + '/habilitacao', { method: 'POST', headers: H, body: JSON.stringify({ status: 'HABILITADO', parecer: 'Documentação completa - teste SDD-023' }) }).then(r => r.json());
  const ok = resp.success;
  console.log((ok ? 'OK  ' : 'FAIL') + ' | ' + p.chamada + ' | ' + (ok ? 'status=' + resp.data.statusHabilitacao : JSON.stringify(resp.message).slice(0, 60)));
  resultados.push({ chamada: p.chamada, projeto: p.projeto, ok, status: resp.data?.statusHabilitacao });
}
console.log('RESUMO:', resultados.filter(r => r.ok).length, '/', resultados.length);
