# Plano de Negócio: Lava-Jato Self-Service 24h anexo a posto de combustível

> Estudo de viabilidade, dez/2026. As premissas são estimativas de mercado para uma cidade média brasileira.
> Todos os números saem do modelo em `src/data/lavaJatoModel.ts`. A versão interativa, com simulador, fica em
> `/lp/lava-jato-self-service`. Valide os valores com orçamentos de fornecedores, com o dono do posto e com o contador.

## 1. Sumário executivo

| Indicador (cenário base) | Valor |
|---|---|
| Investimento total (fixo + giro + reserva) | **R$ 916.000** |
| Faturamento mensal com a operação madura (ano 2) | **R$ 81.780** |
| EBITDA mensal com a operação madura | **R$ 26.888** (margem de 32,9%) |
| Lucro líquido contábil mensal (após depreciação) | R$ 19.822 |
| Ponto de equilíbrio | R$ 38.738/mês (≈ 17 lavagens/dia, mantido o mix dos demais serviços) |
| Payback simples / descontado | 3,2 anos / 4,1 anos |
| TIR em 5 anos | 25,0% a.a. |
| VPL a uma TMA de 14% a.a. | + R$ 332 mil |

**Conclusão:** no cenário base o negócio é viável. O risco principal é a demanda. Com volumes 30% menores
que o base, a TIR cai para 3% e o VPL fica negativo. Por isso a pesquisa de campo no posto vem antes de qualquer compra.

## 2. O negócio

Espaço anexo ao posto. O posto fecha às 22h, mas o lava-jato funciona 24h. O cliente paga antes (app, site ou totem
com PIX/cartão) e o QR Code ou a leitura da placa abre o portão. Não há funcionário fixo. Câmeras, interfone remoto e
zeladoria terceirizada dão o suporte.

| Serviço | Como funciona | Preço base |
|---|---|---|
| Lavagem externa automática | Canal-guia + pórtico de escovas: água com espuma, enxágue e secagem (6 a 8 min) | Ticket médio R$ 40 (R$ 35 simples / R$ 45–50 completa) |
| Box de limpeza interna | Aluguel de 30 ou 60 min com aspirador, extratora e ar comprimido. **Inclui a lavagem externa** | R$ 30 (30 min) / R$ 50 (60 min) |
| Lavanderia self-service | 3 lavadoras + 3 secadoras profissionais, sabão dosado | Lavar R$ 18 + secar R$ 16 |
| Conveniência | Café/cappuccino, refrigerante e lanches naturais pagos com cartão | Ticket médio ≈ R$ 9 |

**Encaixe dos tempos:** a lavagem automática dura cerca de 7 min, mas lavar e secar roupa leva de 60 a 75 min. O combo natural é
*box de 60 min + lavanderia*. Para quem só lava por fora, o modelo é "deixe a roupa e volte", com aviso no app.
A lavanderia 24h também atende moradores do entorno sem carro.

## 3. Mercado consumidor

- **Público-alvo:** motoristas de aplicativo e táxi, trabalhadores sem tempo em horário comercial, moradores de
  apartamento ou kitnet (lavanderia), frotas pequenas e representantes comerciais.
- **Premissa de demanda:** 35 lavagens pagas por dia, cerca de 3% a 5% do fluxo de um posto urbano médio.
- **Validação (2 a 3 semanas):** contar os abastecimentos por hora, inclusive depois das 22h; mapear a concorrência
  num raio de 3 km; entrevistar 100 clientes; levantar condomínios num raio de 1,5 km; prospectar frotas.
- **Diferenciais:** funcionamento 24h, sem fila, preço fixo no app, combo carro + roupa + café, reúso de água.

## 4. Investimento inicial

