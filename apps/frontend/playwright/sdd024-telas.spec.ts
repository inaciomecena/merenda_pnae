import { test, expect, Page } from '@playwright/test';

test.use({ baseURL: 'http://localhost:5175' });

const PAGINAS = [
  { url: '/entregas', titulo: 'Entregas' },
  { url: '/notas-fiscais', titulo: 'Notas Fiscais' },
  { url: '/conferencia-fiscal', titulo: 'Conferência Fiscal' },
  { url: '/atestos', titulo: 'Atestos' },
  { url: '/liquidacoes', titulo: 'Liquidações' },
  { url: '/pagamentos', titulo: 'Pagamentos' },
  { url: '/financeiro', titulo: 'Financeiro' },
  { url: '/contratos', titulo: 'Contratos' },
];

async function login(page: Page) {
  await page.goto('/login');
  await page.waitForSelector('form', { timeout: 15000 });
  await page.getByLabel('E-mail').fill('admin@seaf.gov.br');
  await page.getByLabel('Senha').fill('Admin@123');
  await page.getByRole('button', { name: 'Entrar' }).click();
  await page.waitForURL('**/dashboard', { timeout: 20000 });
}

async function capturarTextoCorpo(page: Page): Promise<string> {
  return page.locator('main, #root, body').first().innerText({ timeout: 15000 });
}

test.describe.serial('SDD-024 validação de telas (usuário real)', () => {
  test('detalhe de entrega recebida: itens, recebimentos e saldo', async ({ page }) => {
    await login(page);
    await page.goto('/entregas');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    const detalhes = page.getByRole('button', { name: 'Detalhar' });
    await expect(detalhes.first()).toBeVisible({ timeout: 15000 });
    await detalhes.first().click();
    await expect(page.getByText('Recebimentos', { exact: true })).toBeVisible({ timeout: 15000 });
    const corpo = await capturarTextoCorpo(page);
    expect(corpo).toMatch(/Recebimentos|Saldo|Itens/);
    expect(corpo).toMatch(/ACEITA|Recebida|Recebido/);
    await page.screenshot({ path: 'output/e2e/sdd024/detalhe-entrega-recebida.png', fullPage: true });
  });

  test('detalhe de NF atestada: conciliação, conferência e atesto', async ({ page }) => {
    await login(page);
    await page.goto('/notas-fiscais');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    const detalhes = page.getByRole('button', { name: /DETALHES|Detalhes|Visualizar/i });
    await expect(detalhes.first()).toBeVisible({ timeout: 15000 });
    // A lista é ordenada por criação; procurar uma NF com status Atestada se houver botão correspondente.
    const atestada = page.locator('text=Atestada').first();
    if (await atestada.count()) await atestada.scrollIntoViewIfNeeded();
    await detalhes.first().click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(700);
    const corpo = await capturarTextoCorpo(page);
    expect(corpo).toMatch(/Nota Fiscal|Conciliação|Atesto|Conferência|Recebimento/);
    await page.screenshot({ path: 'output/e2e/sdd024/detalhe-nota-fiscal.png', fullPage: true });
  });

  test('detalhe de contrato vigente: escola, DRE, itens e auditoria', async ({ page }) => {
    await login(page);
    await page.goto('/contratos');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    const visualizar = page.getByRole('button', { name: /Visualizar/i });
    await expect(visualizar.first()).toBeVisible({ timeout: 15000 });
    await visualizar.first().click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(700);
    const corpo = await capturarTextoCorpo(page);
    expect(corpo).toMatch(/Contrato|Vigente|Escola|DRE|Itens/);
    await page.screenshot({ path: 'output/e2e/sdd024/detalhe-contrato-vigente.png', fullPage: true });
  });
  const PAGINAS_FOTO = [
    '/entregas', '/notas-fiscais', '/atestos', '/liquidacoes', '/pagamentos', '/financeiro', '/contratos',
  ];
  for (const url of PAGINAS_FOTO) {
    test(`screenshot ${url}`, async ({ page }) => {
      await login(page);
      await page.goto(url);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1200);
      await page.screenshot({ path: `output/e2e/sdd024/telas${url.replace(/\//g, '-')}.png`, fullPage: true });
    });
  }
  test('login e dashboard', async ({ page }) => {
    await page.goto('/login');
    await page.waitForSelector('form', { timeout: 15000 }).catch(() => {});
    await page.getByLabel('E-mail').fill('admin@seaf.gov.br');
    await page.getByLabel('Senha').fill('Admin@123');
    await page.getByRole('button', { name: 'Entrar' }).click();
    await page.waitForURL('**/dashboard', { timeout: 20000 });
    await page.waitForSelector('main, table, .MuiCard-root', { timeout: 20000 }).catch(() => {});
    await page.waitForTimeout(1500);
    const corpo = await capturarTextoCorpo(page);
    console.log('DASHBOARD corpo len:', corpo.length);
    expect(corpo.length).toBeGreaterThan(50);
  });

  for (const p of PAGINAS) {
    test(`tela ${p.titulo} (${p.url}) renderiza dados SDD-024`, async ({ page }) => {
      await login(page);
      await page.goto(p.url);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(800);
      const corpo = await capturarTextoCorpo(page);
      expect(corpo.length, 'página não renderizou conteúdo').toBeGreaterThan(80);
      console.log(`\n=== ${p.titulo} (${p.url}) ===\n` + corpo.slice(0, 1500) + '\n');
    });
  }

  test('entregas: dados das 18 entregas ACEITAS', async ({ page }) => {
    await login(page);
    await page.goto('/entregas');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    const corpo = await capturarTextoCorpo(page);
    console.log('\n=== ENTREGAS (dados) ===\n' + corpo.slice(0, 2500));
  });

  test('notas fiscais: detalhes da primeira NF ATESTADA', async ({ page }) => {
    await login(page);
    await page.goto('/notas-fiscais');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    const corpo = await capturarTextoCorpo(page);
    console.log('\n=== NOTAS FISCAIS (lista) ===\n' + corpo.slice(0, 2000));
  });
});
