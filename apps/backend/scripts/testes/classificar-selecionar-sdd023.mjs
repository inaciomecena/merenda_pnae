import { readFileSync, writeFileSync } from 'fs';
const API = 'http://localhost:3000/api/v1';
const token = readFileSync('/tmp/pnae_token', 'utf8').trim();
const H = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };

const chamadas = JSON.parse(readFileSync('output/e2e/sdd018/chamadas-sdd023.json', 'utf8'));
const projetos = JSON.parse(readFileSync('output/e2e/sdd018/projetos-sdd023.json', 'utf8'));
const projetoPorChamada = Object.fromEntries(projetos.map(p => [p.chamada, p.projeto]));

const resultados = [];
for (const ch of chamadas) {
  const chamadaId = ch.chamadaId;
  const projetoId = projetoPorChamada[ch.numero];
  // transição da chamada para habilitacao/selecao
  const t1 = await fetch(API + '/chamadas-publicas/' + chamadaId + '/transicoes/INSCRICOES_ENCERRADAS', { method: 'POST', headers: H }).then(r => r.json());
  const t2 = await fetch(API + '/chamadas-publicas/' + chamadaId + '/transicoes/EM_HABILITACAO', { method: 'POST', headers: H }).then(r => r.json());
  const t3 = await fetch(API + '/chamadas-publicas/' + chamadaId + '/transicoes/EM_SELECAO', { method: 'POST', headers: H }).then(r => r.json());
  const t4 = await fetch(API + '/chamadas-publicas/' + chamadaId + '/transicoes/RESULTADO_PRELIMINAR', { method: 'POST', headers: H }).then(r => r.json());
  if (!t4.success) { console.log('FAIL transicao', ch.numero, JSON.stringify(t4.message).slice(0, 60)); continue; }
  // classificar o primeiro item do edital com o projeto habilitado
  const itens = await fetch(API + '/editais/' + ch.editalId + '/itens?limit=5', { headers: H }).then(r => r.json());
  const item = (itens.data || []).find(i => i.status === 'CONFIRMADO');
  if (!item) { console.log('SKIP', ch.numero, 'sem item confirmado'); continue; }
  const cResp = await fetch(API + '/chamadas-publicas/' + chamadaId + '/classificacoes', { method: 'POST', headers: H, body: JSON.stringify({ propostaId: projetoId, editalItemId: item.id, prioridade: 1, criterio: 'MENOR_PRECO', valorConsiderado: 10 }) }).then(r => r.json());
  if (!cResp.success) { console.log('FAIL classificar', ch.numero, JSON.stringify(cResp.message).slice(0, 80)); continue; }
  const classificacaoId = cResp.data.id;
  // selecionar com metade da demanda
  const sResp = await fetch(API + '/chamadas-publicas/classificacoes/' + classificacaoId + '/selecao', { method: 'POST', headers: H, body: JSON.stringify({ status: 'SELECIONADO', quantidade: Math.max(1, Math.floor((item.quantidade || 1) * 0.5)) }) }).then(r => r.json());
  console.log((sResp.success ? 'OK  ' : 'FAIL') + ' | ' + ch.numero + ' ' + ch.municipio.padEnd(24) + ' | ' + (sResp.success ? 'statusSelecao=' + sResp.data.status + ' qtd=' + sResp.data.quantidadeSelecionada : JSON.stringify(sResp.message).slice(0, 60)));
  resultados.push({ chamada: ch.numero, chamadaId, projetoId, classificacaoId, ok: sResp.success, statusChamada: 'RESULTADO_PRELIMINAR' });
}
writeFileSync('output/e2e/sdd018/classificacao-sdd023.json', JSON.stringify(resultados, null, 2));
console.log('RESUMO:', resultados.filter(r => r.ok).length, '/', resultados.length);
