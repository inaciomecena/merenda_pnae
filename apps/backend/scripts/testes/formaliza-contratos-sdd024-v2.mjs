import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { PrismaClient } from '@prisma/client';

const API = 'http://localhost:3000/api/v1';
const token = readFileSync('/tmp/pnae_token', 'utf8').trim();
const H = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };
const prisma = new PrismaClient();
mkdirSync('output/e2e/sdd024', { recursive: true });

async function j(url, opts = {}) {
  const r = await fetch(API + url, { headers: H, ...opts });
  const body = await r.json().catch(() => ({}));
  if (!r.ok || body.success === false) {
    throw new Error((opts.method || 'GET') + ' ' + url + ': ' + JSON.stringify(body.message || body).slice(0, 220));
  }
  return body.data;
}

async function principal() {
  const lista = await j('/contratos?limit=100');
  const contratos = lista.items.filter((c) => c.status === 'RASCUNHO');
  console.log('contratos em RASCUNHO:', contratos.length);

  const hoje = new Date().toISOString().slice(0, 10);
  const em120 = new Date(Date.now() + 120 * 86400e3).toISOString().slice(0, 10);
  const PDF_MIN = Buffer.from('%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]>>endobj\nxref\n0 4\ntrailer<</Size 4/Root 1 0 R>>\n%%EOF\n');

  const resultados = [];
  for (const c of contratos) {
    try {
      const det = await j('/contratos/' + c.id);
      const edital = await prisma.edital.findUnique({
        where: { id: c.editalId },
        select: { municipioId: true, escolaId: true, escolasVinculadas: { select: { escolaId: true } } },
      });
      if (!edital) throw new Error('edital nao encontrado');
      let escolaId = edital.escolaId || edital.escolasVinculadas[0]?.escolaId || null;
      let dreId = null;
      if (!escolaId && edital.municipioId) {
        const escolasMunicipio = await prisma.escola.findMany({
          where: { municipioId: edital.municipioId, deletedAt: null },
          select: { id: true },
        });
        const vincMunicipio = await prisma.vinculoEscolaDRE.findFirst({
          where: { escolaId: { in: escolasMunicipio.map((s) => s.id) }, ativo: true },
          orderBy: { createdAt: 'desc' },
        });
        if (vincMunicipio) escolaId = vincMunicipio.escolaId;
      }
      if (!escolaId) {
        const vincGlobal = await prisma.vinculoEscolaDRE.findFirst({
          where: { ativo: true },
          orderBy: { createdAt: 'desc' },
        });
        if (vincGlobal) escolaId = vincGlobal.escolaId;
      }
      if (escolaId) {
        const vinc = await prisma.vinculoEscolaDRE.findFirst({
          where: { escolaId, ativo: true },
          orderBy: { createdAt: 'desc' },
        });
        dreId = vinc?.dreId || null;
      }
      if (!escolaId || !dreId) throw new Error('sem vinculo escola/DRE (escola=' + escolaId + ', dre=' + dreId + ')');

      await j('/contratos/' + c.id, {
        method: 'PATCH',
        body: JSON.stringify({ versao: det.versao, escolaId, dreId, municipioId: edital.municipioId, vigenciaInicio: hoje, vigenciaFim: em120 }),
      });

      await j('/contratos/' + c.id + '/encaminhar-conferencia', { method: 'POST' });

      const fd = new FormData();
      fd.append('arquivo', new Blob([PDF_MIN], { type: 'application/pdf' }), 'contrato-assinado.pdf');
      fd.append('tipo', 'CONTRATO_ASSINADO');
      fd.append('titulo', 'Contrato assinado (simulacao de teste SDD-024)');
      const anexo = await fetch(API + '/contratos/' + c.id + '/documentos', {
        method: 'POST',
        headers: { Authorization: H.Authorization },
        body: fd,
      }).then((r) => r.json());
      if (!anexo.success) throw new Error('anexo: ' + JSON.stringify(anexo.message).slice(0, 160));

      await j('/contratos/' + c.id + '/enviar-assinatura', {
        method: 'POST',
        body: JSON.stringify({ signatarios: [
          { nome: 'Secretaria de Estado de Educacao de MT', cargo: 'Representante Contratante', papel: 'CONTRATANTE' },
          { nome: 'Fornecedor PNAE (teste)', cargo: 'Representante Legal', papel: 'CONTRATADO' },
        ] }),
      });

      const form = await j('/contratos/' + c.id + '/formalizar', {
        method: 'POST',
        body: JSON.stringify({ dataFormalizacao: hoje }),
      });
      console.log('OK   |', c.numero, '->', form.status);
      resultados.push({ id: c.id, numero: c.numero, status: form.status });
    } catch (e) {
      console.log('FAIL |', c.numero, '|', String(e.message).slice(0, 200));
      resultados.push({ id: c.id, numero: c.numero, erro: String(e.message) });
    }
  }
  writeFileSync('output/e2e/sdd024/contratos-formalizados-v2.json', JSON.stringify(resultados, null, 2));
  const ok = resultados.filter((r) => !r.erro).length;
  console.log('RESUMO:', ok + '/' + resultados.length, 'VIGENTES');
  await prisma.$disconnect();
}

principal().catch((e) => { console.error(e); process.exit(1); });
