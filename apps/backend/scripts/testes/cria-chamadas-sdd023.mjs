import { writeFileSync } from 'fs';
const API = 'http://localhost:3000/api/v1';
const login = await fetch(API + '/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'admin@seaf.gov.br', password: 'Admin@123' }) }).then(r => r.json());
const token = login.data.accessToken;
const H = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };

// Publicar chamadas para todos os 14 editais 2026
const editais = [
  ['001/2026', 'a964d22f-973b-44df-a772-8d50fbf843e6', 'Alto Paraguai', '3122a23b-60f4-4664-bb1e-353bb6a9b330'],
  ['002/2026', '82f9e25e-af6e-4b17-a71b-63457a316fc4', 'Alto Paraguai', '3122a23b-60f4-4664-bb1e-353bb6a9b330'],
  ['003/2026', 'fee4fdab-352c-4650-a549-7a5b9c3899c2', 'Diamantino', '77ef7d70-4469-49a7-a2d2-2d577ebad5aa'],
  ['004/2026', '633e26e7-f723-4082-9327-367f4292a4ef', 'Arenápolis', '6a41e469-8b82-49fa-9099-31fb9cd653d0'],
  ['005/2026', 'e5507033-ac76-448e-8b82-12c5f670f6db', 'Nortelândia', 'd644dc88-5f58-4b90-a4e1-72c0731399b3'],
  ['006/2026', '3a89f9e8-6ae0-47a2-a57a-7d2c1aaf1ef9', 'Nova Marilândia', '99bf9048-0baa-462f-8a07-bb77aa1c765f'],
  ['007/2026', '72344c8f-6bf0-4c78-a185-344b758c8df3', 'Santo Afonso', '36e096ec-ac5e-450d-8fed-733e5720fe8f'],
  ['008/2026', '3581352e-2a25-4c74-8242-03eea85f6a01', 'Nobres', '6d5240aa-e9c8-49f0-b853-5ccc5bf16d69'],
  ['009/2026', '887bc27f-5775-4df4-a8b1-fb0006a70bd2', 'Rosário Oeste', '04826aef-092c-438b-94af-63b26f2b5970'],
  ['010/2026', '01dfac26-e2f9-4f8f-b1a0-fc38d96797e2', 'São José do Rio Claro', 'a18e863e-2e8a-4061-8a8d-830c883fa684'],
  ['011/2026', '7a542ccf-7b2b-4c2f-9f5d-5c28e72db745', 'Nova Maringá', '5e240df6-8748-492d-b1d2-be6be946e68a'],
  ['012/2026', '0fa029aa-95ee-4b1c-a370-b24e1e53f499', 'Nova Mutum', 'e9d1a9a1-92d5-4444-abfe-439288e4db39'],
  ['013/2026', '7e15d743-fb89-4de4-af16-5cd259a27834', 'Nova Mutum', 'e9d1a9a1-92d5-4444-abfe-439288e4db39'],
  ['014/2026', '2105539d-480d-4c6c-ac4d-cf5a65a3181d', 'Santa Rita do Trivelato', '3c475697-cf2b-4dcb-a20e-2d0958ec9173'],
];

const inicio = new Date(Date.now() - 7 * 86400e3).toISOString().slice(0, 10);
const fim = new Date(Date.now() + 45 * 86400e3).toISOString().slice(0, 10);
const criadas = [];
for (const [numero, editalId, mun, munId] of editais) {
  const payload = {
    editalId, numero: 'CP-' + numero, exercicio: 2026,
    objeto: 'Aquisição de gêneros alimentícios da agricultura familiar para o PNAE - ' + mun + ' (teste SDD-023)',
    municipioId: munId, inscricoesInicio: inicio, inscricoesFim: fim,
    localApresentacao: 'Secretaria Municipal de Educação de ' + mun,
  };
  const resp = await fetch(API + '/chamadas-publicas', { method: 'POST', headers: H, body: JSON.stringify(payload) }).then(r => r.json());
  if (!resp.success) { console.log('FAIL criar', numero, JSON.stringify(resp.message).slice(0, 80)); continue; }
  const chamadaId = resp.data.id;
  // publicar e abrir inscrições
  const p1 = await fetch(API + '/chamadas-publicas/' + chamadaId + '/transicoes/PUBLICADA', { method: 'POST', headers: H }).then(r => r.json());
  const p2 = await fetch(API + '/chamadas-publicas/' + chamadaId + '/transicoes/INSCRICOES_ABERTAS', { method: 'POST', headers: H }).then(r => r.json());
  const status = p2.success ? 'INSCRICOES_ABERTAS' : (p1.success ? 'PUBLICADA' : 'ERRO');
  criadas.push({ numero, editalId, chamadaId, status, municipio: mun });
  console.log('OK  ', numero, '|', mun.padEnd(24), '|', chamadaId.slice(0, 8), '|', status);
}
writeFileSync('output/e2e/sdd018/chamadas-sdd023.json', JSON.stringify(criadas, null, 2));
console.log('RESUMO:', criadas.filter(c => c.status === 'INSCRICOES_ABERTAS').length, 'chamadas com inscrições abertas');
