C.cosif=[
/* 0 Instrumentos financeiros */
{intro:`A <mark>Res. CMN 4.966/2021</mark>, em vigor desde 1º/1/2025, trouxe a lógica do IFRS 9 para o SFN. É o tema mais provável de COSIF: <mark>classificação pelo modelo de negócios e teste SPPI</mark>.`,
s:[
["Como classificar um ativo financeiro",[
["steps",[`<b>Teste SPPI</b>fluxos são somente principal e juros?`,`<b>Modelo de negócios</b>manter para receber, receber e vender, ou outro`,`<b>Categoria</b>custo amortizado, VJORA ou VJR`]],
["tb",["Categoria","Quando","Variação de valor justo vai para"],[["Custo amortizado","SPPI + manter para receber fluxos","Não se marca a mercado (juros efetivos)"],["VJORA","SPPI + receber fluxos e vender","<mark>PL (outros resultados abrangentes)</mark>"],["VJR","Demais casos (ex.: negociação, ações)","<mark>Resultado</mark>"]]],
["hot",`Ações (instrumentos patrimoniais) falham no SPPI e vão a VJR, mas a instituição pode optar, de forma irrevogável, por VJORA para os não mantidos para negociação.`]]],
["O regime anterior (ainda cobrado)",[
["tb",["Circular 3.068 (até 2024)","Ajuste a valor de mercado"],[["Títulos para negociação","No resultado"],["Disponíveis para venda","<mark>No PL</mark>, líquido de impostos"],["Mantidos até o vencimento","Sem marcação; custo + rendimentos"]]],
["trap",`Em 2024 o Cebraspe cobrou "disponíveis para venda", categoria do regime antigo. A FGV pode pedir a correspondência: disponíveis para venda ≈ VJORA.`]]],
["Treino",[["q",`Pela Res. CMN 4.966, um título de dívida com fluxos SPPI, mantido num modelo de negócios cujo objetivo é receber os fluxos contratuais e também vendê-lo, deve ser classificado em:`,["custo amortizado.","valor justo no resultado.","valor justo em outros resultados abrangentes.","mantido até o vencimento.","disponível para negociação."],2,`SPPI + receber e vender = VJORA.`]]]],
sum:{k:[`4.966 em vigor desde 2025.`,`Classifique por SPPI + modelo de negócios.`,`Custo amortizado / VJORA / VJR.`,`<mark>VJORA → PL; VJR → resultado.</mark>`,`Ações: VJR ou opção irrevogável por VJORA.`,`Antigo: negociação, disponível para venda, até o vencimento.`],f:[],t:[`Disponível para venda ajustava o PL, não o resultado.`]}},

/* 1 Crédito e perdas esperadas */
{intro:`A provisão passou de perda incorrida (Res. 2.682) para <mark>perda esperada em três estágios</mark>. É o centro da 4.966.`,
s:[
["Os três estágios",[
["tb",["Estágio","Situação","Horizonte da perda esperada"],[["1","Sem aumento significativo de risco","12 meses"],["2","<mark>Aumento significativo do risco</mark> (presunção: atraso > 30 dias)","Vida inteira"],["3","<mark>Problema de recuperação</mark> (presunção: atraso > 90 dias)","Vida inteira"]]],
["hot",`No estágio 3 o ativo deixa de apropriar receita de juros pelo regime de competência enquanto estiver com problema de recuperação ("stop accrual").`]]],
["Regras complementares",[
["ul",[`Provisão mínima por carteira e por atraso para a perda incorrida (piso).`,`Metodologia simplificada para instituições dos segmentos S4 e S5.`,`Baixa para prejuízo quando não há expectativa razoável de recuperação; recuperações posteriores vão a receita.`,`Ativo reestruturado continua no estágio de maior risco até cumprir período de observação.`]],
["cmp",[["Res. 2.682 (antigo)",["Níveis AA a H","Provisão de 0,5% a 100%","Baseada em atraso e rating"]],["Res. 4.966 (atual)",["Perda esperada","3 estágios","Prospectiva, com cenários"]]]],
["p",`Empréstimo: sem destinação específica. <mark>Financiamento: com destinação específica</mark> (ex.: veículo, imóvel).`]]],
["Treino",[["q",`Um ativo financeiro em que houve aumento significativo do risco de crédito, mas sem problema de recuperação, deve ter provisão calculada com base na perda esperada:`,["para 12 meses.","para toda a vida do instrumento.","igual a zero.","pela tabela AA a H.","apenas no vencimento."],1,`Estágio 2: perda esperada para a vida inteira.`]]]],
sum:{k:[`Perda esperada, 3 estágios.`,`Estágio 1: 12 meses; 2 e 3: vida inteira.`,`>30 dias: presume aumento significativo.`,`>90 dias: problema de recuperação.`,`Estágio 3: stop accrual.`,`Financiamento tem destinação; empréstimo não.`],f:[],t:[`Estágio 2 já é vida inteira.`]}},

/* 2 PL e demonstrações */
{intro:`Patrimônio líquido, demonstrações e conglomerado prudencial caíram em 2024 e no exame FGV do BCB.`,
s:[
["Patrimônio líquido",[
["tb",["Conta","Regra"],[["Reserva legal","5% do lucro líquido até 20% do capital social"],["Reservas estatutárias, para contingências, de lucros a realizar","Lei 6.404"],["Outros resultados abrangentes","Ajustes de VJORA, hedge de fluxo de caixa"],["Ações em tesouraria","Redutora do PL"],["JCP","Remuneração do capital próprio, dedutível do IR"]]],
["trap",`Saldo das reservas de lucros (exceto contingências, incentivos e lucros a realizar) não pode passar do capital social.`]]],
["Demonstrações",[
["ul",[`Obrigatórias: BP, DRE, DRA, DMPL, DFC e notas explicativas.`,`DVA: obrigatória para companhias abertas.`,`<mark>Conglomerado prudencial</mark>: base para requerimentos de capital; inclui instituições controladas, inclusive no exterior.`,`Instituições líderes de conglomerado prudencial S1 a S3 e companhias abertas elaboram consolidadas em IFRS.`,`Documentos de remessa ao BCB: balancete mensal e balanço semestral.`]]]],
["Treino",[["q",`A reserva legal deve ser constituída com:`,["10% do lucro até 30% do capital.","5% do lucro líquido até 20% do capital social.","5% do lucro até 100% do capital.","o total dos lucros a realizar.","os juros sobre capital próprio."],1,`Lei 6.404, art. 193.`]]]],
sum:{k:[`Reserva legal: 5% até 20% do capital.`,`ORA: ajustes de VJORA e hedge.`,`Ações em tesouraria reduzem o PL.`,`DVA: companhias abertas.`,`Conglomerado prudencial: base de capital.`],f:[],t:[`JCP é despesa dedutível, não dividendo.`]}},

/* 3 Imobilizado intangível */
{intro:`Ativos não financeiros: imobilizado (CPC 27), intangível (CPC 04) e mantidos para venda. 2024 cobrou intangível doado e em liquidação.`,
s:[
["Regras principais",[
["tb",["Ativo","Mensuração","Pontos de prova"],[["Imobilizado","Custo − depreciação − impairment","Depreciação pela vida útil; terreno não deprecia"],["Intangível","Custo − amortização","<mark>Gerado internamente (marca, carteira de clientes) não se ativa</mark>; pesquisa é despesa, desenvolvimento pode ser ativado"],["Mantido para venda","Menor entre valor contábil e valor justo − custo de venda","<mark>Não deprecia</mark>; venda altamente provável"]]],
["p",`Bens recebidos em dação em pagamento vão para ativos não financeiros mantidos para venda.`],
["hot",`Limite de imobilização: o BCB limita imobilizado + intangível em relação ao patrimônio de referência.`]]],
["Treino",[["q",`Sobre ativos intangíveis no SFN, é correto afirmar que:`,["gastos com pesquisa podem ser ativados.","marcas geradas internamente são reconhecidas como ativo.","intangível com vida útil definida é amortizado.","intangíveis nunca sofrem impairment.","goodwill gerado internamente é ativado."],2,`Vida útil definida → amortização; indefinida → teste anual de impairment.`]]]],
sum:{k:[`Imobilizado: custo − depreciação.`,`Intangível interno (marca) não se ativa.`,`Pesquisa = despesa; desenvolvimento pode ativar.`,`Mantido para venda: menor valor, não deprecia.`,`Limite de imobilização.`],f:[],t:[`Vida útil indefinida não amortiza.`]}},

/* 4 Derivativos e hedge */
{intro:`Contabilização de derivativos e de hedge segue a 4.966, mas o hedge tem transição própria, adiada pela <mark>Res. CMN 5.346/2026</mark>.`,
s:[
["Hedge",[
["tb",["Tipo de hedge","Objeto","Efeito do derivativo"],[["Valor justo","Ativo/passivo ou compromisso","Resultado, junto com o objeto"],["Fluxo de caixa","Fluxos futuros","<mark>Parte efetiva no PL</mark> (ORA); inefetiva no resultado"],["Investimento no exterior","Variação cambial do investimento","PL"]]],
["p",`Derivativos fora de hedge: valor justo no resultado. Exige documentação da relação, estratégia e efetividade.`]]],
["Transição (norma atualizada)",[
["hot",`A Res. CMN 5.346, de 19/11/2026, alterou a 4.966: as operações de hedge já reconhecidas devem ser <mark>reclassificadas para as novas categorias em 1º/1/2028</mark>, e a redefinição delas nessa data passou a ser facultativa. Até lá, as relações antigas seguem o regime de transição.`],
["ul",[`A mesma norma admite, para instrumentos reestruturados, taxa de juros diferente da contratada no cálculo do valor presente, nos casos que o BCB definir.`,`É facultado usar a taxa efetiva repactuada até 31/12/2027, com plano de adoção plena do método até 30/6/2027.`,`Consolidadas no padrão COSIF podem continuar sendo publicadas até o exercício de 2028, além das demonstrações em IFRS.`]],
["trap",`Questão que diga que todo o regime de hedge da 4.966 já está plenamente em vigor desde 2025 está desatualizada: a reclassificação do hedge é em 2028.`]]],
["Treino",[["q",`No hedge de fluxo de caixa, a parcela efetiva do ganho ou perda do derivativo é registrada em:`,["resultado do período.","outros resultados abrangentes no PL.","ativo diferido.","passivo contingente.","reserva legal."],1,`Vai para o PL até o objeto afetar o resultado.`]]]],
sum:{k:[`Derivativo: valor justo.`,`Hedge de valor justo: resultado.`,`<mark>Hedge de fluxo de caixa: parte efetiva no PL.</mark>`,`Documentação obrigatória.`],f:[],t:[`Inefetividade vai ao resultado.`,`Reclassificação do hedge: 1º/1/2028 (Res. CMN 5.346/2026).`]}},

/* 5 Provisões */
{intro:`Provisões e contingências seguem o CPC 25 (Res. CMN 3.823). Caiu em 2024.`,
s:[
["Matriz de decisão",[
["tb",["Probabilidade de saída de recursos","Passivo","Ativo"],[["Provável","<mark>Provisiona</mark>","Divulga (ativo só se praticamente certo)"],["Possível","Só divulga","Não divulga"],["Remota","Nada","Nada"]]],
["hot",`Provisão exige obrigação presente (legal ou não formalizada), saída de recursos provável e estimativa confiável. Sem um deles → passivo contingente.`]]],
["Treino",[["q",`Processo trabalhista com perda considerada possível deve ser:`,["provisionado.","divulgado em nota explicativa, sem provisão.","ignorado.","reconhecido como ativo.","lançado direto no PL."],1,`Possível: só divulgação.`]]]],
sum:{k:[`Provável: provisiona.`,`Possível: divulga.`,`Remota: nada.`,`Ativo contingente só com realização praticamente certa.`],f:[],t:[`Não confundir provisão com passivo contingente.`]}},

/* 6 Plano contábil */
{intro:`O COSIF (Circular 1.273/1987) uniformiza a contabilidade do SFN. Em 2024 caiu a aplicação dos CPCs.`,
s:[
["Pontos-chave",[
["ul",[`Normas do COSIF prevalecem; <mark>um CPC só vale no SFN se o CMN ou o BCB o recepcionar</mark> por norma própria.`,`Estrutura: ativo, compensação, passivo, PL, contas de resultado.`,`Regime de competência obrigatório; escrituração em português e reais.`,`Contas de compensação registram atos que podem virar direitos/obrigações (garantias, avais).`]],
["trap",`Não presuma que todo CPC vale para bancos: vale só o que foi recepcionado.`]]],
["Treino",[["q",`Os pronunciamentos do CPC aplicam-se às instituições do SFN:`,["automaticamente, após aprovação pela CVM.","somente quando recepcionados pelo CMN ou BCB.","apenas às cooperativas.","nunca.","apenas para fins fiscais."],1,`É preciso norma do CMN/BCB.`]]]],
sum:{k:[`COSIF: Circular 1.273/1987.`,`<mark>CPC só com recepção do CMN/BCB.</mark>`,`Competência obrigatória.`,`Compensação: garantias e avais.`],f:[],t:[]}},

/* 7 Auditoria */
{intro:`Auditoria independente e comitê de auditoria seguem a <mark>Res. CMN 4.910/2021</mark>, tema de discursiva no exame FGV do BCB.`,
s:[
["Regras",[
["ul",[`Demonstrações das instituições são auditadas por auditor independente registrado na CVM e aprovado no exame de qualificação.`,`<mark>Rodízio</mark> do responsável técnico pela auditoria após prazo máximo previsto na norma.`,`Comitê de auditoria obrigatório para instituições de maior porte; responde ao conselho de administração.`,`Atribuições do comitê: recomendar o auditor, revisar demonstrações, avaliar a efetividade das auditorias e do controle interno.`,`O auditor comunica ao BCB irregularidades relevantes.`]]]],
["Treino",[["q",`Compete ao comitê de auditoria:`,["aprovar as metas comerciais.","recomendar a contratação ou substituição do auditor independente.","fixar a política monetária.","elaborar as demonstrações.","definir a taxa de juros dos empréstimos."],1,`Função típica do comitê.`]]]],
sum:{k:[`Res. CMN 4.910/2021.`,`Auditor registrado na CVM.`,`Rodízio do responsável técnico.`,`Comitê recomenda o auditor e revisa as demonstrações.`],f:[],t:[`Comitê não elabora as demonstrações.`]}},

/* 8 Arrendamento */
{intro:`Desde 2025 o arrendamento segue a Res. CMN 4.975/2021 (CPC 06 R2).`,
s:[
["Pontos-chave",[
["cmp",[["Arrendatário",["Reconhece direito de uso + passivo","Exceções: curto prazo e baixo valor"]],["Arrendador",["Classifica em financeiro ou operacional","Financeiro: recebível; operacional: mantém o bem"]]]],
["p",`Modalidades da Lei 6.099/1974: leasing financeiro e operacional.`]]],
["Treino",[["q",`Para o arrendatário, o CPC 06 (R2) exige, em regra:`,["registro só como despesa.","reconhecimento de ativo de direito de uso e passivo.","ativação pelo valor residual.","nenhum registro.","divulgação apenas."],1,`Modelo único para o arrendatário.`]]]],
sum:{k:[`Arrendatário: direito de uso + passivo.`,`Arrendador: financeiro x operacional.`,`Vigência 2025.`],f:[],t:[]}},

/* 9 Consórcio */
{intro:`Tema de nicho: 2024 teve 1 item de consórcio. A liquidação extrajudicial apareceu no item sobre intangível.`,
s:[
["Pontos-chave",[
["ul",[`Consórcio: Lei 11.795/2008; o grupo é autônomo, com patrimônio separado da administradora.`,`Recursos não procurados de grupos encerrados seguem regras de prazo e destinação próprias.`,`Liquidação extrajudicial: Lei 6.024/1974; decretada pelo BCB; continuidade operacional não se presume, e ativos passam a ser avaliados pelo valor de realização.`]]]],
["Treino",[["q",`Na liquidação extrajudicial, os ativos passam a ser avaliados:`,["pelo custo histórico.","pelo valor de realização.","pelo valor de mercado do grupo controlador.","sempre a zero.","pela tabela AA a H."],1,`Sem continuidade, vale o valor de realização.`]]]],
sum:{k:[`Consórcio: Lei 11.795; grupo autônomo.`,`Liquidação: Lei 6.024; valor de realização.`],f:[],t:[]}}
];
