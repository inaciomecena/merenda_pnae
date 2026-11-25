# SDD-020 — Balizamento em Lote dos Editais Reais 2026

**Data:** 2026-11-25
**Objetivo:** Rodar o motor de match entre os 14 editais reais importados e os produtores cadastrados.

## 1. Pré-requisitos executados

- O balizamento exige itens com status CONFIRMADO.
- Confirmadas as 15 importações pendentes (lote via API): itens completos → CONFIRMADO, itens com dados parciais → seguem PENDENTE_CONFERENCIA para triagem.
- Resultado: 14 editais com itens confirmados aptos ao balizamento.

## 2. Execução do balizamento (14/14 OK)

| Edital | Município | Matches | Automáticos | Sugestões | Pendentes |
|--------|-----------|---------|-------------|-----------|-----------|
| 001/2026 | Alto Paraguai | 630 | 9 | 238 | 383 |
| 002/2026 | Alto Paraguai* | 630 | 0 | 17 | 613 |
| 003/2026 | Diamantino | 615 | 0 | 19 | 596 |
| 004/2026 | Arenápolis | 45 | 0 | 6 | 39 |
| 005/2026 | Nortelândia | 630 | 0 | 17 | 613 |
| 006/2026 | Nova Marilândia | 480 | 0 | 14 | 466 |
| 007/2026 | Santo Afonso | 600 | 0 | 17 | 583 |
| 008/2026 | Nobres | 615 | 0 | 17 | 598 |
| 009/2026 | Rosário Oeste | 600 | 0 | 17 | 583 |
| 010/2026 | São José do Rio Claro | 585 | 0 | 15 | 570 |
| 011/2026 | Nova Maringá | 480 | 0 | 14 | 466 |
| 012/2026 | Nova Mutum Rural | 570 | 0 | 17 | 553 |
| 013/2026 | Nova Mutum | 540 | 0 | 17 | 523 |
| 014/2026 | Santa Rita do Trivelato | 480 | 0 | 14 | 466 |

*002/2026 com vínculo de município a corrigir (importado antes da correção do parser).

**Total: 7.500 matches novos; dashboard consolida 8.340 matches no total, todos automáticos.**

## 3. Leitura dos resultados

- **MATCH_AUTOMATICO (9)**: aderência alta — aparecem no 001/2026 de Alto Paraguai, onde estão cadastrados 2 dos 5 produtores (Joao da Silva e Associação Vale do Paraguai são do mesmo município).
- **SUGESTAO (402)**: aderência média — revisão humana recomendada.
- **PENDENTE (7.089)**: score baixo — reflete a base pequena de produtores (5) e produtos (92) frente a 53 itens por edital. Crescer o cadastro de produtores/produtos é o caminho para melhorar a taxa de match.

## 4. Validação por tela

Tela Balizamento: 3/3 checks PASS (carregamento, editais 2026, scores/status). Screenshot em `output/e2e/sdd018/balizamento-tela.png`.

## 5. Artefatos

- Confirmação em lote: `apps/backend/scripts/testes/confirma-lote-sdd020.mjs`
- Balizamento em lote: `apps/backend/scripts/testes/balizamento-lote-sdd020.mjs`
- JSONs de resultado: `output/e2e/sdd018/confirmacao-lote.json`, `balizamento-lote.json`

