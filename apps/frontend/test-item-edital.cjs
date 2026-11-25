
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

  // Abrir composição do edital de teste
  await p.goto('http://localhost:5175/editais/5ee027e0-8c71-4421-8862-dbc2ac79ea29', { waitUntil: 'domcontentloaded' });
  await p.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  await p.waitForTimeout(2500);
  await p.screenshot({ path: OUT + '/fluxo-item-01-composicao.png', fullPage: true });
  reg('Composição do edital de teste', 'OK', 'aberta');

  // Procurar formulário/botão de adicionar item (Produto/Especificação/Quantidade estão nos labels)
  const btnAdd = p.getByRole('button', { name: /adicionar item|adicionar/i }).first();
  const temBtn = await btnAdd.count();
  if (temBtn) {
    await btnAdd.scrollIntoViewIfNeeded().catch(() => {});
    await btnAdd.click();
    await p.waitForTimeout(2000);
    await p.screenshot({ path: OUT + '/fluxo-item-02-form-item.png', fullPage: true });
    reg('Formulário de item', 'OK', 'aberto');

    // Preencher item: produto, quantidade e unidade
    const preencher = async (labelRegex, valor) => {
      const campo = p.locator('.MuiFormControl-root').filter({ has: p.locator('label', { hasText: labelRegex }) }).last();
      if (await campo.count()) {
        const input = campo.locator('input').first();
        await input.fill(valor);
        return true;
      }
      return false;
    };
    let n = 0;
    if (await preencher(/produto/i, 'Banana prata')) n++;
    if (await preencher(/quantidade/i, '120')) n++;
    if (await preencher(/especifica/i, 'Banana prata de primeira categoria, fresca')) n++;
    reg('Preenchimento do item', n >= 2 ? 'OK' : 'WARN', n + ' campos');

    // Confirmar item
    const btnConfirmar = p.getByRole('button', { name: /salvar item|confirmar|adicionar/i }).last();
    if (await btnConfirmar.count()) {
      await btnConfirmar.click();
      await p.waitForTimeout(4000);
      await p.screenshot({ path: OUT + '/fluxo-item-03-item-salvo.png', fullPage: true });
    }
  } else {
    reg('Formulário de item', 'FAIL', 'botão adicionar não encontrado');
  }

  // Verificar se o item apareceu na tabela da composição
  const linhas = await p.locator('table tbody tr').count();
  reg('Item na composição', linhas > 0 ? 'OK' : 'WARN', linhas + ' linhas na tabela');
  await p.screenshot({ path: OUT + '/fluxo-item-04-final.png', fullPage: true });

  await b.close();
})().catch(e => { console.error('FATAL:', e.message); process.exit(1); });

