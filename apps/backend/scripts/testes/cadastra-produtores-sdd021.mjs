import { readFileSync, writeFileSync } from 'fs';
const API = 'http://localhost:3000/api/v1';
const login = await fetch(API + '/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'admin@seaf.gov.br', password: 'Admin@123' }) }).then(r => r.json());
const token = login.data.accessToken;
const H = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };

const MUN = {
  'Alto Paraguai': '3122a23b-60f4-4664-bb1e-353bb6a9b330',
  'Arenápolis': '6a41e469-8b82-49fa-9099-31fb9cd653d0',
  'Diamantino': '77ef7d70-4469-49a7-a2d2-2d577ebad5aa',
  'Nobres': '6d5240aa-e9c8-49f0-b853-5ccc5bf16d69',
  'Nortelândia': 'd644dc88-5f58-4b90-a4e1-72c0731399b3',
  'Nova Marilândia': '99bf9048-0baa-462f-8a07-bb77aa1c765f',
  'Nova Maringá': '5e240df6-8748-492d-b1d2-be6be946e68a',
  'Nova Mutum': 'e9d1a9a1-92d5-4444-abfe-439288e4db39',
  'Rosário Oeste': '04826aef-092c-438b-94af-63b26f2b5970',
  'Santa Rita do Trivelato': '3c475697-cf2b-4dcb-a20e-2d0958ec9173',
  'Santo Afonso': '36e096ec-ac5e-450d-8fed-733e5720fe8f',
  'São José do Rio Claro': 'a18e863e-2e8a-4061-8a8d-830c883fa684',
};

// CPF/CNPJ únicos por produtor (sequência de teste)
let seq = 100;
const nextCpf = () => '000.000.000-' + String(seq++).padStart(3, '0').slice(-2) + String(seq).slice(-1);
const nextCnpj = () => '00.000.000/' + String(seq++).padStart(4, '0').slice(-4) + '-01';

const existentes = await fetch(API + '/produtores', { headers: H }).then(r => r.json());
const rowsE = existentes.data.items || existentes.data.data || existentes.data;
const nomesE = new Set(rowsE.map(r => r.nome));

const criados = [];
for (const mun of Object.keys(MUN)) {
  const candidatos = [
    { nome: 'Produtor Teste ' + mun, cpfCnpj: nextCpf(), municipioId: MUN[mun], active: true },
    { nome: 'Cooperativa Teste ' + mun, cpfCnpj: nextCnpj(), municipioId: MUN[mun], active: true },
  ];
  for (const p of candidatos) {
    if (nomesE.has(p.nome)) { criados.push({ id: rowsE.find(r => r.nome === p.nome).id, nome: p.nome, municipio: mun, jaExistia: true }); continue; }
    const resp = await fetch(API + '/produtores', { method: 'POST', headers: H, body: JSON.stringify(p) }).then(r => r.json());
    if (resp.success) criados.push({ id: resp.data.id, nome: p.nome, municipio: mun });
    else console.log('FAIL', p.nome, JSON.stringify(resp.message).slice(0, 80));
  }
}
console.log('produtores prontos:', criados.length, '/', PRODUTORES_COUNT_OR_TOTAL);
var PRODUTORES_COUNT_OR_TOTAL = criados.length;
console.log('total:', criados.length);
writeFileSync('output/e2e/sdd018/produtores-sdd021.json', JSON.stringify(criados, null, 2));
