import { readFileSync, writeFileSync } from 'fs';
const API = 'http://localhost:3000/api/v1';
const login = await fetch(API + '/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'admin@seaf.gov.br', password: 'Admin@123' }) }).then(r => r.json());
const token = login.data.accessToken;
const H = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };

const produtores = JSON.parse(readFileSync('output/e2e/sdd018/produtores-sdd021.json', 'utf8'));
// Catálogo baseado nos itens reais dos editais 2026
const CATALOGO = [
  { produto: 'ABACAXI PÉROLA', unidade: 'KG', capacidade: '500', periodoProducao: 'Fevereiro a Dezembro' },
  { produto: 'ABÓBORA CABOTIÃ', unidade: 'KG', capacidade: '400', periodoProducao: 'Fevereiro a Dezembro' },
  { produto: 'ABÓBORA PAULISTA', unidade: 'KG', capacidade: '400', periodoProducao: 'Fevereiro a Dezembro' },
  { produto: 'AÇAFRÃO', unidade: 'KG', capacidade: '50', periodoProducao: 'Março a Novembro' },
  { produto: 'AGRIÃO', unidade: 'MACO', capacidade: '200', periodoProducao: 'Março a Outubro' },
  { produto: 'ALFACE CRESPA', unidade: 'KG', capacidade: '300', periodoProducao: 'Março a Novembro' },
  { produto: 'ALMEIRÃO', unidade: 'KG', capacidade: '200', periodoProducao: 'Março a Novembro' },
  { produto: 'BANANA DA TERRA', unidade: 'KG', capacidade: '600', periodoProducao: 'Ano todo' },
  { produto: 'BANANA NANICA', unidade: 'KG', capacidade: '600', periodoProducao: 'Ano todo' },
  { produto: 'BATATA DOCE', unidade: 'KG', capacidade: '800', periodoProducao: 'Março a Junho' },
  { produto: 'BEBIDA LÁCTEA FERMENTADA COM PREPARADO DE COCO', unidade: 'L', capacidade: '100', periodoProducao: 'Ano todo' },
  { produto: 'BEBIDA LÁCTEA FERMENTADA COM PREPARADO DE MORANGO', unidade: 'L', capacidade: '100', periodoProducao: 'Ano todo' },
  { produto: 'BETERRABA', unidade: 'KG', capacidade: '500', periodoProducao: 'Março a Junho' },
  { produto: 'BOLO DE CENOURA', unidade: 'KG', capacidade: '150', periodoProducao: 'Ano todo' },
  { produto: 'BOLO DE CHOCOLATE', unidade: 'KG', capacidade: '150', periodoProducao: 'Ano todo' },
  { produto: 'BOLO DE COCO', unidade: 'KG', capacidade: '150', periodoProducao: 'Ano todo' },
  { produto: 'BOLO DE FUBÁ', unidade: 'KG', capacidade: '150', periodoProducao: 'Ano todo' },
  { produto: 'BOLO DE LARANJA', unidade: 'KG', capacidade: '150', periodoProducao: 'Ano todo' },
  { produto: 'BOLO SIMPLES', unidade: 'KG', capacidade: '200', periodoProducao: 'Ano todo' },
  { produto: 'CAFÉ TORRADO E MOÍDO', unidade: 'KG', capacidade: '80', periodoProducao: 'Ano todo' },
  { produto: 'CEBOLINHA', unidade: 'KG', capacidade: '150', periodoProducao: 'Ano todo' },
  { produto: 'CENOURA', unidade: 'KG', capacidade: '500', periodoProducao: 'Março a Junho' },
  { produto: 'COENTRO', unidade: 'KG', capacidade: '100', periodoProducao: 'Ano todo' },
  { produto: 'COLORAU (COLORÍFICO)', unidade: 'KG', capacidade: '60', periodoProducao: 'Ano todo' },
  { produto: 'COUVE', unidade: 'KG', capacidade: '200', periodoProducao: 'Março a Outubro' },
  { produto: 'FARINHA DE MANDIOCA', unidade: 'KG', capacidade: '400', periodoProducao: 'Ano todo' },
  { produto: 'LARANJA PÊRA', unidade: 'KG', capacidade: '700', periodoProducao: 'Maio a Outubro' },
  { produto: 'LEITE PASTEURIZADO INTEGRAL', unidade: 'L', capacidade: '1000', periodoProducao: 'Ano todo' },
  { produto: 'LIMÃO TAHITI', unidade: 'KG', capacidade: '300', periodoProducao: 'Ano todo' },
  { produto: 'MAMÃO FORMOSA', unidade: 'KG', capacidade: '400', periodoProducao: 'Ano todo' },
  { produto: 'MANDIOCA DESCASCADA CONGELADA', unidade: 'KG', capacidade: '350', periodoProducao: 'Ano todo' },
  { produto: 'MANTEIGA COM SAL', unidade: 'KG', capacidade: '80', periodoProducao: 'Ano todo' },
  { produto: 'MELANCIA', unidade: 'KG', capacidade: '600', periodoProducao: 'Setembro a Janeiro' },
  { produto: 'MELÃO', unidade: 'KG', capacidade: '400', periodoProducao: 'Setembro a Janeiro' },
  { produto: 'OVO DE GALINHA TIPO A', unidade: 'DUZIA', capacidade: '200', periodoProducao: 'Ano todo' },
  { produto: 'PÃO CASEIRO', unidade: 'KG', capacidade: '250', periodoProducao: 'Ano todo' },
  { produto: 'PEIXE CONGELADO FILÉ PINTADO', unidade: 'KG', capacidade: '120', periodoProducao: 'Ano todo' },
  { produto: 'PEIXE CONGELADO FILÉ EM PEDAÇOS DE PINTADO', unidade: 'KG', capacidade: '100', periodoProducao: 'Ano todo' },
  { produto: 'PEIXE CONGELADO FILÉ TILÁPIA', unidade: 'KG', capacidade: '150', periodoProducao: 'Ano todo' },
  { produto: 'PEPINO', unidade: 'KG', capacidade: '250', periodoProducao: 'Março a Junho' },
  { produto: 'PIMENTA DE CHEIRO', unidade: 'KG', capacidade: '60', periodoProducao: 'Ano todo' },
  { produto: 'PIMENTÃO VERDE', unidade: 'KG', capacidade: '200', periodoProducao: 'Março a Junho' },
  { produto: 'POLPA DE ABACAXI', unidade: 'KG', capacidade: '150', periodoProducao: 'Ano todo' },
  { produto: 'POLPA DE ACEROLA', unidade: 'KG', capacidade: '150', periodoProducao: 'Ano todo' },
  { produto: 'POLPA DE CAJU', unidade: 'KG', capacidade: '150', periodoProducao: 'Ano todo' },
  { produto: 'POLPA DE MARACUJÁ', unidade: 'KG', capacidade: '150', periodoProducao: 'Ano todo' },
  { produto: 'PONCÃ', unidade: 'KG', capacidade: '300', periodoProducao: 'Abril a Julho' },
  { produto: 'QUEIJO MUSSARELA', unidade: 'KG', capacidade: '90', periodoProducao: 'Ano todo' },
  { produto: 'REPOLHO BRANCO/VERDE', unidade: 'KG', capacidade: '250', periodoProducao: 'Março a Outubro' },
  { produto: 'REQUEIJÃO CREMOSO', unidade: 'KG', capacidade: '80', periodoProducao: 'Ano todo' },
  { produto: 'RÚCULA', unidade: 'KG', capacidade: '150', periodoProducao: 'Março a Outubro' },
  { produto: 'SALSA', unidade: 'KG', capacidade: '100', periodoProducao: 'Ano todo' },
  { produto: 'TOMATE SALADA', unidade: 'KG', capacidade: '400', periodoProducao: 'Março a Junho' },
];

let totalCriados = 0, totalFalhas = 0;
// PF: produtos hortifrúti (primeiros 30); cooperativa: processados + lácteos (restantes)
for (const prod of produtores) {
  const lista = prod.nome.startsWith('Cooperativa') ? CATALOGO.slice(30) : CATALOGO.slice(0, 30);
  for (const item of lista) {
    const resp = await fetch(API + '/produtores/' + prod.id + '/produtos', { method: 'POST', headers: H, body: JSON.stringify(item) }).then(r => r.json());
    if (resp.success) totalCriados++;
    else totalFalhas++;
  }
}
console.log('produtos criados:', totalCriados, '| falhas:', totalFalhas);
writeFileSync('output/e2e/sdd018/produtos-sdd021.json', JSON.stringify({ totalCriados, totalFalhas }, null, 2));
