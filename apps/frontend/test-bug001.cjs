
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  const OUT = '../../output/e2e/sdd015';

  // Login
  await p.goto('http://localhost:5175/login');
  await p.waitForTimeout(2500);
  await p.locator('input').first().fill('admin@seaf.gov.br');
  await p.locator('input[type=password]').fill('Admin@123');
  await p.getByRole('button', { name: /entrar/i }).click();
  await p.waitForURL(/dashboard/, { timeout: 25000 });

  // TESTE BUG-001: clicar em "Novo Edital" deve abrir a composição, não voltar ao dashboard
  await p.goto('http://localhost:5175/editais');
  await p.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  await p.waitForTimeout(2000);
  await p.getByRole('link', { name: 'Novo Edital' }).click();
  await p.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  await p.waitForTimeout(2500);
  const urlFinal = p.url();
  const heading = await p.locator('h4, [class*=MuiTypography-h4]').first().textContent().catch(() => '');
  const bugCorrigido = urlFinal.includes('/editais/novo');
  console.log((bugCorrigido ? 'PASS' : 'FAIL') + ' | BUG-001 Novo Edital | URL=' + urlFinal + ' | heading=' + (heading || '').trim());
  await p.screenshot({ path: OUT + '/bug001-corrigido-novo-edital.png', fullPage: true });

  // Fluxo de composição: preencher o formulário do novo edital
  const campos = await p.locator('input, textarea').count();
  console.log('Campos no formulário de novo edital: ' + campos);
  await b.close();
})().catch(e => { console.error('ERRO:', e.message); process.exit(1); });

