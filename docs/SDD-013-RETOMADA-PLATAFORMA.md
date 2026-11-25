# SDD-013 — Plano de Retomada e Finalização da Plataforma PNAE

**Data:** 2026-11-24
**Status:** PLANO DE AÇÃO
**Objetivo:** Estabelecer roteiro técnico e funcional para retomar o desenvolvimento, sanar pendências estruturais e entregar o fluxo completo de gestão de editais, escolas, produtores e matches.

---

## 1. Diagnóstico do Estado Atual

### 1.1 Base Técnica Existente
A plataforma possui uma base sólida já implementada entre as fases 4 e 8:

- **Backend:** NestJS + Prisma + MySQL/MariaDB com 29 módulos funcionais em `apps/backend/src/modules`.
- **Frontend:** React 18 + Vite + Material UI com 43 telas mapeadas e lazy loading ativo.
- **Banco de Dados:** 84 tabelas físicas, sendo 73 de aplicação ativa e 11 renomeadas na SDD-012.
- **Documentação:** 84 documentos SDD cobrindo requisitos, implementação, testes e homologação.

### 1.2 Bloqueios Técnicos Imediatos (P0)
Antes de qualquer nova feature, estes impedimentos devem ser resolvidos:

| ID | Bloqueio | Impacto | Ação Corretiva |
|----|----------|---------|----------------|
| B-01 | Guard de startup recusa banco merenda_pnae | Backend não inicia via script oficial | Ajustar guarda para aceitar schema válido ou criar migration de transição |
| B-02 | Arquivo .env ausente no backend | Conexão DB falha silenciosamente | Criar .env.example documentado e restaurar credenciais locais |
| B-03 | 11 tabelas sdd010_/sdd011_ sem model Prisma | Motor de compatibilidade e oportunidades inacessíveis via ORM | Adicionar models no schema.prisma com @@map para nomes padronizados |
| B-04 | Build TS5033 intermitente | CI/CD e deploy confiável comprometidos | Corrigir referências circulares e revisar compilação incremental |
| B-05 | Drift pré-existente em FKs e índices | prisma migrate dev pode falhar | Aplicar baseline ou correção manual controlada antes de novas migrations |

### 1.3 Lacunas Funcionais Prioritárias
Com base nas pendências da Fase 8 e nos requisitos originais do projeto:

1. **Gestão de Editais por DRE:** Fluxo completo de criação, edição, publicação e acompanhamento de editais vinculados a DREs específicas.
2. **Importação de Editais:** Parser PDF aprimorado com validação de unicidade (dreEscopo + numero + exercicio) e tratamento de erros recuperáveis.
3. **Cadastro de Escolas:** CRUD completo com vínculo DRE-município-escola e dados INEP atualizados.
4. **Cadastro de Produtores:** Formulário integrado ao catálogo de produtos, sazonalidade e logística.
5. **Motor de Match:** Compatibilidade determinística entre oferta do produtor e demanda do edital, com explicação de critérios.
6. **Dashboard Gerencial:** KPIs reais alimentados por queries otimizadas (telas prontas na Fase 8, mas integração com dados reais precisa validação).

---

## 2. Plano de Execução em Fases

### Fase 9: Estabilização e Desbloqueio (Semana 1-2)
**Meta:** Ambiente local funcional e build confiável.

- [ ] Restaurar .env com variáveis de conexão MySQL local
- [ ] Ajustar guard de startup para permitir desenvolvimento local seguro
- [ ] Adicionar models Prisma para as 11 tabelas órfãs (SDD-010/011)
- [ ] Corrigir drift de schema com migration baseline controlada
- [ ] Validar build backend/frontend sem erros TS5033
- [ ] Executar seed de dados de referência (municípios MT, produtos, DREs)
- [ ] Documentar procedimento de setup atualizado em docs/execucao-sem-docker.md

**Entregável:** Sistema inicia localmente, acessa banco, Swagger disponível, login funcional.

### Fase 10: Núcleo Operacional (Semana 3-5)
**Meta:** Fluxos críticos de edital, escola e produtor funcionando end-to-end.

- [ ] Módulo Editais: CRUD completo com vínculo DRE, versão e anexos
- [ ] Módulo Importação: Parser PDF com preview, confirmação e rollback parcial
- [ ] Módulo Escolas: Importação INEP + cadastro manual + vínculo territorial
- [ ] Módulo Produtores: Cadastro + catálogo + sazonalidade + logística
- [ ] Validação E2E dos fluxos acima com Playwright
- [ ] Testes unitários para services críticos (cobertura >80%)

