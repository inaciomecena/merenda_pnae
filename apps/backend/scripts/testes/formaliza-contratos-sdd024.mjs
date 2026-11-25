import { readFileSync, writeFileSync } from 'fs';
const API = 'http://localhost:3000/api/v1';
const token = readFileSync('/tmp/pnae_token', 'utf8').trim();
const H = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };

const lista = await fetch(API + '/contratos?limit=100', { headers: H }).then(r => r.json());
const contratos = lista.data.items;
console.log('contratos:', contratos.length);

const hoje = new Date().toISOString().slice(0, 10);
const em120 = new Date(Date.now() + 120 * 86400e3).toISOString().slice(0, 10);

const resultados = [];
for (const c of contratos) {
  try {
    // 1. detalhar para pegar versao
    const det = await fetch(API + '/contratos/' + c.id, { headers: H }).then(r => r.json());
    const d = det.data;
    // 2. completar vigencia (necessario para formalizacao)
    const up = await fetch(API + '/contratos/' + c.id, { method: 'PATCH', headers: H, body: JSON.stringify({ versao: d.versao, vigenciaInicio: hoje, vigenciaFim: em120 }) }).then(r => r.json());
    if (!up.success) throw new Error('update: ' + JSON.stringify(up.message).slice(0, 60));
    // 3. encaminhar conferencia
    const conf = await fetch(API + '/contratos/' + c.id + '/encaminhar-conferencia', { method: 'POST', headers: H }).then(r => r.json());
    if (!conf.success) throw new Error('conferencia: ' + JSON.stringify(conf.message?.erros || conf.message).slice(0, 100));
    // 4. enviar assinatura
    const ass = await fetch(API + '/contratos/' + c.id + '/enviar-assinatura', { method: 'POST', headers: H, body: JSON.stringify({ signatarios: [
      { nome: 'Secretário de Educação ' + (d.municipio?.nome || 'MT'), cargo: 'Secretário Municipal de Educação', papel: 'CONTRATANTE' },
      { nome: 'Fornecedor PNAE', cargo: 'Representante Legal', papel: 'CONTRATADO' },
    ] }) }).then(r => r.json());
    if (!ass.success) throw new Error('assinatura: ' + JSON.stringify(ass.message).slice(0, 60));
    // 5. formalizar
    const form = await fetch(API + '/contratos/' + c.id + '/formalizar', { method: 'POST', headers: H, body: JSON.stringify({ dataFormalizacao: hoje }) }).then(r => r.json());
    if (!form.success) throw new Error('formalizar: ' + JSON.stringify(form.message).slice(0, 60));
    const status = form.data?.status || form.data?.contrato?.status;
    console.log('OK   | ' + c.numero.slice(0, 30).padEnd(30) + ' | VIGENTE/' + status);
    resultados.push({ contrato: c.id, numero: c.numero, status });
  } catch (e) {
    console.log('FAIL | ' + c.numero.slice(0, 30) + ' | ' + String(e.message).slice(0, 100));
    resultados.push({ contrato: c.id, numero: c.numero, erro: String(e.message) });
  }
}
writeFileSync('output/e2e/sdd018/contratos-formalizados-sdd024.json', JSON.stringify(resultados, null, 2));
console.log('RESUMO:', resultados.filter(r => !r.erro).length, '/', resultados.length);
