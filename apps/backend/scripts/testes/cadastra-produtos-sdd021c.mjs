import { readFileSync, writeFileSync } from 'fs';
const API = 'http://localhost:3000/api/v1';
const login = await fetch(API + '/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'admin@seaf.gov.br', password: 'Admin@123' }) }).then(r => r.json());
const token = login.data.accessToken;
const H = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };

const produtores = JSON.parse(readFileSync('output/e2e/sdd018/produtores-sdd021.json', 'utf8'));
const CATALOGO = JSON.parse(readFileSync('output/e2e/sdd018/catalogo.json', 'utf8'));

let ok = 0, falha = 0;
for (const prod of produtores) {
  const lista = prod.nome.startsWith('Cooperativa') ? CATALOGO.slice(30) : CATALOGO.slice(0, 30);
  const existentes = await fetch(API + '/produtores/' + prod.id + '/produtos', { headers: H }).then(r => r.json()).catch(() => null);
  const nomesE = new Set(((existentes?.data || [])).map(p => p.produto));
  const faltantes = lista.filter(i => !nomesE.has(i.produto));
  if (!faltantes.length) { continue; }
  for (const item of faltantes) {
    const resp = await fetch(API + '/produtores/' + prod.id + '/produtos', { method: 'POST', headers: H, body: JSON.stringify(item) }).then(r => r.json()).catch(() => null);
    if (resp?.success) ok++;
    else { falha++; console.log('FAIL', prod.nome, item.produto, JSON.stringify(resp?.message || resp).slice(0, 80)); }
  }
}
console.log('novos produtos:', ok, '| falhas:', falha);
