
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  const OUT = '../../output/e2e/sdd015';
  const results = [];
  const reg = (t, s, d) => { results.push({ tela: t, status: s, detalhe: d }); console.log((s==='OK'?'PASS':'FAIL') + ' | ' + t + ' | ' + d); };

  // Login
  await p.goto('http://localhost:5175/login');
  await p.waitForTimeout(2500);
  await p.locator('input').first().fill('admin@seaf.gov.br');
  await p.locator('input[type=password]').fill('Admin@123');
  await p.getByRole('button', { name: /entrar/i }).click();
  await p.waitForURL(/dashboard/, { timeout: 25000 });
  reg('Login', 'OK', '');

  // Abrir Novo Edital
  await p.goto('http://localhost:5175/editais/novo', { waitUntil: 'domcontentloaded' });
  await p.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  await p.waitForTimeout(2500);
  await p.screenshot({ path: OUT + '/fluxo-novo-edital-01-formulario.png', fullPage: true });
  reg('Formulário Novo Edital', 'OK', 'aberto');

  // Inventariar campos para preencher corretamente
  const labels = await p.locator('.MuiFormControl-root label, .MuiTextField-root label').allTextContents();
  console.log('CAMPOS:', JSON.stringify(labels.slice(0, 25)));

  // Preencher campos de texto principais
  const preencher = async (labelRegex, valor) => {
    const campo = p.locator('.MuiFormControl-root').filter({ has: p.locator('label', { hasText: labelRegex }) }).first();
    if (await campo.count()) {
      const input = campo.locator('input, textarea').first();
      await input.fill(valor);
      return true;
    }
    return false;
  };
  let preenchidos = 0;
  if (await preencher(/número|numero/i, '999')) preenchidos++;
  if (await preencher(/ano|exerc/i, '2026')) preenchidos++;
  if (await preencher(/t[ií]tulo/i, 'Chamada Pública de Teste E2E 999/2026')) preenchidos++;
  if (await preencher(/objeto/i, 'Aquisição de gêneros alimentícios da agricultura familiar para teste E2E da plataforma.')) preenchidos++;
  reg('Preenchimento do formulário', preenchidos >= 3 ? 'OK' : 'WARN', preenchidos + ' campos preenchidos');
  await p.screenshot({ path: OUT + '/fluxo-novo-edital-02-preenchido.png', fullPage: true });

  // Salvar
  const btnSalvar = p.getByRole('button', { name: /salvar|criar|cadastrar/i }).first();
  if (await btnSalvar.count()) {
    await btnSalvar.scrollIntoViewIfNeeded().catch(() => {});
    await btnSalvar.click();
    await p.waitForTimeout(5000);
    await p.screenshot({ path: OUT + '/fluxo-novo-edital-03-apos-salvar.png', fullPage: true });
    const urlDepois = p.url();
    reg('Salvar Edital', /editais\/[a-f0-9-]/.test(urlDepois) ? 'OK' : 'WARN', 'URL=' + urlDepois);
  } else {
    reg('Salvar Edital', 'FAIL', 'botão salvar não encontrado');
  }

  await b.close();
})().catch(e => { console.error('FATAL:', e.message); process.exit(1); });

