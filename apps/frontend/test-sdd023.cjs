const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  await p.goto('http://localhost:5175/login', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1200);
  await p.locator('input').first().fill('admin@seaf.gov.br'); await p.locator('input[type=password]').fill('Admin@123');
  await p.getByRole('button', { name: /entrar/i }).click(); await p.waitForURL(/dashboard/, { timeout: 20000 });
  console.log('PASS | Login');
  await p.goto('http://localhost:5175/chamadas-publicas', { waitUntil: 'domcontentloaded' }); await p.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(3000);
  const body = await p.locator('body').innerText();
  const checks = [
    ['Tela Chamadas Públicas', /Chamada/i.test(body)],
    ['Chamadas 2026 visíveis', /2026/.test(body)],
    ['Status homologada ou resultado', /HOMOLOGADA|RESULTADO|SELE/i.test(body)],
  ];
  await p.screenshot({ path: '../../output/e2e/sdd018/chamadas-sdd023.png', fullPage: true });
  await p.goto('http://localhost:5175/contratos', { waitUntil: 'domcontentloaded' }); await p.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(2500);
  const bodyC = await p.locator('body').innerText();
  checks.push(['Tela Contratos', /Contrato|CH-CP/i.test(bodyC)]);
  checks.push(['Contratos 2026 listados', /CH-CP-001|CH-CP-003|CH-CP-013/.test(bodyC)]);
  await p.screenshot({ path: '../../output/e2e/sdd018/contratos-sdd023.png', fullPage: true });
  for (const [name, ok] of checks) console.log((ok ? 'PASS' : 'FAIL') + ' | ' + name);
  await b.close(); if (checks.some(([, ok]) => !ok)) process.exit(2);
})();
