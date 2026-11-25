import { readFileSync, writeFileSync } from 'fs';
const API = 'http://localhost:3000/api/v1';
const token = readFileSync('/tmp/pnae_token', 'utf8').trim();
const H = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };

const chamadas = JSON.parse(readFileSync('output/e2e/sdd018/chamadas-sdd023.json', 'utf8'));
const mapa = JSON.parse(readFileSync('/tmp/produtores-map.json', 'utf8'));

// Inscricao do Produtor Teste de cada municipio na chamada correspondente
const resultados = [];
for (const ch of chamadas) {
  const nomeProdutor = 'Produtor Teste ' + ch.municipio;
  const produtorId = mapa[nomeProdutor];
  if (!produtorId) { console.log('SKIP', ch.numero, '- produtor nao encontrado:', nomeProdutor); continue; }
  const resp = await fetch(API + '/chamadas-publicas/' + ch.chamadaId + '/inscricoes', { method: 'POST', headers: H, body: JSON.stringify({ produtorId, categoria: 'INDIVIDUAL', representante: nomeProdutor, contato: '(65) 90000-0000', observacoes: 'Inscrição de teste SDD-023' }) }).then(r => r.json());
  const ok = resp.success;
  const motivo = ok ? 'inscrito' : JSON.stringify(resp.message).slice(0, 60);
  console.log((ok ? 'OK  ' : 'FAIL') + ' | ' + ch.numero + ' ' + ch.municipio.padEnd(24) + ' | ' + motivo);
  resultados.push({ chamada: ch.numero, produtor: nomeProdutor, ok, motivo });
}
writeFileSync('output/e2e/sdd018/inscricoes-sdd023.json', JSON.stringify(resultados, null, 2));
console.log('RESUMO:', resultados.filter(r => r.ok).length, '/', resultados.length);
