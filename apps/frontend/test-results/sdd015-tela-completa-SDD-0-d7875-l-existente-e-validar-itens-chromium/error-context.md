# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: sdd015-tela-completa.spec.ts >> SDD-015 — Fluxo de criação/edição de edital (composição) >> abrir composição de um edital existente e validar itens
- Location: playwright/sdd015-tela-completa.spec.ts:129:3

# Error details

```
Test timeout of 120000ms exceeded.
```

```
Error: locator.fill: Test timeout of 120000ms exceeded.
Call log:
  - waiting for getByLabel(/e-?mail/i)

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - region "Notifications Alt+T"
  - generic [ref=e6]:
    - banner [ref=e7]:
      - generic [ref=e8]:
        - img "SigSeaf" [ref=e10]
        - generic [ref=e11]:
          - heading "Agricultura Familiar de Mato Grosso" [level=1] [ref=e12]
          - paragraph [ref=e13]: Secretaria de Estado de Agricultura Familiar de Mato Grosso
    - main [ref=e14]:
      - generic [ref=e15]:
        - generic [ref=e16]:
          - generic [ref=e17]:
            - heading "Fortalecendo o campo, gerando renda e garantindo segurança alimentar." [level=2] [ref=e18]
            - paragraph [ref=e19]: A plataforma SigSeaf integra informações, programas e investimentos voltados à agricultura familiar de Mato Grosso, conectando equipes da SEAF e prefeituras municipais.
          - generic [ref=e20]:
            - generic [ref=e21]:
              - generic [ref=e22]:
                - heading "Acesso SEAF" [level=3] [ref=e23]
                - paragraph [ref=e24]: Portal interno destinado à equipe da Secretaria de Agricultura Familiar de Mato Grosso.
              - button "Acesso SEAF" [ref=e25] [cursor=pointer]
            - generic [ref=e26]:
              - generic [ref=e27]:
                - heading "Acesso Municípios" [level=3] [ref=e28]
                - paragraph [ref=e29]: Ambiente exclusivo para prefeituras municipais acompanharem programas, ações e registros.
                - paragraph [ref=e30]: "Primeiro acesso: use o e-mail oficial cadastrado na SEAF e a senha 123mudar. Após o primeiro login será obrigatório alterar a senha."
              - button "Acesso Municípios" [ref=e31] [cursor=pointer]
        - generic [ref=e32]:
          - generic [ref=e33]:
            - generic [ref=e34]:
              - heading "Acesso ao SAF" [level=3] [ref=e35]
              - paragraph [ref=e36]: Selecione seu município para acessar diretamente a página correspondente no portal SAF.
            - button "Acesso ao SAF" [ref=e37] [cursor=pointer]
          - generic [ref=e38]:
            - generic [ref=e39]:
              - heading "Acesso Calcário" [level=3] [ref=e40]
              - paragraph [ref=e41]: Portal das empresas fornecedoras para acesso ao painel de carregamentos de calcário.
            - button "Acesso Calcário" [ref=e42] [cursor=pointer]
          - generic [ref=e43]:
            - generic [ref=e44]:
              - heading "Painel Público SEAF" [level=3] [ref=e45]
              - paragraph [ref=e46]: Centralize o acesso aos painéis e dashboards públicos das políticas acompanhadas pela SEAF.
            - button "Abrir Painéis Públicos" [ref=e47] [cursor=pointer]
          - generic [ref=e48]:
            - generic [ref=e49]:
              - heading "Plataforma PMAF" [level=3] [ref=e50]
              - paragraph [ref=e51]: Acesse a Plataforma PMAF para consultar os serviços e recursos disponíveis.
            - link "Acessar Plataforma PMAF" [ref=e52] [cursor=pointer]:
              - /url: https://pmaf.professoralexandre.com/
    - contentinfo [ref=e53]:
      - paragraph [ref=e54]: "Governo de Mato Grosso • Secretaria de Estado de Agricultura Familiar • Dados: SEAF-MT e IBGE"
```

# Test source

