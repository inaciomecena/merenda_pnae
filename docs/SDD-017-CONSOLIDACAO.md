# SDD-017 — Consolidação da Retomada da Plataforma PNAE

**Data:** 2026-11-25
**Status:** Concluída — plataforma validada para uso operacional

## 1. Objetivo

Encerrar o ciclo de retomada da plataforma de gestão do PNAE com regressão completa (backend, frontend e telas), consolidar toda a documentação das fases executadas e deixar o repositório pronto para evolução contínua.

## 2. Resumo das Fases Executadas

| Fase | Escopo | Resultado |
|------|--------|-----------|
| SDD-013 | Retomada: análise da plataforma, plano de construção/ajuste | Plano aprovado e seguido |
| Fase 9 | Estabilização de ambiente | .env criado, schema local restaurado, migrations aplicadas, guard de migração validado |
| Fase 10 | Núcleo operacional | KPIs do dashboard corrigidos (matches por origem), balizamento operacional |
| Fase 11 | Motor de match + oportunidades | E2E validado: interesse, oportunidade e notificação de extensionista |
| Fase 12 | Dashboards, mapa e relatórios | Queries reais em produção local (mapa, rankings, relatórios) |
| Fase 13 | Segurança | helmet, CORS em whitelist, rate limit, JWT secrets fortes, rotação de refresh, backup automatizado (`scripts/backup-pnae.sh`) |
| Fase 14 | Testes de integração + logging/auditoria | 7 testes E2E novos; Winston AppLogger integrado a AuditInterceptor e filtro de exceções |
| Fase 15 | Teste de tela simulando usuário | 32 telas navegadas via Playwright; fluxo de importação PDF validado |
| Fase 16 | Correção BUG-001 | Rota `/editais/novo` adicionada; criação de edital + item + balizamento validados via UI |
| Fase 17 | Regressão e consolidação | 508/508 testes backend, typecheck limpo, 32/32 telas OK, documentação consolidada, commit |

## 3. Correções Realizadas no Ciclo

1. **BUG-001** — Rota `/editais/novo` ausente no `App.tsx`. Botão "Novo Edital" em `EditaisPage.tsx` apontava para rota inexistente. Corrigido e validado com criação de edital real via UI.
2. **Migration 20261013120000** — coluna gerada alterada de STORED para VIRTUAL (MariaDB 13 recusa STORED via ALTER TABLE, erro 1901).
3. **KPIs do dashboard** — contagem de matches por origem corrigida em `dashboard.service.ts`.
4. **Guard de migração** — protege schema `merenda_pnae` (produção); desenvolvimento usa `sagae_pnae`.

## 4. Estado Atual do Banco (schema `sagae_pnae`)

- 59 editais, 3.107 itens, 840 matches
- 3.182 escolas, 142 municípios, 5 produtores, 9 usuários
- Pendências operacionais: 2.766 itens PENDENTE_CONFERENCIA, 285 itens IMPORTADO aguardando confirmação, 51 chamadas públicas em RASCUNHO

## 5. Validação da Fase 17

- Backend: `npx jest --runInBand` → **51 suítes, 508/508 testes passando**
- Frontend: `npx tsc -b --noEmit` → sem erros
- Teste de tela: `node test-tela-completa.cjs` → **32/32 telas OK, 0 WARN, 0 FAIL** (login autenticado incluído)
- Serviços validados: backend porta 3000 (`/api/v1`), frontend porta 5175

## 6. Como Rodar Localmente

```bash
# Backend (porta 3000)
cd apps/backend && npm run start

# Frontend (porta 5175 — a 5173 pertence a outro projeto)
cd apps/frontend && npx vite --port 5175 --strictPort

# Testes
cd apps/backend && npx jest --runInBand
cd apps/frontend && node test-tela-completa.cjs

# Backup
./scripts/backup-pnae.sh
```

## 7. Próximos Passos Sugeridos

1. **Triagem de itens** — fluxo dedicado para os 2.766 itens PENDENTE_CONFERENCIA (validação manual em lote).
2. **Confirmação de itens importados** — revisão dos 285 itens IMPORTADO.
3. **Publicação de chamadas públicas** — fluxo para os 51 rascunhos.
4. **Portal do produtor** — fortalecer jornada de proposta (match → proposta → contrato).
5. **Deploy** — preparar ambiente de homologação (fora do escopo desta fase, conforme solicitação).
6. **Monitoramento** — dashboards de logs/auditoria para operação contínua.

## 8. Riscos e Observações

- A porta 5173 está ocupada por outro projeto (SigSeaf); PNAE fixado em 5175.
- O guard fail-closed impede migrações acidentais no banco de produção `merenda_pnae`.
- Testes E2E de integração usam schemas dedicados (`seaf_pnae`, `merenda_pnae_homolog_2025_unicidade`) — não tocar no banco de produção.

---
**Conclusão:** Plataforma PNAE validada ponta a ponta, com suíte de testes robusta (508 backend + 32 telas), documentação consolidada e repositório commitado. Pronta para uso operacional e próximas iterações.

