import { readFileSync } from 'fs';
import { resolve } from 'path';
const API = 'http://localhost:3000/api/v1';
const login = await fetch(API + '/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'admin@seaf.gov.br', password: 'Admin@123' }) }).then(r => r.json());
const token = login.data.accessToken;
const buf = readFileSync(resolve('docs/dre-diamantino-editais/_EDITAL - CHAMADA PÚBLICA 001_2026 - ALTO PARAGUAI.docx.pdf'));
const form = new FormData();
form.append('arquivo', new Blob([buf], { type: 'application/pdf' }), 'EDITAL - CHAMADA PÚBLICA 001 2026 - ALTO PARAGUAI.docx.pdf');
form.append('processarAutomaticamente', 'true');
const resp = await fetch(API + '/importacoes/pdf', { method: 'POST', headers: { Authorization: 'Bearer ' + token }, body: form }).then(r => r.json());
if (!resp.success) { console.error('ERRO', resp); process.exit(1); }
const d = resp.data;
console.log('OK |', d.numeroExtraido, '|', d.municipioNome, '| itens:', d.quantidadeItens, '| status:', d.status);
