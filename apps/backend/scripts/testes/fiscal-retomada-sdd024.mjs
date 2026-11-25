import { readFileSync, writeFileSync, mkdirSync } from 'fs';

const API = 'http://localhost:3000/api/v1';
const token = readFileSync('/tmp/pnae_token', 'utf8').trim();
const H = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };
mkdirSync('output/e2e/sdd024', { recursive: true });

async function j(url, opts = {}) {
  const r = await fetch(API + url, { headers: H, ...opts });
  const body = await r.json().catch(() => ({}));
  if (!r.ok || body.success === false) {
    throw new Error((opts.method || 'GET') + ' ' + url + ': ' + JSON.stringify(body.message || body).slice(0, 240));
  }
  return body.data;
}

async function principal() {
  const nfs = await j('/notas-fiscais?limit=100');
  const hoje = new Date().toISOString().slice(0, 10);
  const resultados = [];

  for (const nf of nfs.items) {
    if (nf.numero.startsWith('90001')) continue; // NF preexistente de outro teste
    try {
      let status = nf.status;

      if (status === 'PENDENTE_PROCESSAMENTO') {
        await j('/notas-fiscais/' + nf.id, { method: 'PATCH', body: JSON.stringify({ status: 'PROCESSADA' }) });
        status = 'PROCESSADA';
      }
      if (status === 'PROCESSADA') {
        // vincular recebimentos aceitos aos itens da NF (por contratoItemId)
        const cand = await j('/notas-fiscais/' + nf.id + '/recebimentos/candidatos');
        const porContratoItem = new Map();
        for (const r of (cand.recebimentos || [])) {
          const lista = porContratoItem.get(r.contratoItemId) || [];
          lista.push(r);
          porContratoItem.set(r.contratoItemId, lista);
        }
        for (const item of (cand.itens || [])) {
          const disponiveis = porContratoItem.get(item.contratoItemId) || [];
          let restante = Number(item.quantidadeDisponivel);
          for (const rec of disponiveis) {
            if (restante <= 0) break;
            const qtd = Math.min(restante, Number(rec.quantidadeDisponivel));
            if (qtd <= 0) continue;
            await j('/notas-fiscais/' + nf.id + '/recebimentos', {
              method: 'POST',
              body: JSON.stringify({
                notaFiscalItemId: item.id,
                entregaId: rec.entregaId,
                entregaItemId: rec.entregaItemId,
                quantidadeVinculada: qtd.toFixed(4),
                observacoes: 'Vinculacao automatica de teste SDD-024',
              }),
            });
            restante -= qtd;
            rec.quantidadeDisponivel = String(Number(rec.quantidadeDisponivel) - qtd);
          }
        }
        // reexecutar conciliacao apos vinculos
        await j('/notas-fiscais/' + nf.id + '/conciliar', { method: 'POST' });
        status = 'PENDENTE_CONFERENCIA';
      }
      if (status === 'PENDENTE_CONFERENCIA' || status === 'EM_CONFERENCIA') {
        await j('/notas-fiscais/' + nf.id + '/conferencia', {
          method: 'POST',
          body: JSON.stringify({ acao: 'APROVAR', justificativa: 'Conferencia automatica de teste SDD-024' }),
        });
        status = 'AGUARDANDO_ATESTO';
      }
      if (status === 'AGUARDANDO_ATESTO') {
        const valorTotal = Number(nf.valorTotal);
        await j('/notas-fiscais/' + nf.id + '/atestos', {
          method: 'POST',
          body: JSON.stringify({ tipo: 'INTEGRAL', valorAtestado: valorTotal.toFixed(2), dataAtesto: hoje, justificativa: 'Atesto automatico de teste SDD-024' }),
        });
        status = 'ATESTADA';
      }
      if (status === 'ATESTADA') {
        const jaLiq = await j('/liquidacoes?notaFiscalId=' + nf.id + '&limit=5');
        let liq = jaLiq.items?.[0];
        if (!liq) {
          liq = await j('/liquidacoes', {
            method: 'POST',
            body: JSON.stringify({ notaFiscalId: nf.id, numeroProcesso: 'PROC-SDD024-' + Date.now() + '-' + nf.id.slice(0, 6), valorLiquidado: Number(nf.valorTotal).toFixed(2), dataLiquidacao: hoje, observacoes: 'Liquidacao de teste SDD-024' }),
          });
        }
        const jaPag = await j('/pagamentos?liquidacaoId=' + liq.id + '&limit=5');
        let pag = jaPag.items?.[0];
        if (!pag) {
          pag = await j('/pagamentos', {
            method: 'POST',
            body: JSON.stringify({ liquidacaoId: liq.id, valorPago: Number(nf.valorTotal).toFixed(2), dataPagamento: hoje, tipo: 'INTEGRAL', numeroOrdemPagamento: 'ORD-SDD024-' + Date.now(), observacoes: 'Pagamento de teste SDD-024' }),
          });
        }
        console.log('OK   |', nf.numero, '| status:', status, '| valor:', Number(nf.valorTotal).toFixed(2));
        resultados.push({ nf: nf.id, numero: nf.numero, liquidacaoId: liq.id, pagamentoId: pag.id, valor: Number(nf.valorTotal).toFixed(2) });
      } else {
        console.log('SKIP |', nf.numero, '| status:', status);
      }
    } catch (e) {
      console.log('FAIL |', nf.numero, '|', String(e.message).slice(0, 220));
      resultados.push({ nf: nf.id, numero: nf.numero, erro: String(e.message) });
    }
  }
  writeFileSync('output/e2e/sdd024/fiscal-retomada.json', JSON.stringify(resultados, null, 2));
  console.log('RESUMO:', resultados.filter((r) => !r.erro).length, 'ciclos completos');
}

principal().catch((e) => { console.error(e); process.exit(1); });
