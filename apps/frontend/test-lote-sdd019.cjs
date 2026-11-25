const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  await p.goto('http://localhost:5175/login', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1200);
  await p.locator('input').first().fill('admin@seaf.gov.br'); await p.locator('input[type=password]').fill('Admin@123');
  await p.getByRole('button', { name: /entrar/i }).click(); await p.waitForURL(/dashboard/, { timeout: 20000 });
  console.log('PASS | Login');
  await p.goto('http://localhost:5175/importacoes', { waitUntil: 'domcontentloaded' }); await p.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(2500);
  const body = await p.locator('body').innerText();
  const checks = [
    ['Lista de importações', /Lista de Importações/i.test(body)],
    ['Diamantino 003/2026', /003\/2026/i.test(body) && /Diamantino/i.test(body)],
    ['Alto Paraguai 001/2026', /001\/2026/i.test(body) && /Alto Paraguai/i.test(body)],
    ['Nova Mutum 013/2026', /013\/2026/i.test(body) && /Nova Mutum/i.test(body)],
    ['Status pendente', /Pendente de conferência|PENDENTE_CONFERENCIA/i.test(body)],
  ];
  for (const [name, ok] of checks) console.log((ok ? 'PASS' : 'FAIL') + ' | ' + name);
  await p.screenshot({ path: '../../output/e2e/sdd018/lista-lote.png', fullPage: true });
  await b.close(); if (checks.some(([, ok]) => !ok)) process.exit(2);
})();
