
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'http://localhost:5175';
const OUT = path.resolve(__dirname, '../../output/e2e/sdd015');
fs.mkdirSync(OUT, { recursive: true });

const results = [];
async function shot(p, name) {
  try { await p.screenshot({ path: path.join(OUT, name + '.png'), fullPage: true }); } catch (e) {}
}

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on('pageerror', e => consoleErrors.push('PAGEERROR: ' + e.message));

  function registrar(tela, status, detalhe) {
    results.push({ tela, status, detalhe });
    console.log((status === 'OK' ? 'PASS' : 'FAIL') + ' | ' + tela + (detalhe ? ' | ' + detalhe : ''));
  }

  // ===== LOGIN =====
  await page.goto(BASE + '/login', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(3000);
  const inputs = await page.locator('input').count();
  await shot(page, '01-login');
  registrar('Login (tela exibida)', inputs >= 2 ? 'OK' : 'FAIL', 'inputs=' + inputs);

  if (inputs < 2) {
    console.log('ABORTANDO: tela de login não renderizou.');
    await browser.close();
    fs.writeFileSync(path.join(OUT, 'resultado.json'), JSON.stringify(results, null, 2));
    process.exit(1);
  }

  await page.locator('input').first().fill('admin@seaf.gov.br');
  await page.locator('input[type=password]').fill('Admin@123');
  await page.getByRole('button', { name: /entrar/i }).click();
  const mudou = await page.waitForURL(/dashboard/, { timeout: 25000 }).then(() => true).catch(() => false);
  await page.waitForTimeout(3000);
  const urlAtual = page.url();
  const alerta = await page.locator('[role=alert]').textContent().catch(() => '');
  await shot(page, '02-dashboard');
  registrar('Login (autenticação)', urlAtual.includes('dashboard') ? 'OK' : 'FAIL', urlAtual + (alerta ? ' | alerta=' + alerta.trim().slice(0, 120) : ''));

  // ===== NAVEGAÇÃO EM TODAS AS TELAS =====
  const telas = [
    ['dashboard', /painel|dashboard|indicadores/i],
    ['editais', /editais/i],
    ['importacoes', /importa/i],
    ['importacoes/importar', /importar edital/i],
    ['escolas', /escolas/i],
    ['municipios', /munic/i],
    ['produtores', /produtores/i],
    ['produtos-referencia', /produtos/i],
    ['balizamento', /balizamento/i],
    ['propostas', /propostas/i],
    ['contratos', /contratos/i],
    ['entregas', /entregas/i],
    ['notas-fiscais', /notas/i],
    ['conferencia-fiscal', /confer/i],
    ['atestos', /atestos/i],
    ['liquidacoes', /liquida/i],
    ['pagamentos', /pagamentos/i],
    ['financeiro', /financeiro/i],
    ['prestacao-contas', /presta/i],
    ['chamadas-publicas', /chamadas/i],
    ['gestao-operacional', /operacional/i],
    ['organizacao', /organiza/i],
    ['usuarios', /usu.rios/i],
    ['vinculos', /v.nculos|fun/i],
    ['auditoria', /auditoria/i],
    ['configuracoes', /configura/i],
    ['homologacao', /homologa/i],
    ['templates-anexos', /modelos|template/i],
    ['mapa', /mapa/i],
    ['relatorios', /relat/i],
  ];

  for (let i = 0; i < telas.length; i++) {
    const [rota, headingEsperado] = telas[i];
    try {
      await page.goto(BASE + '/' + rota, { waitUntil: 'domcontentloaded', timeout: 25000 });
      await page.waitForLoadState('networkidle', { timeout: 12000 }).catch(() => {});
      await page.waitForTimeout(1500);
      const h1 = await page.locator('h1, h2, h3, h4, h5, h6, [class*=MuiTypography-h4], [class*=MuiTypography-h5]').filter({ visible: true }).first().textContent().catch(() => '');
      const ok = headingEsperado.test((h1 || '').toLowerCase());
      await shot(page, String(i + 3).padStart(2, '0') + '-tela-' + rota.replace(/\//g, '-'));
      registrar('Tela ' + rota, ok ? 'OK' : 'WARN', 'heading="' + (h1 || '').trim().slice(0, 60) + '"');
    } catch (e) {
      registrar('Tela ' + rota, 'FAIL', e.message.slice(0, 100));
    }
  }

  await browser.close();
  fs.writeFileSync(path.join(OUT, 'resultado.json'), JSON.stringify({ results, consoleErrors }, null, 2));
  const pass = results.filter(r => r.status === 'OK').length;
  const warn = results.filter(r => r.status === 'WARN').length;
  const fail = results.filter(r => r.status === 'FAIL').length;
  console.log('RESUMO: ' + pass + ' OK, ' + warn + ' WARN, ' + fail + ' FAIL de ' + results.length);
})().catch(e => { console.error('FATAL:', e); process.exit(1); });

