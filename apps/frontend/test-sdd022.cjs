const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  await p.goto('http://localhost:5175/login', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1200);
  await p.locator('input').first().fill('admin@seaf.gov.br'); await p.locator('input[type=password]').fill('Admin@123');
  await p.getByRole('button', { name: /entrar/i }).click(); await p.waitForURL(/dashboard/, { timeout: 20000 });
  console.log('PASS | Login');
  await p.goto('http://localhost:5175/balizamento', { waitUntil: 'domcontentloaded' }); await p.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(3000);
  const body = await p.locator('body').innerText();
  const checks = [
    ['Tela Balizamento carrega', /Balizamento/i.test(body)],
    ['Mostra editais/matches', /2026|MATCH|SUGEST/i.test(body)],
  ];
  // abrir detalhe do edital 003/2026 se houver link
  const link = p.locator('a').filter({ hasText: /003\/2026/ }).first();
  if (await link.count()) {
    await link.click().catch(() => {});
    await p.waitForTimeout(2500);
    const det = await p.locator('body').innerText();
    checks.push(['Detalhe com aprovados', /APROVADO/i.test(det)]);
    await p.screenshot({ path: '../../output/e2e/sdd018/balizamento-detalhe-sdd022.png', fullPage: true });
  }
  for (const [name, ok] of checks) console.log((ok ? 'PASS' : 'FAIL') + ' | ' + name);
  await p.screenshot({ path: '../../output/e2e/sdd018/balizamento-sdd022.png', fullPage: true });
  await b.close(); if (checks.some(([, ok]) => !ok)) process.exit(2);
})();
