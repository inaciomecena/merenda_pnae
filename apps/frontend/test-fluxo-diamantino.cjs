
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'http://localhost:5175';
const OUT = path.resolve(__dirname, '../../output/e2e/sdd015');
const PDF = path.resolve(__dirname, '../../docs/dre-diamantino-editais/EDITAL - CHAMADA PÚBLICA 003 2026 - DIAMANTINO.docx.pdf');
const results = [];
function registrar(tela, status, detalhe) {
  results.push({ tela, status, detalhe });
  console.log((status === 'OK' ? 'PASS' : 'FAIL') + ' | ' + tela + (detalhe ? ' | ' + detalhe : ''));
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  const consoleErrors = [];
  page.on('pageerror', e => consoleErrors.push(e.message));

  // Login
  await page.goto(BASE + '/login', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2500);
  await page.locator('input').first().fill('admin@seaf.gov.br');
  await page.locator('input[type=password]').fill('Admin@123');
  await page.getByRole('button', { name: /entrar/i }).click();
  await page.waitForURL(/dashboard/, { timeout: 25000 });
  registrar('Login', 'OK', page.url());

  // ===== FLUXO 1: IMPORTAÇÃO DE EDITAL PDF =====
  await page.goto(BASE + '/importacoes/importar', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(OUT, 'fluxo-01-tela-importar.png'), fullPage: true });
  registrar('Tela Importar Edital', 'OK', 'aberta');

  await page.setInputFiles('input[type=file]', PDF);
  registrar('Upload PDF', 'OK', path.basename(PDF));
  await page.getByRole('button', { name: /enviar e processar/i }).click();

  // Aguardar processamento (pode demorar)
  const navegou = await page.waitForURL(/importacoes\/[a-f0-9-]+/, { timeout: 150000 }).then(() => true).catch(() => false);
  await page.waitForTimeout(2500);
  await page.screenshot({ path: path.join(OUT, 'fluxo-02-pos-processamento.png'), fullPage: true });
  if (!navegou) {
    registrar('Processamento PDF', 'FAIL', 'timeout ou erro: ' + page.url());
    fs.writeFileSync(path.join(OUT, 'resultado-fluxo.json'), JSON.stringify({ results, consoleErrors }, null, 2));
    await browser.close();
    process.exit(1);
  }
  const urlImportacao = page.url();
  const importacaoId = urlImportacao.match(/importacoes\/([a-f0-9-]+)/)?.[1];
  registrar('Processamento PDF', 'OK', 'importacaoId=' + importacaoId);

  // Detalhes da importação
  await page.screenshot({ path: path.join(OUT, 'fluxo-03-detalhes-importacao.png'), fullPage: true });

  // Conferência de itens
  await page.goto(BASE + '/importacoes/' + importacaoId + '/conferencia', { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(3000);
  await page.screenshot({ path: path.join(OUT, 'fluxo-04-conferencia.png'), fullPage: true });
  const linhas = await page.locator('table tbody tr').count();
  registrar('Conferência de itens', linhas > 0 ? 'OK' : 'FAIL', linhas + ' itens na tabela');

  // Validar/confirmar itens: procurar botão de confirmar importação
  const btnConfirmar = page.getByRole('button', { name: /confirmar importa/i });
  const temBtn = await btnConfirmar.count();
  if (temBtn > 0) {
    // Rodar até o fundo para o botão ficar visível
    await btnConfirmar.first().scrollIntoViewIfNeeded().catch(() => {});
    await page.screenshot({ path: path.join(OUT, 'fluxo-05-antes-confirmar.png'), fullPage: true });
    registrar('Botão Confirmar Importação', 'OK', 'visível');
  } else {
    registrar('Botão Confirmar Importação', 'WARN', 'não encontrado nesta tela');
  }

  // ===== FLUXO 2: EDITAIS - ABRIR COMPOSIÇÃO E VALIDAR ITENS =====
  await page.goto(BASE + '/editais', { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(OUT, 'fluxo-06-lista-editais.png'), fullPage: true });
  const linhasEditais = await page.locator('table tbody tr').count();
  registrar('Lista de editais', linhasEditais > 0 ? 'OK' : 'FAIL', linhasEditais + ' editais');

  // Abrir o primeiro edital (composição)
  const primeiroLink = page.locator('table tbody tr').first().locator('a').first();
  await primeiroLink.click();
  await page.waitForURL(/editais\/[a-f0-9-]/, { timeout: 20000 }).catch(() => {});
  await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(2500);
  await page.screenshot({ path: path.join(OUT, 'fluxo-07-composicao-edital.png'), fullPage: true });
  const itensComposicao = await page.locator('table tbody tr').count();
  registrar('Composição do edital', itensComposicao > 0 ? 'OK' : 'FAIL', itensComposicao + ' itens');

  await browser.close();
  fs.writeFileSync(path.join(OUT, 'resultado-fluxo.json'), JSON.stringify({ results, consoleErrors }, null, 2));
  const ok = results.filter(r => r.status === 'OK').length;
  const fail = results.filter(r => r.status === 'FAIL').length;
  console.log('RESUMO FLUXO: ' + ok + ' OK, ' + fail + ' FAIL de ' + results.length);
  if (consoleErrors.length) console.log('PAGE ERRORS:', consoleErrors.slice(0, 5).join(' | '));
})().catch(e => { console.error('FATAL:', e.message); process.exit(1); });