| Grupo | Item | Vida útil | Valor (R$) |
|---|---|---|---:|
| Equipamentos | Pórtico de lavagem automática com escovas (rollover) + secador | 10 anos | 290.000 |
| Equipamentos | Lavanderia: 3 lavadoras + 3 secadoras com pagamento | 10 anos | 90.000 |
| Equipamentos | Conveniência: café, refrigerante, geladeira smart | 10 anos | 58.000 |
| Equipamentos | 2 boxes: aspiradores, extratora, compressor | 5 anos | 30.000 |
| Equipamentos | Acesso 24h: portão/cancela, totem, app, CFTV, interfone | 5 anos | 55.000 |
| Obras | Adaptação do anexo: piso, canaletas, cobertura, boxes, fachada | 10 anos | 120.000 |
| Obras | Tratamento e reúso de água (separador água-óleo) | 10 anos | 45.000 |
| Obras | Elétrica trifásica, hidráulica e gás | 10 anos | 50.000 |
| Obras | Sala de espera climatizada | 10 anos | 25.000 |
| Pré-operacional | Projetos, licenças, abertura da empresa | — | 20.000 |
| Pré-operacional | Marca, sinalização, inauguração | — | 20.000 |
| | **Subtotal fixo** | | **803.000** |
| | Capital de giro (3 meses de custos fixos) | | 73.000 |
| | Reserva para imprevistos (5%) | | 40.000 |
| | **Total** | | **916.000** |

Para reduzir o desembolso: leasing ou financiamento do pórtico (BNDES, Pronampe, crédito do fabricante),
equipamento seminovo revisado ou conveniência em comodato (operador de vending paga de 10% a 15% das vendas).

## 5. Custos

**Fixos mensais: R$ 24.200.** Aluguel ao posto 6.000 · energia (parte fixa) 2.500 · água (mínimo) 400 ·
zeladoria terceirizada 2.800 · manutenção preventiva 2.500 · internet, sistema e CFTV 1.200 · seguro 1.000 ·
pró-labore 5.000 · contabilidade 900 · marketing 1.500 · taxas e IPTU rateados 400.

**Variáveis unitários:** lavagem R$ 7 (água com reúso, químicos, energia), que também vale para as lavagens-bônus de quem aluga
box · box R$ 3 por locação · lavanderia R$ 7 por ciclo · CMV da conveniência de 45% · taxas de cartão/PIX/app de 2,5% da receita.

## 6. DRE mensal com a operação madura (cenário base)

| Conta | R$/mês |
|---|---:|
| Lavagem externa (35/dia × R$ 40) | 42.000 |
| Box de limpeza interna (12/dia) | 13.680 |
| Lavanderia (15 ciclos/dia) | 15.300 |
| Conveniência (40 vendas/dia) | 10.800 |
| **Receita bruta** | **81.780** |
| (−) Simples Nacional | −9.687 |
| (−) Custos variáveis | −21.005 |
| (−) Custos fixos | −24.200 |
| **EBITDA** | **26.888** |
| (−) Depreciação | −7.067 |
| **Lucro líquido** | **19.822** |

## 7. Projeção de 5 anos (R$ mil)

Ano 1 com rampa de ocupação de 35% → 95% (média de 65%). A partir do ano 3, +5% de volume ao ano. Inflação de 4,5% a.a. em preços e custos.
O ano 5 inclui a recuperação do capital de giro e o valor residual de 20% dos ativos.

| | Ano 1 | Ano 2 | Ano 3 | Ano 4 | Ano 5 |
|---|---:|---:|---:|---:|---:|
| Receita bruta | 638 | 1.026 | 1.125 | 1.235 | 1.355 |
| (−) Simples Nacional | −66 | −123 | −138 | −155 | −173 |
| (−) Custos variáveis | −164 | −263 | −289 | −317 | −348 |
| (−) Custos fixos | −290 | −303 | −317 | −331 | −346 |
| **EBITDA** | **118** | **336** | **381** | **431** | **487** |
| (−) Depreciação | −85 | −85 | −85 | −85 | −85 |
| **Lucro líquido** | **33** | **251** | **296** | **346** | **402** |
| Fluxo de caixa | 118 | 336 | 381 | 431 | 721 |
| Saldo acumulado (após −916) | −798 | −462 | −81 | 350 | 1.070 |

No ano 1, os meses 1 a 3 têm EBITDA negativo (−R$ 5,9 mil, −R$ 3,0 mil e −R$ 0,2 mil), cobertos pelo capital de giro.

## 8. Cenários

