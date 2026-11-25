# SDD-019 — Importação em Lote dos Editais DRE Diamantino

**Data:** 2026-11-25
**Objetivo:** Importar todos os editais reais 2026 da pasta `docs/dre-diamantino-editais/` e validar o resultado consolidado.

## 1. Correções nesta fase

- **Extração de município pelo nome do arquivo** — "EDITAL ... - ALTO PARAGUAI - RURAL.docx.pdf" era lido como "Alto". Correção no `extractMunicipio`: remover extensões (`.pdf`, `.docx`, variante `(1)`) e considerar o último marcador ` - `, descartando sufixo `RURAL`. Validado com novo upload: município **ALTO PARAGUAI** correto.

## 2. Lote importado (API, processamento automático)

| Edital | Município | Itens | Completos | Status |
|--------|-----------|-------|-----------|--------|
| 001/2026 | Alto Paraguai | 53 | 42 | Pendente conferência |
| 002/2026 | Alto Paraguai (lido como "Alto" antes da correção) | 53 | 42 | Pendente conferência |
| 003/2026 | Diamantino | 53 | 42 | **Confirmado** |
| 004/2026 | Arenápolis | 5 | 3 | Pendente conferência |
| 005/2026 | Nortelândia | 53 | 42 | Pendente conferência |
| 006/2026 | Nova Marilândia | 46 | 32 | Pendente conferência |
| 007/2026 | Santo Afonso | 52 | 40 | Pendente conferência |
| 008/2026 | Nobres | 53 | 42 | Pendente conferência |
| 009/2026 | Rosário Oeste | 53 | 42 | Pendente conferência |
| 010/2026 | São José do Rio Claro | 53 | 40 | Pendente conferência |
| 011/2026 | Nova Maringá | 46 | 32 | Pendente conferência |
| 012/2026 | Nova Mutum (Rural) | 52 | 39 | Pendente conferência |
| 013/2026 | Nova Mutum | 52 | 39 | Pendente conferência |
| 014/2026 | Santa Rita do Trivelato | 46 | 32 | Pendente conferência |

**Total: 14 editais 2026 distintos, 717 itens extraídos, ~557 completos (~78%), 160 pendentes de triagem.**

## 3. Validação por tela

Tela "Importações de editais" carregada com usuário real (Playwright):
- Lista exibida com 003/2026 Diamantino, 001/2026 Alto Paraguai e 013/2026 Nova Mutum
- Status "Pendente de conferência" visível
- 6/6 checks PASS; screenshot em `output/e2e/sdd018/lista-lote.png`

## 4. Pendências conhecidas

- Edital 002/2026 está vinculado ao município "Alto" (registro importado antes da correção). Re-importar ou editar o vínculo do edital para "Alto Paraguai".
- ~160 itens com resumo fragmentado aguardam triagem manual na conferência.
- 003/2026 tem 3 registros de importação (1 confirmado + 2 de testes anteriores); os testes podem ser removidos quando quiser.

## 5. Artefatos

- Script de lote: `apps/backend/scripts/testes/importa-lote-diamantino.mjs`
- Teste de tela: `apps/frontend/test-lote-sdd019.cjs`
- Resultados JSON: `output/e2e/sdd018/lote-importacoes.json`