```ts
  32  |   let page;
  33  | 
  34  |   test.beforeAll(async ({ browser }) => {
  35  |     const context = await browser.newContext();
  36  |     page = await context.newPage();
  37  |     await page.goto('/login');
  38  |     await page.getByLabel(/e-?mail/i).fill(EMAIL);
  39  |     await page.getByLabel(/senha/i, { exact: false }).fill(PASSWORD);
  40  |     await page.getByRole('button', { name: /entrar|acessar|login/i }).click();
  41  |     await page.waitForURL(/dashboard/, { timeout: 20000 });
  42  |   });
  43  | 
  44  |   const telas = [
  45  |     { path: '/dashboard', heading: /painel|dashboard/i, code: 'DSH' },
  46  |     { path: '/editais', heading: /editais/i, code: 'EDT' },
  47  |     { path: '/importacoes', heading: /importa/i, code: 'IMP' },
  48  |     { path: '/importacoes/importar', heading: /importar edital/i, code: 'IMP-FORM' },
  49  |     { path: '/escolas', heading: /escolas/i, code: 'ESC' },
  50  |     { path: '/municipios', heading: /munic/i, code: 'MUN' },
  51  |     { path: '/produtores', heading: /produtores/i, code: 'PRD' },
  52  |     { path: '/produtos-referencia', heading: /produtos/i, code: 'PRF' },
  53  |     { path: '/balizamento', heading: /balizamento/i, code: 'BAL' },
  54  |     { path: '/propostas', heading: /propostas/i, code: 'PRP' },
  55  |     { path: '/contratos', heading: /contratos/i, code: 'CTR' },
  56  |     { path: '/entregas', heading: /entregas/i, code: 'ENT' },
  57  |     { path: '/notas-fiscais', heading: /notas/i, code: 'NFS' },
  58  |     { path: '/conferencia-fiscal', heading: /confer/i, code: 'CFD' },
  59  |     { path: '/atestos', heading: /atestos/i, code: 'ATE' },
  60  |     { path: '/liquidacoes', heading: /liquida/i, code: 'LIQ' },
  61  |     { path: '/pagamentos', heading: /pagamentos/i, code: 'PAG' },
  62  |     { path: '/financeiro', heading: /financeiro/i, code: 'FIN' },
  63  |     { path: '/prestacao-contas', heading: /presta/i, code: 'PC' },
  64  |     { path: '/chamadas-publicas', heading: /chamadas/i, code: 'CHP' },
  65  |     { path: '/gestao-operacional', heading: /operacional/i, code: 'OPS' },
  66  |     { path: '/organizacao', heading: /organiza/i, code: 'ORG' },
  67  |     { path: '/usuarios', heading: /usu.rios/i, code: 'USR' },
  68  |     { path: '/vinculos', heading: /v.nculos|fun/i, code: 'VIN' },
  69  |     { path: '/auditoria', heading: /auditoria/i, code: 'AUD' },
  70  |     { path: '/configuracoes', heading: /configura/i, code: 'CFG' },
  71  |     { path: '/homologacao', heading: /homologa/i, code: 'HML' },
  72  |     { path: '/templates-anexos', heading: /modelos|template/i, code: 'MOD' },
  73  |     { path: '/mapa', heading: /mapa/i, code: 'GEO' },
  74  |     { path: '/relatorios', heading: /relat/i, code: 'REL' },
  75  |   ];
  76  | 
  77  |   for (const t of telas) {
  78  |     test(`tela ${t.code}: ${t.path}`, async () => {
  79  |       await page.goto(t.path);
  80  |       await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
  81  |       await expect(page.getByRole('heading', { level: 4 }).or(page.getByRole('heading', { level: 1 }))).toBeVisible({ timeout: 15000 });
  82  |       const erros = await page.evaluate(() => (window as any).__consoleErrors || []);
  83  |       await page.screenshot({ path: `../../output/e2e/sdd015/tela-${t.code}.png`, fullPage: true });
  84  |     });
  85  |   }
  86  | });
  87  | 
  88  | test.describe('SDD-015 — Fluxo real de importação de edital PDF', () => {
  89  |   test('importar PDF, abrir conferência e validar itens', async ({ page }) => {
  90  |     test.setTimeout(180000);
  91  |     const consoleErrors = [];
  92  |     page.on('pageerror', e => consoleErrors.push(e.message));
  93  | 
  94  |     // Login
  95  |     await page.goto('/login');
  96  |     await page.getByLabel(/e-?mail/i).fill(EMAIL);
  97  |     await page.getByLabel(/senha/i, { exact: false }).fill(PASSWORD);
  98  |     await page.getByRole('button', { name: /entrar|acessar|login/i }).click();
  99  |     await page.waitForURL(/dashboard/, { timeout: 20000 });
  100 | 
  101 |     // Navegar para importações
  102 |     await page.goto('/importacoes/importar');
  103 |     await expect(page.getByRole('heading', { name: /importar edital/i })).toBeVisible();
  104 |     await page.screenshot({ path: '../../output/e2e/sdd015/f1-01-tela-importar.png', fullPage: true });
  105 | 
  106 |     // Upload do PDF real
  107 |     await page.setInputFiles('input[type=file]', PDF_PATH);
  108 |     await page.getByRole('button', { name: /enviar e processar/i }).click();
  109 | 
  110 |     // Aguardar processamento e navegação automática
  111 |     await page.waitForURL(/importacoes\/[^/]+/, { timeout: 150000 });
  112 |     await page.screenshot({ path: '../../output/e2e/sdd015/f1-02-importacao-detalhes.png', fullPage: true });
  113 | 
  114 |     // Abrir conferência de itens
  115 |     const url = page.url();
  116 |     const importacaoId = url.match(/importacoes\/([^/?]+)/)?.[1];
  117 |     await page.goto(`/importacoes/${importacaoId}/conferencia`);
  118 |     await expect(page.getByRole('heading', { name: /confer/i })).toBeVisible({ timeout: 30000 });
  119 |     await page.screenshot({ path: '../../output/e2e/sdd015/f1-03-conferencia.png', fullPage: true });
  120 | 
  121 |     // Verificar que itens foram extraídos (tabela com itens visível)
  122 |     const itens = page.locator('table tbody tr');
  123 |     const count = await itens.count();
  124 |     expect(count).toBeGreaterThan(0);
  125 |   });
  126 | });
  127 | 
  128 | test.describe('SDD-015 — Fluxo de criação/edição de edital (composição)', () => {
  129 |   test('abrir composição de um edital existente e validar itens', async ({ page }) => {
  130 |     test.setTimeout(120000);
  131 |     await page.goto('/login');
> 132 |     await page.getByLabel(/e-?mail/i).fill(EMAIL);
      |                                       ^ Error: locator.fill: Test timeout of 120000ms exceeded.
  133 |     await page.getByLabel(/senha/i, { exact: false }).fill(PASSWORD);
  134 |     await page.getByRole('button', { name: /entrar|acessar|login/i }).click();
  135 |     await page.waitForURL(/dashboard/, { timeout: 20000 });
  136 | 
  137 |     // Ir para editais
  138 |     await page.goto('/editais');
  139 |     await expect(page.getByRole('heading', { name: /editais/i })).toBeVisible();
  140 |     await page.screenshot({ path: '../../output/e2e/sdd015/f2-01-lista-editais.png', fullPage: true });
  141 | 
  142 |     // Clicar no primeiro edital da lista
  143 |     const primeiraLinha = page.locator('table tbody tr').first();
  144 |     await primeiraLinha.locator('a').first().click();
  145 |     await page.waitForURL(/editais\//, { timeout: 20000 });
  146 |     await page.screenshot({ path: '../../output/e2e/sdd015/f2-02-composicao.png', fullPage: true });
  147 | 
  148 |     // Verificar itens na composição
  149 |     const itens = page.locator('table tbody tr');
  150 |     expect(await itens.count()).toBeGreaterThan(0);
  151 |   });
  152 | });
  153 | 
  154 | test.describe('SDD-015 — Bug conhecido: botão Novo Edital', () => {
  155 |   test('botão "Novo Edital" aponta para rota inexistente (BUG-001)', async ({ page }) => {
  156 |     await page.goto('/login');
  157 |     await page.getByLabel(/e-?mail/i).fill(EMAIL);
  158 |     await page.getByLabel(/senha/i, { exact: false }).fill(PASSWORD);
  159 |     await page.getByRole('button', { name: /entrar|acessar|login/i }).click();
  160 |     await page.waitForURL(/dashboard/, { timeout: 20000 });
  161 | 
  162 |     await page.goto('/editais');
  163 |     await page.getByRole('link', { name: 'Novo Edital' }).click();
  164 |     // BUG-001: /editais/novo não existe → cai no catch-all → volta ao dashboard
  165 |     // Comportamento ATUAL (bug): usuário perde a navegação
  166 |     await page.waitForLoadState('networkidle').catch(() => {});
  167 |     await page.screenshot({ path: '../../output/e2e/sdd015/bug-001-novo-edital.png', fullPage: true });
  168 |   });
  169 | });
  170 | 
  171 | 
```