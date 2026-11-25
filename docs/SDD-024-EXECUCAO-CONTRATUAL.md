# SDD-024 — Execução Contratual: Vigência → Entrega → Fiscal → Pagamento

**Data:** 2026-11-25
**Objetivo:** Levar os 18 contratos do sistema por todo o ciclo de execução: formalização (RASCUNHO → VIGENTE), programação de entrega, entrega e recebimento, ciclo fiscal (nota fiscal → conciliação → conferência → atesto → liquidação → pagamento).

## 1. Formalização dos contratos (18/18 VIGENTES)

O endpoint `POST /contratos/:id/validar` revelou as pendências que travavam a execução: escola/DRE/município não vinculados, documento assinado ausente, signatários ausentes e data de formalização faltante.

Fluxo executado por contrato:
1. `PATCH /contratos/:id` com `escolaId`, `dreId`, `municipioId`, vigência de 120 dias.
2. `POST /encaminhar-conferencia` (RASCUNHO → EM_CONFERENCIA).
3. `POST /contratos/:id/documentos` — anexo de contrato assinado simulado (PDF mínimo, hash SHA-256 conferido na formalização).
4. `POST /enviar-assinatura` com signatários CONTRATANTE + CONTRATADO.
5. `POST /formalizar` com `dataFormalizacao` (AGUARDANDO_ASSINATURA → VIGENTE).

Mapeamentos relevantes:
- Escola/DRE resolvidos de `VinculoEscolaDRE` (fallback: escola do município do edital → qualquer vínculo ativo).
- Upload usa campo `arquivo` (não `file`) — contratos.controller.ts, FileInterceptor.
- Transições de programação de entrega: RASCUNHO → PROGRAMADA → CONFIRMADA (não há atalho RASCUNHO → CONFIRMADA).
- Transições de entrega: REGISTRADA → EM_CONFERENCIA (via PATCH) → CONFERIDA (`/conferir`) → ACEITA (`/aceitar`).

## 2. Programação, entrega e recebimento (17 novos + 1 existente)

Cada contrato recebeu programação com 50% do saldo disponível de cada item, confirmada e recebida integralmente:

| Etapa | Endpoint | Status final |
|---|---|---|
| Programação | `POST /programacoes-entrega` + PATCH `PROGRAMADA` + `POST /confirmar` | RECEBIDA (17) |
| Entrega | `POST /entregas` (itens com informada/aceita/rejeitada) | ACEITA (18) |

Saldos contratuais atualizados automaticamente pela aceitação (`quantidadeDisponivel` por item).

## 3. Ciclo fiscal completo (17 novas NFs + 1 preexistente)

| Etapa | Endpoint | Observação |
|---|---|---|
| Nota fiscal | `POST /notas-fiscais` | Itens alinhados ao contrato: descrição = produto do contrato, quantidade = recebida (contratada − disponível), unitário com 2 casas |
| Processamento | `PATCH /notas-fiscais/:id` `status=PROCESSADA` | NF manual nasce em PENDENTE_PROCESSAMENTO |
| Vínculo de recebimento | `POST /notas-fiscais/:id/recebimentos` | Vincula entrega ACEITA ao item da NF por contratoItemId |
| Conciliação | `POST /notas-fiscais/:id/conciliar` | Detecta PRODUTO_DIVERGENTE / QUANTIDADE_ACIMA_ACEITA se itens divergirem do contrato |
| Conferência | `POST /notas-fiscais/:id/conferencia` `APROVAR` | Exige resultado CONCILIADA e sem divergências ALTA/IMPEDITIVA → nota vai para AGUARDANDO_ATESTO |
| Atesto | `POST /notas-fiscais/:id/atestos` INTEGRAL | Nota → ATESTADA |
| Liquidação | `POST /liquidacoes` | REGISTRADA |
| Pagamento | `POST /pagamentos` INTEGRAL | CONFIRMADO |

Divergências tratadas durante a execução: a primeira leva de NFs foi cancelada (17 CANCELADAs mantidas para trilha de auditoria) porque itens genéricos ("Item 1") e quantidades acima do recebido geravam QUANTIDADE_ACIMA_ACEITA e PRODUTO_DIVERGENTE. A recriação com dados alinhados ao contrato passou pela conciliação sem bloqueios.

## 4. Resultado consolidado (dashboard financeiro)

| Indicador | Valor |
|---|---|
| Contratado | R$ 120.065,00 |
| Recebido aceito | R$ 59.472,50 |
| Faturado / conciliado / atestado / liquidado / pago | R$ 59.472,50 |

Estados finais: 18 contratos VIGENTES · 18 entregas ACEITAS · 18 NFs ATESTADAS · 18 liquidações · 18 pagamentos (17 CONFIRMADOS novos + 1 preexistente).

## 5. Trilha de auditoria e idempotência

- Todas as operações gravaram em `pnae_audit_logs` (ações FORMALIZAR, ENVIAR_ASSINATURA, UPLOAD_DOCUMENTO, RECEBIMENTO_ACEITO, NOTA_FISCAL_CRIADA, CONCILIACAO_FISCAL_EXECUTADA, CONFERENCIA_APROVADA, NOTA_FISCAL_ATESTADA, PAGAMENTO_CONFIRMADO).
- Idempotência operacional disponível em confirmar programação, conferir/aceitar entrega e formalizar contrato.
-
## 6. Artefatos

- `apps/backend/scripts/testes/formaliza-contratos-sdd024-v2.mjs` — formalização completa.
- `apps/backend/scripts/testes/finaliza-contrato-pendente-sdd024.mjs` — retomada de contrato preso em estado intermediário.
- `apps/backend/scripts/testes/execucao-entregas-sdd024.mjs` — programação + entrega + recebimento.
- `apps/backend/scripts/testes/finaliza-entregas-sdd024.mjs` — retomada de entregas REGISTRADAS.
- `apps/backend/scripts/testes/fiscal-ciclo-sdd024.mjs` — ciclo fiscal ponta a ponta.
- `apps/backend/scripts/testes/fiscal-retomada-sdd024.mjs` — retomada de NFs em PENDENTE_CONFERENCIA.
- `output/e2e/sdd024/*.json` — resultados das execuções.
