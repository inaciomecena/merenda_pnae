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

  // contratos que ja possuem programacao nao recebem nova
  const progs = await j('/programacoes-entrega?limit=200');
  const comProg = new Set(progs.items.filter((p) => p.status !== 'CANCELADA').map((p) => p.contratoId));
  const alvos = vigentes.filter((c) => !comProg.has(c.id));
  console.log('sem programacao:', alvos.length);

  const amanha = new Date(Date.now() + 1 * 86400e3).toISOString().slice(0, 10);
  const resultados = [];

  for (const c of alvos) {
    try {
      const det = await j('/contratos/' + c.id);
      const itens = (det.itens || []).filter((i) => Number(i.quantidadeDisponivel) > 0);
      if (!itens.length) throw new Error('sem saldo disponivel nos itens');

      // 1. criar programacao com 50% do saldo de cada item
      const prog = await j('/programacoes-entrega', {
        method: 'POST',
        body: JSON.stringify({
          contratoId: c.id,
          unidadeEscolarId: c.escolaId,
          dataPrevista: amanha,
          periodoEntrega: 'Manha (teste SDD-024)',
          itens: itens.map((i) => ({
            contratoItemId: i.id,
            quantidadeProgramada: (Number(i.quantidadeDisponivel) * 0.5).toFixed(4),
          })),
        }),
      });

      // 2. programada -> confirmada
      await j('/programacoes-entrega/' + prog.id + '/status', {
        method: 'PATCH',
        body: JSON.stringify({ para: 'PROGRAMADA' }),
      });
      const confirmado = await j('/programacoes-entrega/' + prog.id + '/confirmar', { method: 'POST', body: JSON.stringify({}) });

      // 3. registrar entrega
      const entrega = await j('/entregas', {
        method: 'POST',
        body: JSON.stringify({
          programacaoId: prog.id,
          dataEntrega: amanha,
          itens: (confirmado.itens || prog.itens).map((i) => ({
            programacaoItemId: i.id,
            quantidadeInformada: String(i.quantidadeProgramada),
            quantidadeAceita: String(i.quantidadeProgramada),
            quantidadeRejeitada: '0.0000',
          })),
        }),
      });

      // 4. conferir
      await j('/entregas/' + entrega.id + '/status', {
        method: 'PATCH',
        body: JSON.stringify({ para: 'EM_CONFERENCIA' }),
      });
      const conf = await j('/entregas/' + entrega.id + '/conferir', { method: 'POST', body: JSON.stringify({}) });

      // 5. aceitar
      const aceito = await j('/entregas/' + entrega.id + '/aceitar', { method: 'POST', body: JSON.stringify({}) });

      console.log('OK   |', c.numero, '| prog:', prog.id?.slice(0, 8), '| entrega:', entrega.id?.slice(0, 8), '| status entrega:', aceito.status);
      resultados.push({ contrato: c.id, numero: c.numero, programacaoId: prog.id, entregaId: entrega.id, status: aceito.status });
    } catch (e) {
      console.log('FAIL |', c.numero, '|', String(e.message).slice(0, 220));
      resultados.push({ contrato: c.id, numero: c.numero, erro: String(e.message) });
    }
  }
  writeFileSync('output/e2e/sdd024/entregas-sdd024.json', JSON.stringify(resultados, null, 2));
  console.log('RESUMO:', resultados.filter((r) => !r.erro).length + '/' + resultados.length);
}

principal().catch((e) => { console.error(e); process.exit(1); });
