import { writeFileSync } from 'fs';
const API = 'http://localhost:3000/api/v1';
const login = await fetch(API + '/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'admin@seaf.gov.br', password: 'Admin@123' }) }).then(r => r.json());
const token = login.data.accessToken;
const H = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };

const editais = [
  ['001/2026', 'Alto Paraguai', 'a964d22f-973b-44df-a772-8d50fbf843e6'],
  ['002/2026', 'Alto Paraguai (município a corrigir)', '82f9e25e-af6e-4b17-a71b-63457a316fc4'],
  ['003/2026', 'Diamantino', 'fee4fdab-352c-4650-a549-7a5b9c3899c2'],
  ['004/2026', 'Arenápolis', '633e26e7-f723-4082-9327-367f4292a4ef'],
  ['005/2026', 'Nortelândia', 'e5507033-ac76-448e-8b82-12c5f670f6db'],
  ['006/2026', 'Nova Marilândia', '3a89f9e8-6ae0-47a2-a57a-7d2c1aaf1ef9'],
  ['007/2026', 'Santo Afonso', '72344c8f-6bf0-4c78-a185-344b758c8df3'],
  ['008/2026', 'Nobres', '3581352e-2a25-4c74-8242-03eea85f6a01'],
  ['009/2026', 'Rosário Oeste', '887bc27f-5775-4df4-a8b1-fb0006a70bd2'],
  ['010/2026', 'São José do Rio Claro', '01dfac26-e2f9-4f8f-b1a0-fc38d96797e2'],
  ['011/2026', 'Nova Maringá', '7a542ccf-7b2b-4c2f-9f5d-5c28e72db745'],
  ['012/2026', 'Nova Mutum Rural', '0fa029aa-95ee-4b1c-a370-b24e1e53f499'],
  ['013/2026', 'Nova Mutum', '7e15d743-fb89-4de4-af16-5cd259a27834'],
  ['014/2026', 'Santa Rita do Trivelato', '2105539d-480d-4c6c-ac4d-cf5a65a3181d'],
];

const resumo = [];
for (const [numero, mun, id] of editais) {
  try {
    const resp = await fetch(API + '/balizamento/editais/' + id + '/executar', { method: 'POST', headers: H }).then(r => r.json());
    if (!resp.success) throw new Error(JSON.stringify(resp.message).slice(0, 100));
    const { criados, atualizados, total } = resp.data;
    const porStatus = {};
    for (const m of resp.data.matches || []) porStatus[m.status] = (porStatus[m.status] || 0) + 1;
    resumo.push({ numero, mun, editalId: id, criados, atualizados, total, porStatus });
    console.log('OK   | ' + numero + ' ' + String(mun).padEnd(30) + ' | criados=' + criados + ' atualizados=' + atualizados + ' total=' + total + ' | ' + JSON.stringify(porStatus));
  } catch (e) {
    resumo.push({ numero, mun, editalId: id, erro: String(e.message || e) });
    console.log('FAIL | ' + numero + ' ' + mun + ' | ' + String(e.message || e).slice(0, 120));
  }
}
writeFileSync('output/e2e/sdd018/balizamento-lote.json', JSON.stringify(resumo, null, 2));
const totalMatches = resumo.reduce((s, r) => s + (r.criados || 0), 0);
console.log('RESUMO: ' + resumo.filter(r => !r.erro).length + '/' + resumo.length + ' editais balizados | matches novos: ' + totalMatches);
