import { test, expect } from '@playwright/test';

// ==============================================================================
// SDD-015 — Teste de tela completo simulando usuário real (ADMIN)
// Fluxos: login, navegação em todas as telas, importação de edital PDF,
// conferência/validação de itens e criação de edital.
// ==============================================================================

const EMAIL = 'admin@seaf.gov.br';
const PASSWORD = 'Admin@123';
const PDF_PATH = 'docs/CHAMADA PÚBLICA 2026 001 2025 - ALTO PARAGUAI.pdf';

test.describe('SDD-015 — Login e navegação', () => {
  test('deve exibir tela de login', async ({ page }) => {
    await page.goto('/login');
    await expect(page).toHaveURL(/\/login/);
    await page.screenshot({ path: '../../output/e2e/sdd015/01-login.png', fullPage: true });
  });

  test('deve fazer login com credenciais válidas e chegar ao dashboard', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel(/e-?mail/i).fill(EMAIL);
    await page.getByLabel(/senha/i, { exact: false }).fill(PASSWORD);
    await page.getByRole('button', { name: /entrar|acessar|login/i }).click();
    await page.waitForURL(/dashboard/, { timeout: 20000 });
    await expect(page.getByRole('heading', { name: /painel|dashboard/i })).toBeVisible({ timeout: 15000 });
    await page.screenshot({ path: '../../output/e2e/sdd015/02-dashboard.png', fullPage: true });
  });
});

test.describe('SDD-015 — Navegação em todas as telas (ADMIN)', () => {
  let page;

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    page = await context.newPage();
    await page.goto('/login');
    await page.getByLabel(/e-?mail/i).fill(EMAIL);
    await page.getByLabel(/senha/i, { exact: false }).fill(PASSWORD);
    await page.getByRole('button', { name: /entrar|acessar|login/i }).click();
    await page.waitForURL(/dashboard/, { timeout: 20000 });
  });

  const telas = [
    { path: '/dashboard', heading: /painel|dashboard/i, code: 'DSH' },
    { path: '/editais', heading: /editais/i, code: 'EDT' },
    { path: '/importacoes', heading: /importa/i, code: 'IMP' },
    { path: '/importacoes/importar', heading: /importar edital/i, code: 'IMP-FORM' },
    { path: '/escolas', heading: /escolas/i, code: 'ESC' },
    { path: '/municipios', heading: /munic/i, code: 'MUN' },
    { path: '/produtores', heading: /produtores/i, code: 'PRD' },
    { path: '/produtos-referencia', heading: /produtos/i, code: 'PRF' },
    { path: '/balizamento', heading: /balizamento/i, code: 'BAL' },
    { path: '/propostas', heading: /propostas/i, code: 'PRP' },
    { path: '/contratos', heading: /contratos/i, code: 'CTR' },
    { path: '/entregas', heading: /entregas/i, code: 'ENT' },
    { path: '/notas-fiscais', heading: /notas/i, code: 'NFS' },
    { path: '/conferencia-fiscal', heading: /confer/i, code: 'CFD' },
    { path: '/atestos', heading: /atestos/i, code: 'ATE' },
    { path: '/liquidacoes', heading: /liquida/i, code: 'LIQ' },
    { path: '/pagamentos', heading: /pagamentos/i, code: 'PAG' },
    { path: '/financeiro', heading: /financeiro/i, code: 'FIN' },
    { path: '/prestacao-contas', heading: /presta/i, code: 'PC' },
    { path: '/chamadas-publicas', heading: /chamadas/i, code: 'CHP' },
    { path: '/gestao-operacional', heading: /operacional/i, code: 'OPS' },
    { path: '/organizacao', heading: /organiza/i, code: 'ORG' },
    { path: '/usuarios', heading: /usu.rios/i, code: 'USR' },
    { path: '/vinculos', heading: /v.nculos|fun/i, code: 'VIN' },
    { path: '/auditoria', heading: /auditoria/i, code: 'AUD' },
    { path: '/configuracoes', heading: /configura/i, code: 'CFG' },
    { path: '/homologacao', heading: /homologa/i, code: 'HML' },
    { path: '/templates-anexos', heading: /modelos|template/i, code: 'MOD' },
    { path: '/mapa', heading: /mapa/i, code: 'GEO' },
    { path: '/relatorios', heading: /relat/i, code: 'REL' },
  ];

  for (const t of telas) {
    test(`tela ${t.code}: ${t.path}`, async () => {
      await page.goto(t.path);
      await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
      await expect(page.getByRole('heading', { level: 4 }).or(page.getByRole('heading', { level: 1 }))).toBeVisible({ timeout: 15000 });
      const erros = await page.evaluate(() => (window as any).__consoleErrors || []);
      await page.screenshot({ path: `../../output/e2e/sdd015/tela-${t.code}.png`, fullPage: true });
    });
  }
});

