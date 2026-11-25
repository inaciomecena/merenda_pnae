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
  const entregas = await j('/entregas?limit=200');
  const pendentes = entregas.items.filter((e) => e.status === 'REGISTRADA');
  console.log('entregas REGISTRADAS pendentes:', pendentes.length);

  const resultados = [];
  for (const e of pendentes) {
    try {
      await j('/entregas/' + e.id + '/status', { method: 'PATCH', body: JSON.stringify({ para: 'EM_CONFERENCIA' }) });
      await j('/entregas/' + e.id + '/conferir', { method: 'POST', body: JSON.stringify({}) });
      const aceito = await j('/entregas/' + e.id + '/aceitar', { method: 'POST', body: JSON.stringify({}) });
      console.log('OK   |', e.numero, '->', aceito.status);
      resultados.push({ id: e.id, numero: e.numero, status: aceito.status });
    } catch (err) {
      console.log('FAIL |', e.numero, '|', String(err.message).slice(0, 200));
      resultados.push({ id: e.id, numero: e.numero, erro: String(err.message) });
    }
  }
  writeFileSync('output/e2e/sdd024/entregas-finalizadas.json', JSON.stringify(resultados, null, 2));
  console.log('RESUMO:', resultados.filter((r) => !r.erro).length + '/' + resultados.length);
}

principal().catch((e) => { console.error(e); process.exit(1); });
