# SDD-018 — Validação de Importação com Editais Reais (DRE Diamantino)

**Data:** 2026-11-25
**Escopo:** Validar leitura de itens dos editais reais baixados do site, corrigir o parser e validar o fluxo de importação por API e por tela.

## 1. Material de Teste

Pasta `docs/dre-diamantino-editais/` — 16 PDFs de chamadas públicas 2026 (Alto Paraguai, Diamantino, Arenápolis, Nortelândia, Nova Marilândia, Santo Afonso, Nobres, Rosário Oeste, São José do Rio Claro, Nova Maringá, Nova Mutum, Santa Rita do Trivelato).

## 2. Bugs Encontrados no Parser (corrigidos)

1. **Números de item quebrados pelo PDF** — o PDF exporta "10." como "1" + "0. PRODUTO" ou "1 0. PRODUTO". O parser antigo criava itens falsos com número 0/1/11/12 e produtos trocados. Correção: junção de números quebrados (entre linhas e inline) validada pela sequência esperada.
2. **Tabela cortada no início** — `extractItemsSection` parava no primeiro item, extraindo só 4 itens por edital. Correção: coleta até o fim da tabela com filtro de linhas de cabeçalho repetidas.
3. **Cláusulas lidas como itens** — depois do último item, numeradas "2. Da metodologia...", viravam itens falsos. Correção: fim de tabela detectado quando a numeração regride.
4. **Resumo fragmentado** — unidade/quantidade/preço/total vinham espalhados em várias linhas. Correção: novo `extractSummary` que junta "Quilograma" + "1188 R$ 10,50 R$" + "12.470,04".

## 3. Resultado da Validação (parser direto, 16 PDFs)

- 16/16 PDFs processados com sucesso
- Sequência de numeração correta em todos
- Diamantino 003/2026: 53 itens (42 completos, 11 pendentes de conferência), unidades KG/L/MACO
- Outros editais: 46-53 itens, 32-42 completos (pendências concentradas em itens com resumo fragmentado — triagem manual necessária)

## 4. Validação por Tela (Playwright, fluxo real de usuário)

- Importação do edital 003/2026 Diamantino via `Importar Edital`: processou em ~400ms
- Conferência: 53 itens exibidos, 11 pendentes, 42 badges OK, botão Confirmar visível
- Lista de editais: edital 003/2026 Diamantino presente
- Resultado: 7/7 PASS

## 5. Validação por API

- Upload + processamento (Nova Mutum 013/2026): 52 itens, município e número corretos
- Confirmação da importação Diamantino: status CONFIRMADO

## 6. Regressão

- Backend: 51 suítes, 508/508 testes passando
- Frontend: typecheck limpo

## 7. Artefatos

- Script de validação: `apps/backend/scripts/testes/qualidade-parser-diamantino.ts`
- Teste de tela: `apps/frontend/test-fluxo-sdd018.cjs`
- Evidências: `output/e2e/sdd018/`

## 8. Observações

- Os 11 itens pendentes do Diamantino têm quantidade/unidade ausentes no PDF de origem (linhas fragmentadas de resumo) — exigem triagem manual na tela de conferência, comportamento esperado do fluxo.
- Backend precisa ser recompilado (`npm run build`) após mudanças em `src` para refletir no servidor local (`node dist/main`).