**Entregável:** Usuário consegue importar edital, cadastrar produtor e visualizar match sugerido.

### Fase 11: Motor de Match e Oportunidades (Semana 6-7)
**Meta:** Compatibilidade automática e manifestação de interesse.

- [ ] Implementar algoritmo de match determinístico (produto x item edital x município x safra)
- [ ] Tela de oportunidades para produtores com filtros e detalhes
- [ ] Manifestação de interesse com quantidade e observações
- [ ] Notificação interna para extensionista quando produtor solicitar assistência
- [ ] Auditoria de todas as operações de match e interesse

**Entregável:** Produtor vê oportunidades compatíveis e manifesta interesse; gestor acompanha.

### Fase 12: Dashboard e Relatórios Reais (Semana 8)
**Meta:** Visualização gerencial com dados vivos.

- [ ] Validar e ajustar queries do dashboard contra dados reais
- [ ] Mapa interativo com marcadores proporcionais à atividade
- [ ] Exportação CSV/PDF de relatórios gerenciais
- [ ] Filtros por ano, município, DRE, escola e produtor
- [ ] Cache para métricas pesadas

**Entregável:** Gestor toma decisões baseadas em dados atualizados.

### Fase 13: Segurança e Preparação para Produção (Semana 9-10)
**Meta:** Hardening mínimo para ambiente real.

- [ ] Refresh token automático e rotação de sessões
- [ ] CORS restritivo por origem
- [ ] Rate limiting por usuário/IP
- [ ] Audit logging detalhado para operações sensíveis
- [ ] HTTPS e headers de segurança
- [ ] Backup automático e teste de restore

**Entregável:** Ambiente seguro para homologação com usuários reais.

---

## 3. Decisões Arquiteturais Pendentes

| Decisão | Opções | Recomendação | Justificativa |
|---------|--------|--------------|---------------|
| Banco em produção | MariaDB 10.4 vs MySQL 8.0 | Manter MariaDB 10.4 | Compatibilidade com dump existente; migração custosa sem benefício claro |
| Autenticação externa | Gov.br / SAGAE SSO | Postergar | Focar primeiro em fluxo interno funcional; integração gov.br exige convênio |
| Hospedagem | Docker vs Bare metal | Docker Compose para dev, Nginx+PM2 para prod | Flexibilidade local + performance em produção |
| Frontend SSR | Manter SPA vs migrar Next.js | Manter SPA React | Complexidade desnecessária para portal administrativo interno |

---

## 4. Riscos e Mitigações

| Risco | Probabilidade | Impacto | Mitigação |
|-------|---------------|---------|-----------|
| Perda de dados durante estabilização | Média | Crítico | Backup obrigatório antes de qualquer DDL; restore testado |
| Drift de schema irreconciliável | Alta | Alto | Baseline migration + documentação de estado conhecido |
| Dependência de host remoto (HP) | Alta | Médio | Desenvolver contra cópia local isolada até acesso restabelecido |
| Escopo creep durante retomada | Alta | Médio | Congelar features fora do plano; backlog separado |
| Contexto perdido por pausa longa | Certa | Alto | Este SDD como fonte única de verdade; documentação viva |

---

## 5. Critérios de Aceitação Global

A plataforma será considerada finalizada para primeira entrega quando:

1. Administrador consegue importar edital PDF de qualquer DRE de MT
2. Produtor se cadastra e vincula produtos com sazonalidade
3. Sistema gera matches automáticos com explicação de compatibilidade
4. Gestor visualiza dashboard com dados reais e exporta relatórios
5. Fluxos críticos têm cobertura E2E >70%
6. Ambiente de homologação seguro e acessível externamente
7. Documentação operacional atualizada para transferência

---

## 6. Próximo Passo Imediato

**Ação:** Executar Fase 9 (Estabilização) começando pela restauração do ambiente local.

**Tarefas para hoje:**
1. Criar apps/backend/.env com conexão MySQL local
2. Identificar e ajustar guard de startup
3. Adicionar models Prisma para tabelas órfãs
4. Validar npm run dev funciona end-to-end

Este SDD deve ser revisado ao final de cada fase para ajuste de escopo e prioridades.
