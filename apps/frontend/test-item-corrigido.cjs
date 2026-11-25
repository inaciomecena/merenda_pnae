
const { chromium } = require('playwright');
(async () => {
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1366,height:768}});
 await p.goto('http://localhost:5175/login'); await p.waitForTimeout(2000);
 await p.locator('input').first().fill('admin@seaf.gov.br'); await p.locator('input[type=password]').fill('Admin@123');
 await p.getByRole('button',{name:/entrar/i}).click(); await p.waitForURL(/dashboard/,{timeout:25000});
 await p.goto('http://localhost:5175/editais/5ee027e0-8c71-4421-8862-dbc2ac79ea29'); await p.waitForLoadState('networkidle',{timeout:15000}).catch(()=>{}); await p.waitForTimeout(1500);
 await p.getByRole('button',{name:/adicionar item/i}).click(); await p.waitForTimeout(500);
 const produtos=p.getByLabel('Produto'); const qtd=p.getByLabel('Quantidade'); const esp=p.getByLabel('Especificação');
 console.log('campos', await produtos.count(), await qtd.count(), await esp.count());
 await produtos.last().fill('Banana prata'); await esp.last().fill('Banana prata fresca'); await qtd.last().fill('120');
 const salvar=p.getByRole('button',{name:/salvar alterações|salvar/i}).first(); console.log('salvar',await salvar.count()); await salvar.click(); await p.waitForTimeout(4000);
 console.log('url',p.url(),'itens',await p.getByLabel('Produto').count()); await p.screenshot({path:'../../output/e2e/sdd015/fluxo-item-03-item-salvo.png',fullPage:true}); await b.close();
})().catch(e=>{console.error('ERRO',e.message);process.exit(1)});

