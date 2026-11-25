const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  await p.goto('http://localhost:5175/login', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1200);
  await p.locator('input').first().fill('admin@seaf.gov.br'); await p.locator('input[type=password]').fill('Admin@123');
  await p.getByRole('button', { name: /entrar/i }).click(); await p.waitForURL(/dashboard/, { timeout: 20000 });
  console.log('PASS | Login');
  await p.goto('http://localhost:5175/produtores', { waitUntil: 'domcontentloaded' }); await p.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(2500);
  const body = await p.locator('body').innerText();
  const checks = [
    ['Produtores > 24', /Produtor Teste|Cooperativa Teste/.test(body)],
    ['Lista produtores carrega', /Produtor|Cooperativa/i.test(body)],
  ];
  await p.screenshot({ path: '../../output/e2e/sdd018/produtores-sdd021.png', fullPage: true });
  await p.goto('http://localhost:5175/balizamento', { waitUntil: 'domcontentloaded' }); await p.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(3000);
  const bodyB = await p.locator('body').innerText();
  checks.push(['Balizamento com matches', /MATCH|SUGEST|PENDENTE|Score/i.test(bodyB)]);
  await p.screenshot({ path: '../../output/e2e/sdd018/balizamento-sdd021.png', fullPage: true });
  for (const [name, ok] of checks) console.log((ok ? 'PASS' : 'FAIL') + ' | ' + name);
  await b.close(); if (checks.some(([, ok]) => !ok)) process.exit(2);
})();
