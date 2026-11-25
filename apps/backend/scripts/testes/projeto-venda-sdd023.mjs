import { readFileSync, writeFileSync } from 'fs';
const API = 'http://localhost:3000/api/v1';
const token = readFileSync('/tmp/pnae_token', 'utf8').trim();
const H = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };

const chamadas = JSON.parse(readFileSync('output/e2e/sdd018/chamadas-sdd023.json', 'utf8'));
const mapa = JSON.parse(readFileSync('/tmp/produtores-map.json', 'utf8'));

// Buscar itens confirmados de cada edital para montar o projeto de venda
const resultados = [];
for (const ch of chamadas) {
  const produtorId = mapa['Produtor Teste ' + ch.municipio];
  const editalResp = await fetch(API + '/editais/' + ch.editalId + '/itens?limit=10', { headers: H }).then(r => r.json()).catch(() => null);
  const itens = (editalResp?.data || []).filter(i => i.status === 'CONFIRMADO' && i.quantidade).slice(0, 5);
  if (!itens.length) { console.log('SKIP', ch.numero, '- sem itens confirmados'); continue; }
  const payload = {
    produtorId,
    categoria: 'INDIVIDUAL',
    identificacaoProjeto: 'PV-' + ch.numero.replace('/', '-') + '-TESTE',
    itens: itens.map(i => ({ produto: i.produtoOriginal, unidade: i.unidade, quantidade: Math.floor(i.quantidade * 0.5), precoUnitario: 10 })),
  };
  const resp = await fetch(API + '/chamadas-publicas/' + ch.chamadaId + '/projetos', { method: 'POST', headers: H, body: JSON.stringify(payload) }).then(r => r.json());
  const ok = resp.success;
  resultados.push({ chamada: ch.numero, projeto: resp.data?.id, ok, motivo: ok ? 'criado' : JSON.stringify(resp.message).slice(0, 80) });
  console.log((ok ? 'OK  ' : 'FAIL') + ' | ' + ch.numero + ' ' + ch.municipio.padEnd(24) + ' | itens=' + itens.length + (ok ? ' | projeto=' + resp.data.id.slice(0, 8) : ' | ' + JSON.stringify(resp.message).slice(0, 60)));
}
writeFileSync('output/e2e/sdd018/projetos-sdd023.json', JSON.stringify(resultados, null, 2));
console.log('RESUMO:', resultados.filter(r => r.ok).length, '/', resultados.length);
