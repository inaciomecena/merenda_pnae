import { readFileSync, writeFileSync } from 'fs';
const API = 'http://localhost:3000/api/v1';
const login = await fetch(API + '/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'admin@seaf.gov.br', password: 'Admin@123' }) }).then(r => r.json());
const token = login.data.accessToken;
const H = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const produtores = JSON.parse(readFileSync('output/e2e/sdd018/produtores-sdd021.json', 'utf8'));
const CATALOGO = JSON.parse(readFileSync('output/e2e/sdd018/catalogo.json', 'utf8'));

let criados = 0, falhas429 = 0, outros = 0;
for (const prod of produtores) {
  const lista = prod.nome.startsWith('Cooperativa') ? CATALOGO.slice(30) : CATALOGO.slice(0, 30);
  // produtos já existentes
  const existentes = await fetch(API + '/produtores/' + prod.id + '/produtos', { headers: H }).then(r => r.json()).catch(() => null);
  const nomesE = new Set(((existentes?.data || [])).map(p => p.produto));
  for (const item of lista) {
    if (nomesE.has(item.produto)) { criados++; continue; }
    let done = false;
    for (let tent = 0; tent < 5 && !done; tent++) {
      const resp = await fetch(API + '/produtores/' + prod.id + '/produtos', { method: 'POST', headers: H, body: JSON.stringify(item) }).then(r => r.json()).catch(() => null);
      if (resp?.success) { done = true; criados++; }
      else if (resp && JSON.stringify(resp).includes('Too Many')) { falhas429++; await sleep(1500); }
      else { outros++; if (tent === 4) console.log('FAIL', prod.nome, item.produto, JSON.stringify(resp?.message || '').slice(0, 60)); done = true; }
    }
    await sleep(120);
  }
}
console.log('total produtos ok:', criados, '| throttled:', falhas429, '| outros erros:', outros);
writeFileSync('output/e2e/sdd018/produtos-sdd021.json', JSON.stringify({ totalCriados: criados, throttled: falhas429, outros }, null, 2));
