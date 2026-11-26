# SDD-025 — Validação visual e interativa da execução contratual

**Data:** 2026-11-26
**Escopo:** validação de telas do fluxo de execução contratual da SDD-024, simulando um usuário ADMIN pelo frontend. A prestação de contas ao FNDE está fora do escopo desta fase.

## Cenário executado

- Login pela tela com admin@seaf.gov.br / Admin@123.
- Frontend validado na porta 5175, que é a instância ativa do portal.
- Backend consultado pela API local na porta 3000.
- Navegação, carregamento de dados, abertura de detalhes e inspeção de ações disponíveis.

## Cobertura de listagens

11 testes Playwright passaram: Login e Dashboard; Entregas; Notas Fiscais; Conferência Fiscal; Atestos; Liquidações; Pagamentos; Financeiro; Contratos; inspeção ampliada de Entregas; inspeção ampliada de Notas Fiscais.

Também foram capturadas as telas completas de Entregas, Notas Fiscais, Atestos, Liquidações, Pagamentos, Financeiro e Contratos.

## Interações de detalhe

1. **Entrega recebida:** abrir Detalhar; validar recebimentos, itens, status ACEITA/Recebida e saldo contratual.
2. **Nota fiscal:** abrir DETALHES; validar status, conciliação, conferência, atesto e recebimentos vinculados.
3. **Contrato:** abrir Visualizar; validar status VIGENTE, produtor, escola, DRE, vigência e itens.

As três interações passaram e geraram screenshots de detalhe.

## Resultado observado

- Contratos: 18 VIGENTES aparecem com produtor, escola, DRE, valor e vigência.
- Entregas: registros ACEITA/Recebida são listados com programação, unidade escolar, produtor, data e produtos.
- Notas: NFs ATESTADAS e NFs CANCELADAS/DIVERGENTES aparecem com valor, contrato e quantidade de divergências.
- Financeiro: a tela mostra Contratado de R$ 120.065,00 e Recebido/Aceito/Faturado/Conciliado/Atestado/Liquidado/Pago de R$ 59.472,50.
- Pagamentos: registros com processo, nota fiscal vinculada, produtor, valor e status CONFIRMADO.
- Atestos e liquidações: registros renderizados com status, valores e referências fiscais.

## Artefatos

- Teste: apps/frontend/playwright/sdd024-telas.spec.ts.
- Screenshots: output/e2e/sdd024/telas-*.png.
- Screenshots de detalhe: output/e2e/sdd024/detalhe-*.png.

## Fora do escopo

Não será desenvolvida nem validada a parte de prestação de contas ao FNDE, conforme orientação do solicitante.
