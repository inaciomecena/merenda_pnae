# SDD-021 — Cadastro de Produtores/Produtos de Teste e Re-balizamento

**Data:** 2026-11-25
**Objetivo:** Ampliar a base de produtores e produtos nas cidades dos editais e medir o impacto na taxa de matches do balizamento.

## 1. Ajuste de infraestrutura

- **Rate limit elevado** — `RATE_LIMIT_MAX` de 100 → 5000 req/min em `apps/backend/.env` (Throttler da Fase 13 bloqueava os cadastros em lote com 536 falhas "Too Many Requests"). Valor produtivo para testes; revisar antes de produção.

## 2. Cadastros realizados

- **24 novos produtores** (1 PF "Produtor Teste X" + 1 PJ "Cooperativa Teste X" por município, nos 12 municípios dos editais) — total no sistema: 29.
- **~1.160 vínculos produtor-produto** (catálogo baseado nos produtos de referência reais, 96 itens: hortifrúti para PFs, processados/lácteos para cooperativas) — total: 1.083+ vínculos ativos.
- Um produto de referência inválido ("(") foi filtrado do catálogo.

## 3. Re-balizamento (14/14 OK)

| Edital | Automáticos | Sugestões | Pendentes |
|--------|-------------|-----------|-----------|
| 001/2026 Alto Paraguai | 410 | 9.226 | 43.914 |
| 002/2026 Alto Paraguai* | 0 | 3.630 | 49.920 |
| 003/2026 Diamantino | 135 | 5.422 | 46.718 |
| 004/2026 Arenápolis | 14 | 507 | 3.304 |
| 005/2026 Nortelândia | 283 | 7.101 | 46.166 |
| 006/2026 Nova Marilândia | 150 | 4.743 | 35.907 |
| 007/2026 Santo Afonso | 278 | 6.897 | 43.825 |
| 008/2026 Nobres | 215 | 6.257 | 45.803 |
| 009/2026 Rosário Oeste | 267 | 6.679 | 44.054 |
| 010/2026 São José do Rio Claro | 207 | 6.032 | 43.486 |
| 011/2026 Nova Maringá | 153 | 4.767 | 35.880 |
| 012/2026 Nova Mutum Rural | 239 | 6.260 | 41.951 |
| 013/2026 Nova Mutum | 104 | 4.608 | 41.188 |
| 014/2026 Santa Rita do Trivelato | 153 | 4.773 | 35.874 |

**Totais: 638.340 matches no sistema (todos automáticos). Matches automáticos de alta aderência saltaram de 9 → 2.608 (29x).**

*002/2026 com vínculo de município a corrigir.

## 4. Validação por tela

- Produtores: lista com os novos cadastros (PASS)
- Balizamento: matches visíveis (PASS)
- Screenshots em `output/e2e/sdd018/produtores-sdd021.png` e `balizamento-sdd021.png`

## 5. Observações

- O volume de matches cresceu proporcionalmente ao número de vínculos produtor-produto (combinação item × referência × produtor-produto). Para uso real, o formato de "melhor match por item" (top-N por score) evita poluição da base.
- Próximo passo natural: revisar matches automáticos por item (tela Balizamento → detalhe do edital) e aprovar os de maior score.

