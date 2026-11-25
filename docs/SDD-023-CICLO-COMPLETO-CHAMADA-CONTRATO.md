# SDD-023 — Ciclo Completo de Compra: da Chamada Pública ao Contrato

**Data:** 2026-11-25
**Objetivo:** Validar o fluxo operacional completo do PNAE com dados reais: publicar chamadas públicas para os 14 editais, inscrever produtores, receber projetos de venda, habilitar, classificar, selecionar, homologar e gerar contratos.

## 1. Fluxo executado (14/14 em todas as etapas)

### 1.1 Chamadas públicas criadas e publicadas

- 14 chamadas (CP-001/2026 a CP-014/2026), uma por edital real, cada uma no município correspondente.
- Período de inscrições: 7 dias atrás até 45 dias à frente (janela realista).
- Transições: RASCUNHO → PUBLICADA → INSCRICOES_ABERTAS.

### 1.2 Inscrição do produtor

- "Produtor Teste" de cada município inscrito na chamada do seu município (14/14).
- Categoria INDIVIDUAL (correção: AGRICULTOR_FAMILIAR não existe no enum — é INDIVIDUAL/GRUPO_INFORMAL/GRUPO_FORMAL/OUTRA).

### 1.3 Projeto de venda

- 1 projeto por chamada com até 5 itens confirmados do edital, quantidade = 50% da demanda, preço de teste R$ 10/unidade.
- Status após envio: FINALIZADA (14/14).

### 1.4 Habilitação

- Todos os projetos HABILITADO com parecer "Documentação completa - teste SDD-023" (14/14).

### 1.5 Classificação e seleção

- Chamadas movidas: INSCRICOES_ENCERRADAS → EM_HABILITACAO → EM_SELECAO → RESULTADO_PRELIMINAR.
- 1 classificação por chamada (criterio MENOR_PRECO, prioridade 1) e seleção de 50% da demanda do primeiro item confirmado.
- 14/14 SELECIONADO.

### 1.6 Homologação e contrato

- Endpoint correto é `POST :id/homologacao` (não /homologar) e `POST projetos/:id/encaminhar-contrato` (não /contrato).
- 14 chamadas HOMOLOGADA, 14 contratos gerados automaticamente (CH-CP-XXX/2026) com valores calculados dos itens selecionados.

## 2. Valores contratados (teste)

R$ 95.610 no total, distribuídos nos 14 municípios (ex.: Diamantino R$ 12.980; São José do Rio Claro R$ 20.790; Nova Mutum R$ 25.940 + R$ 3.840).

## 3. Validação por tela

- Chamadas públicas: status e listagem corretos (6/6 PASS).
- Contratos: CH-CP-XXX/2026 listados (PASS).
- Screenshots: `chamadas-sdd023.png`, `contratos-sdd023.png`.

## 4. Regressão

- Backend: 508/508 testes passando.

## 5. Observações

- Pipeline completo funcional: importar edital → confirmar itens → balizar → publicar chamada → inscrever produtor → projeto de venda → habilitação → classificação → seleção → homologação → contrato.
- Único ponto de atenção: os valores dos itens dos projetos de venda usaram preço fixo de teste (R$ 10); em produção virão da proposta do produtor.
- Endpoint correto da homologação: `POST /chamadas-publicas/:id/homologacao`.