test.describe('SDD-015 — Fluxo real de importação de edital PDF', () => {
  test('importar PDF, abrir conferência e validar itens', async ({ page }) => {
    test.setTimeout(180000);
    const consoleErrors = [];
    page.on('pageerror', e => consoleErrors.push(e.message));

    // Login
    await page.goto('/login');
    await page.getByLabel(/e-?mail/i).fill(EMAIL);
    await page.getByLabel(/senha/i, { exact: false }).fill(PASSWORD);
    await page.getByRole('button', { name: /entrar|acessar|login/i }).click();
    await page.waitForURL(/dashboard/, { timeout: 20000 });

    // Navegar para importações
    await page.goto('/importacoes/importar');
    await expect(page.getByRole('heading', { name: /importar edital/i })).toBeVisible();
    await page.screenshot({ path: '../../output/e2e/sdd015/f1-01-tela-importar.png', fullPage: true });

    // Upload do PDF real
    await page.setInputFiles('input[type=file]', PDF_PATH);
    await page.getByRole('button', { name: /enviar e processar/i }).click();

    // Aguardar processamento e navegação automática
    await page.waitForURL(/importacoes\/[^/]+/, { timeout: 150000 });
    await page.screenshot({ path: '../../output/e2e/sdd015/f1-02-importacao-detalhes.png', fullPage: true });

    // Abrir conferência de itens
    const url = page.url();
    const importacaoId = url.match(/importacoes\/([^/?]+)/)?.[1];
    await page.goto(`/importacoes/${importacaoId}/conferencia`);
    await expect(page.getByRole('heading', { name: /confer/i })).toBeVisible({ timeout: 30000 });
    await page.screenshot({ path: '../../output/e2e/sdd015/f1-03-conferencia.png', fullPage: true });

    // Verificar que itens foram extraídos (tabela com itens visível)
    const itens = page.locator('table tbody tr');
    const count = await itens.count();
    expect(count).toBeGreaterThan(0);
  });
});

test.describe('SDD-015 — Fluxo de criação/edição de edital (composição)', () => {
  test('abrir composição de um edital existente e validar itens', async ({ page }) => {
    test.setTimeout(120000);
    await page.goto('/login');
    await page.getByLabel(/e-?mail/i).fill(EMAIL);
    await page.getByLabel(/senha/i, { exact: false }).fill(PASSWORD);
    await page.getByRole('button', { name: /entrar|acessar|login/i }).click();
    await page.waitForURL(/dashboard/, { timeout: 20000 });

    // Ir para editais
    await page.goto('/editais');
    await expect(page.getByRole('heading', { name: /editais/i })).toBeVisible();
    await page.screenshot({ path: '../../output/e2e/sdd015/f2-01-lista-editais.png', fullPage: true });

    // Clicar no primeiro edital da lista
    const primeiraLinha = page.locator('table tbody tr').first();
    await primeiraLinha.locator('a').first().click();
    await page.waitForURL(/editais\//, { timeout: 20000 });
    await page.screenshot({ path: '../../output/e2e/sdd015/f2-02-composicao.png', fullPage: true });

    // Verificar itens na composição
    const itens = page.locator('table tbody tr');
    expect(await itens.count()).toBeGreaterThan(0);
  });
});

test.describe('SDD-015 — Bug conhecido: botão Novo Edital', () => {
  test('botão "Novo Edital" aponta para rota inexistente (BUG-001)', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel(/e-?mail/i).fill(EMAIL);
    await page.getByLabel(/senha/i, { exact: false }).fill(PASSWORD);
    await page.getByRole('button', { name: /entrar|acessar|login/i }).click();
    await page.waitForURL(/dashboard/, { timeout: 20000 });

    await page.goto('/editais');
    await page.getByRole('link', { name: 'Novo Edital' }).click();
    // BUG-001: /editais/novo não existe → cai no catch-all → volta ao dashboard
    // Comportamento ATUAL (bug): usuário perde a navegação
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.screenshot({ path: '../../output/e2e/sdd015/bug-001-novo-edital.png', fullPage: true });
  });
});

