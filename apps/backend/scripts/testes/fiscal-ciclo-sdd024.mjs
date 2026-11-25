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
  const lista = await j('/contratos?limit=100');
  const vigentes = lista.items.filter((c) => c.status === 'VIGENTE');
  console.log('contratos VIGENTES:', vigentes.length);

  const hoje = new Date().toISOString().slice(0, 10);
  const resultados = [];

  for (const c of vigentes) {
    try {
      const existentes = await j('/notas-fiscais?contratoId=' + c.id + '&limit=10');
      if (existentes.items?.some((n) => n.status !== 'CANCELADA')) {
        console.log('SKIP |', c.numero, '| ja possui NF');
        continue;
      }
      const det = await j('/contratos/' + c.id);
      const itens = (det.itens || []).filter((i) => Number(i.quantidadeContratada) - Number(i.quantidadeDisponivel) > 0);
      if (!itens.length) throw new Error('sem itens contratados');

      // 1. criar nota fiscal
      const nfItens = itens.map((i, idx) => {
        const qtd = Number(i.quantidadeContratada) - Number(i.quantidadeDisponivel);
        const vu = Math.round(Number(i.valorUnitario) * 100) / 100;
        return {
          numeroItem: idx + 1,
          descricao: i.produto,
          unidadeComercial: i.unidade || undefined,
          quantidade: qtd.toFixed(4),
          valorUnitario: vu.toFixed(2),
          valorTotal: (qtd * vu).toFixed(2),
          contratoItemId: i.id,
        };
      });
      const valorTotal = nfItens.reduce((s, i) => s + Number(i.valorTotal), 0);
      const nf = await j('/notas-fiscais', {
        method: 'POST',
        body: JSON.stringify({
          contratoId: c.id,
          fornecedorId: c.produtorId,
          numero: 'NF-SDD024-' + c.numero.replace(/[^0-9]/g, '').slice(0, 8),
          serie: '1',
          dataEmissao: hoje,
          dataRecebimento: hoje,
          valorProdutos: valorTotal.toFixed(2),
          valorTotal: valorTotal.toFixed(2),
          itens: nfItens,
          observacoes: 'Nota fiscal de teste SDD-024 (ciclo fiscal completo)',
        }),
      });
      const nfId = nf.id;

      // 1b. transicionar PENDENTE_PROCESSAMENTO -> PROCESSADA
      await j('/notas-fiscais/' + nfId, {
        method: 'PATCH',
        body: JSON.stringify({ status: 'PROCESSADA' }),
      });

      // 2. conciliar
      await j('/notas-fiscais/' + nfId + '/conciliar', { method: 'POST' });

      // 3. conferencia fiscal (aprovar)
      await j('/notas-fiscais/' + nfId + '/conferencia', {
        method: 'POST',
        body: JSON.stringify({ acao: 'APROVAR', justificativa: 'Conferencia automatica de teste SDD-024' }),
      });

      // 4. atesto integral
      await j('/notas-fiscais/' + nfId + '/atestos', {
        method: 'POST',
        body: JSON.stringify({ tipo: 'INTEGRAL', valorAtestado: valorTotal.toFixed(2), dataAtesto: hoje, justificativa: 'Atesto automatico de teste SDD-024' }),
      });

      // 5. liquidacao
      const liq = await j('/liquidacoes', {
        method: 'POST',
        body: JSON.stringify({ notaFiscalId: nfId, numeroProcesso: 'PROC-SDD024-' + Date.now() + '-' + nfId.slice(0, 6), valorLiquidado: valorTotal.toFixed(2), dataLiquidacao: hoje, observacoes: 'Liquidez de teste SDD-024' }),
      });

      // 6. pagamento integral
      const pag = await j('/pagamentos', {
        method: 'POST',
        body: JSON.stringify({ liquidacaoId: liq.id, valorPago: valorTotal.toFixed(2), dataPagamento: hoje, tipo: 'INTEGRAL', numeroOrdemPagamento: 'ORD-SDD024-' + Date.now(), observacoes: 'Pagamento de teste SDD-024' }),
      });

      console.log('OK   |', c.numero, '| NF:', nfId.slice(0, 8), '| total:', valorTotal.toFixed(2), '| pag:', pag.status || 'REGISTRADO');
      resultados.push({ contrato: c.id, numero: c.numero, notaFiscalId: nfId, liquidacaoId: liq.id, pagamentoId: pag.id, valor: valorTotal.toFixed(2) });
    } catch (e) {
      console.log('FAIL |', c.numero, '|', String(e.message).slice(0, 220));
      resultados.push({ contrato: c.id, numero: c.numero, erro: String(e.message) });
    }
  }
  writeFileSync('output/e2e/sdd024/fiscal-ciclo.json', JSON.stringify(resultados, null, 2));
  console.log('RESUMO:', resultados.filter((r) => !r.erro).length, 'ciclos fiscais completos');
}

principal().catch((e) => { console.error(e); process.exit(1); });
