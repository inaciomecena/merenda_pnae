import { readFileSync } from 'fs';

const API = 'http://localhost:3000/api/v1';
const token = readFileSync('/tmp/pnae_token', 'utf8').trim();
const H = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };

const cid = process.argv[2];
const PDF_MIN = Buffer.from('%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]>>endobj\nxref\n0 4\ntrailer<</Size 4/Root 1 0 R>>\n%%EOF\n');

const det = await fetch(API + '/contratos/' + cid, { headers: H }).then((r) => r.json());
const c = det.data;
console.log('estado atual:', c.status, '| docs:', c.documentos?.length, '| signatarios:', c.signatarios?.length);

if (c.status === 'RASCUNHO') {
  const r = await fetch(API + '/contratos/' + cid + '/encaminhar-conferencia', { method: 'POST', headers: H }).then((r) => r.json());
  console.log('conferencia:', r.success ? 'ok' : JSON.stringify(r.message).slice(0, 200));
}

const temAssinado = (c.documentos || []).some((d) => d.tipo === 'CONTRATO_ASSINADO');
if (!temAssinado) {
  const fd = new FormData();
  fd.append('arquivo', new Blob([PDF_MIN], { type: 'application/pdf' }), 'contrato-assinado.pdf');
  fd.append('tipo', 'CONTRATO_ASSINADO');
  fd.append('titulo', 'Contrato assinado (simulacao de teste SDD-024)');
  const r = await fetch(API + '/contratos/' + cid + '/documentos', { method: 'POST', headers: { Authorization: H.Authorization }, body: fd }).then((r) => r.json());
  console.log('anexo:', r.success ? 'ok' : JSON.stringify(r.message).slice(0, 200));
}

if ((c.signatarios || []).length < 2) {
  const r = await fetch(API + '/contratos/' + cid + '/enviar-assinatura', {
    method: 'POST', headers: H,
    body: JSON.stringify({ signatarios: [
      { nome: 'Secretaria de Estado de Educacao de MT', cargo: 'Representante Contratante', papel: 'CONTRATANTE' },
      { nome: 'Fornecedor PNAE (teste)', cargo: 'Representante Legal', papel: 'CONTRATADO' },
    ] }),
  }).then((r) => r.json());
  console.log('signatarios:', r.success ? 'ok' : JSON.stringify(r.message).slice(0, 200));
}

const hoje = new Date().toISOString().slice(0, 10);
const form = await fetch(API + '/contratos/' + cid + '/formalizar', { method: 'POST', headers: H, body: JSON.stringify({ dataFormalizacao: hoje }) }).then((r) => r.json());
console.log('formalizar:', form.success ? '-> ' + (form.data?.status || form.data?.contrato?.status) : JSON.stringify(form.message).slice(0, 300));
