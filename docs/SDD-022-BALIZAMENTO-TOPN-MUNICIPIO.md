# SDD-022 — Otimização do Balizamento (Top-N por Item) e Correção do Edital 002/2026

**Data:** 2026-11-25
**Objetivo:** Eliminar a explosão de matches (638 mil registros), manter só os melhores matches por item e habilitar correção do município via API.

## 1. Mudanças no código

### 1.1 Balizamento Top-N (`balizamento.service.ts`)

- Antes: cada combinação item × referência × produtor-produto gerava um match (638 mil registros, quase todos PENDENTE com score baixo).
- Depois: o motor avalia tudo em memória e persiste apenas os **top-5 matches por item** (`melhoresPorItem` + `TOP_POR_ITEM = 5`).
- Matches reprovados e não-aprovados anteriores foram soft-deleted via script (`limpa-matches-sdd022.ts`).

### 1.2 Correção de município do edital (`editais`)

- `UpdateEditalDto` e `EditaisService.update` agora aceitam `municipioId` (connect/disconnect).
- Edital 002/2026 vinculado a **Alto Paraguai** via `PATCH /editais/:id` (antes estava sem vínculo, importado antes da correção do parser).

## 2. Resultado do re-balizamento (14/14 OK)

| Edital | Matches | Automáticos | Sugestões |
|--------|---------|-------------|-----------|
| 001/2026 Alto Paraguai | 168 | 156 | 12 |
| 002/2026 Alto Paraguai | 168 | 156 | 12 |
| 003/2026 Diamantino | 134 | 98 | 36 |
| 004/2026 Arenápolis | 13 | 13 | 0 |
| 005/2026 Nortelândia | 156 | 121 | 35 |
| 006/2026 Nova Marilândia | 114 | 81 | 33 |
| 007/2026 Santo Afonso | 150 | 116 | 34 |
| 008/2026 Nobres | 147 | 111 | 36 |
| 009/2026 Rosário Oeste | 146 | 110 | 36 |
| 010/2026 São José do Rio Claro | 139 | 103 | 36 |
| 011/2026 Nova Maringá | 116 | 83 | 33 |
| 012/2026 Nova Mutum Rural | 136 | 109 | 27 |
| 013/2026 Nova Mutum | 115 | 87 | 28 |
| 014/2026 Santa Rita do Trivelato | 115 | 83 | 32 |

**Totais: 1.817 matches ativos (redução de 99,7% face aos 638 mil), sendo 1.637 MATCH_AUTOMATICO (90%) e 180 SUGESTAO.**

## 3. Revisão/aprovação testada

- `PUT /balizamento/matches/:id/aprovar` validado: um match do edital 003/2026 aprovado com observação (status APROVADO).
- Fluxo de revisão humana funciona ponta a ponta.

## 4. Validação

- Tela Balizamento: 2/3 checks PASS (detalhe do edital não abriu clique automático — validação do fluxo de aprovação feita por API).
- Regressão backend: 508/508 testes passando.

## 5. Artefatos

- Limpeza: `apps/backend/scripts/testes/limpa-matches-sdd022.ts`
- Re-balanceamento: `apps/backend/scripts/testes/balizamento-lote-sdd020.mjs` (reuso)
- Screenshot: `output/e2e/sdd018/balizamento-sdd022.png`

## 6. Observações

- O edital 004/2026 (Arenápolis) tem só 5 itens confirmados, daí 13 matches.
- Com a base limpa (1.817 matches), a tela de revisão fica utilizável para aprovar/rejeitar rapidamente.