| Cenário | Volumes | Faturamento/mês | EBITDA/mês | Payback | TIR | VPL @14% |
|---|---|---:|---:|---:|---:|---:|
| Pessimista | −30% | 57.246 | 12.345 | 4,8 anos | 3,0% | −299 mil |
| **Base** | — | **81.780** | **26.888** | **3,2 anos** | **25,0%** | **+332 mil** |
| Otimista | +25% | 102.225 | 38.954 | 2,4 anos | 40,8% | +857 mil |

## 9. Estrutura contábil e tributária

- **Formato jurídico:** sociedade limitada (LTDA ou unipessoal), ME/EPP no **Simples Nacional**, com CNPJ próprio
  e separado do posto, e contrato de locação ou parceria registrado (prazo mínimo de 10 anos, indenização das benfeitorias).
- **CNAEs:** 4520-0/05 (lavagem de veículos, Anexo III) e 9601-7/01 (lavanderias, Anexo III). A conveniência com
  mercadorias entra no Anexo I. Confirme o CNAE com o contador. Com uma RBT12 de cerca de R$ 981 mil, a alíquota efetiva fica em ≈ 12,4% no Anexo III
  e ≈ 8,4% no Anexo I.
- **Obrigações:** DAS mensal, DEFIS anual, NFS-e emitida automaticamente pelo app e NFC-e nas mercadorias (conforme o estado).
- **Depreciação linear:** equipamentos em 10 anos; controle de acesso, TI e boxes em 5 anos; benfeitorias pelo prazo do contrato.
- **Plano de contas resumido:**
  - Ativo: caixa/bancos, recebíveis de cartão, estoque (químicos e conveniência), imobilizado, benfeitorias, (−) depreciação.
  - Passivo: fornecedores, Simples a recolher, financiamento/leasing, capital social, lucros acumulados.
  - Receitas: lavagem, box, lavanderia, conveniência, (−) Simples.
  - Custos: água, energia, químicos, CMV, taxas de meios de pagamento.
  - Despesas: aluguel, zeladoria/manutenção, sistemas, seguro, pró-labore, contabilidade, marketing, depreciação.
- **Reforma tributária:** a CBS/IBS está em transição a partir de 2026. Avalie com o contador as regras de distribuição de lucros
  e o efeito para clientes corporativos (frotas).

## 10. Passo a passo para começar

1. Negociar com o posto: aluguel fixo ou percentual, prazo, acesso 24h, medidores próprios de água e energia.
2. Validar a demanda com a pesquisa de campo.
3. Cotar 3 fornecedores de pórtico: capacidade, água por lavagem, assistência técnica, garantia, financiamento.
4. Tirar as licenças antes da obra: alvará, licença ambiental (efluentes), água/esgoto, AVCB, separador água-óleo.
5. Instalar reúso de água desde o início.
6. Contratar o sistema de acesso e pagamento: app com créditos, totem, cancela com QR/placa, nota automática.
7. Montar a segurança 24h: CFTV em nuvem, interfone remoto, iluminação, regras de uso, seguro de RC.
8. Contratar o suporte enxuto: zeladoria, manutenção preventiva, plantão remoto.
9. Inaugurar com planos mensais (ex.: 4 lavagens por R$ 120), combos e cupom para quem abastece no posto.
10. Acompanhar toda semana: lavagens/dia, ocupação por horário, ticket médio, custo de água, chamados e avaliações.

**Cronograma (≈ 6 meses):** M1 pesquisa e contrato · M2 projetos, empresa e licenças · M3 compra dos equipamentos ·
M4–5 obras, reúso e elétrica · M5 instalação e testes · M6 inauguração.

## 11. Riscos e mitigação

| Risco | Mitigação |
|---|---|
| Demanda baixa | Pesquisa prévia, planos mensais, parceria com o posto |
| Vandalismo à noite | Acesso identificado (CPF/placa), CFTV, iluminação, seguro, bloqueio de usuários |
| Dano a veículo no pórtico | Sensores, regras de acessórios, termo de uso no app, seguro de RC |
| Parada de equipamento | Contrato de manutenção com SLA, peças críticas em estoque, alerta remoto |
| Água, energia e licenças | Reúso, lavanderia em horário de tarifa menor, licenças em dia |
| Fim do contrato com o posto | Contrato longo registrado, preferência, indenização das benfeitorias |
