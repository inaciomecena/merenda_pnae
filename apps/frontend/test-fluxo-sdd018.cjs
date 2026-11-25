const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'http://localhost:5175';
const OUT = path.resolve(__dirname, '../../output/e2e/sdd018');
const PDF = path.resolve(__dirname, '../../docs/dre-diamantino-editais/EDITAL - CHAMADA PÚBLICA 003 2026 - DIAMANTINO.docx.pdf');
fs.mkdirSync(OUT, { recursive: true });
const results = [];
function registrar(tela, status, detalhe) {
  results.push({ tela, status, detalhe });
  console.log((status === 'OK' ? 'PASS' : 'FAIL') + ' | ' + tela + (detalhe ? ' | ' + detalhe : ''));
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });

  await page.goto(BASE + '/login', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.locator('input').first().fill('admin@seaf.gov.br');
  await page.locator('input[type=password]').fill('Admin@123');
  await page.getByRole('button', { name: /entrar/i }).click();
  await page.waitForURL(/dashboard/, { timeout: 25000 });
  registrar('Login', 'OK', page.url());

  await page.goto(BASE + '/importacoes/importar', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1500);
  await page.setInputFiles('input[type=file]', PDF);
  await page.getByRole('button', { name: /enviar e processar/i }).click();
  const navegou = await page.waitForURL(/importacoes\/[a-f0-9-]+/, { timeout: 120000 }).then(() => true).catch(() => false);
  if (!navegou) throw new Error('Importação não concluiu: ' + page.url());
  const importacaoId = page.url().match(/importacoes\/([a-f0-9-]+)/)[1];
  registrar('Importação PDF Diamantino', 'OK', 'importacaoId=' + importacaoId);
  await page.waitForTimeout(2500);
  await page.screenshot({ path: path.join(OUT, '01-detalhe-importacao.png'), fullPage: true });

  await page.goto(BASE + '/importacoes/' + importacaoId + '/conferencia', { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('networkidle', { timeout: 25000 }).catch(() => {});
  await page.waitForTimeout(3000);
  const texto = await page.locator('body').innerText();
  const mItens = texto.match(/ITENS\s*\n\s*(\d+)/i);
  const mPend = texto.match(/PENDENTES\s*\n\s*(\d+)/i);
  const qtdItens = mItens ? Number(mItens[1]) : 0;
  const qtdPend = mPend ? Number(mPend[1]) : 0;
  await page.screenshot({ path: path.join(OUT, '02-conferencia.png'), fullPage: true });
  registrar('Conferência: total de itens', qtdItens === 53 ? 'OK' : 'FAIL', 'itens=' + qtdItens + ' (esperado 53)');
  registrar('Conferência: pendentes', qtdPend === 11 ? 'OK' : 'WARN', 'pendentes=' + qtdPend + ' (esperado 11)');
  const okBadges = await page.getByText('OK', { exact: true }).count();
  registrar('Conferência: badges OK', okBadges >= 40 ? 'OK' : 'FAIL', 'badges=' + okBadges);

  const btnConfirmar = page.getByRole('button', { name: /confirmar importa/i });
  registrar('Botão confirmar importação', (await btnConfirmar.count()) > 0 ? 'OK' : 'FAIL', '');
  await page.screenshot({ path: path.join(OUT, '03-antes-confirmar.png'), fullPage: false });

  await page.goto(BASE + '/editais', { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('networkidle', { timeout: 25000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const textoEditais = await page.locator('body').innerText();
  const achouDiamantino = /003\/2026/.test(textoEditais) && /Diamantino/i.test(textoEditais);
  await page.screenshot({ path: path.join(OUT, '04-lista-editais.png'), fullPage: true });
  registrar('Lista de editais: edital 003/2026 Diamantino', achouDiamantino ? 'OK' : 'FAIL', '');

  fs.writeFileSync(path.join(OUT, 'resultado.json'), JSON.stringify({ importacaoId, results }, null, 2));
  const pass = results.filter(r => r.status === 'OK').length;
  console.log('RESUMO: ' + pass + ' OK, ' + (results.length - pass) + ' FAIL de ' + results.length);
  await browser.close();
  if (pass < results.length) process.exit(2);
})().catch(e => { console.error('FATAL:', e.message); process.exit(1); });
