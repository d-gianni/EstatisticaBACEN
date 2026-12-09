C.fundamentos=[
/* 0 Oferta e demanda */
{intro:`Oferta e demanda são a base de toda prova FGV. Saiba <mark>o que desloca a curva x o que move ao longo dela</mark>, calcular o equilíbrio e os excedentes.`,
s:[
["Deslocar ou mover",[
["cmp",[["Movimento ao longo da curva",["Só o <mark>preço do próprio bem</mark> muda","Muda a quantidade demandada"]],["Deslocamento da curva",["Renda, preços de substitutos e complementares, gostos, expectativas, número de compradores","Muda a demanda"]]]],
["tb",["Choque","Preço","Quantidade"],[["Demanda ↑","↑","↑"],["Demanda ↓","↓","↓"],["Oferta ↑","↓","↑"],["Oferta ↓","↑","↓"]]]]],
["Excedentes e intervenções",[
["svg",`<svg viewBox="0 0 480 280"><line class="ax" x1="50" y1="20" x2="50" y2="250"/><line class="ax" x1="50" y1="250" x2="460" y2="250"/><path class="c1" d="M60 40 L420 240"/><path class="c2" d="M60 240 L420 40"/><polygon class="fl1" points="50,40 240,140 50,140"/><polygon points="50,140 240,140 50,240" fill="#e5484d" opacity=".15"/><text x="70" y="110">EC</text><text x="70" y="180">EP</text><text x="400" y="232">D</text><text x="405" y="38">O</text></svg>`,`Excedente do consumidor acima do preço; do produtor, abaixo.`],
["ul",[`<mark>Preço máximo abaixo do equilíbrio → escassez</mark>.`,`Preço mínimo acima do equilíbrio → excedente de oferta.`,`Imposto: quem tem a curva <mark>mais inelástica paga a maior parte</mark>, independentemente de quem recolhe.`,`Imposto e controles geram peso morto.`]]]],
["Treino",[["q",`Demanda Qd = 100 − 2P e oferta Qs = 20 + 2P. O preço de equilíbrio é:`,["10","20","40","60","30"],1,`100 − 2P = 20 + 2P → P = 20; Q = 60.`]]]],
sum:{k:[`Preço do bem: move ao longo. Outros fatores: deslocam.`,`Preço máximo abaixo do equilíbrio: escassez.`,`Incidência: o lado mais inelástico paga mais.`,`EC acima do preço, EP abaixo.`],f:[["Equilíbrio","Qd = Qs"]],t:[`Quem recolhe o imposto não é quem arca com ele.`]}},

/* 1 Contas nacionais */
{intro:`Contas nacionais caíram 3 vezes em 2024 e no TJMT. Domine as <mark>três óticas</mark> e as <mark>passagens entre agregados</mark>.`,
s:[
["Óticas do PIB",[
["steps",[`<b>Produção</b>soma do valor adicionado`,`<b>Despesa</b>C + I + G + X − M`,`<b>Renda</b>salários + lucros + juros + aluguéis`]],
["tb",["Passagem","Regra"],[["Bruto → Líquido","− depreciação"],["Interno → Nacional","<mark>− renda líquida enviada ao exterior</mark>"],["Preço de mercado → custo de fatores","− impostos indiretos + subsídios"],["Nominal → Real","÷ deflator"]]],
["hot",`Brasil envia mais renda do que recebe, então <mark>PNB < PIB</mark>.`]]],
["Identidades",[
["f",`S − I = (G − T) + (X − M)`,`Poupança privada − investimento = déficit público + saldo externo. Fechada sem governo: S = I.`],
["trap",`PIB não mede bem-estar: ignora lazer, trabalho doméstico, distribuição, meio ambiente e economia informal.`]]],
["Treino",[["q",`PIB a preços de mercado de 1.000, renda líquida enviada ao exterior de 50 e depreciação de 100. O PNL a preços de mercado é:`,["850","950","1.050","900","1.150"],0,`PNB = 1.000 − 50 = 950; PNL = 950 − 100 = 850.`]]]],
sum:{k:[`Produção, despesa, renda.`,`Bruto − depreciação = líquido.`,`Interno − RLEE = nacional.`,`PNB < PIB no Brasil.`,`S − I = (G−T) + (X−M).`],f:[["Despesa","C + I + G + X − M"]],t:[`Interno x nacional.`]}},

/* 2 Moeda */
{intro:`Moeda, agregados e multiplicador: a STN cobrou M1 e transações que criam liquidez.`,
s:[
["Funções e agregados",[
["ul",[`Funções: <mark>meio de troca, unidade de conta, reserva de valor</mark>.`,`M1 = papel-moeda em poder do público + depósitos à vista.`,`M2 = M1 + depósitos de poupança + títulos privados (CDB etc.).`,`M3 = M2 + fundos e compromissadas com títulos federais.`,`M4 = M3 + títulos públicos em poder do público.`]],
["trap",`Saque de dinheiro da conta corrente <b>não</b> altera M1 (só troca depósito por papel-moeda). Depositar na poupança reduz M1, mas não M2.`]]],
["Balancete do BC",[
["tb",["Ativo do BC","Passivo do BC"],[["Reservas internacionais","Base monetária (papel-moeda + reservas)"],["Títulos públicos","Depósitos do Tesouro"],["Redesconto","Compromissadas"]]],
["p",`<mark>Compra de dólares pelo BC aumenta a base</mark>; depósito do Tesouro no BC a reduz.`]]],
["Treino",[["q",`Cria meios de pagamento (M1):`,["saque em caixa eletrônico.","pagamento de dívida com cheque entre clientes do mesmo banco.","concessão de empréstimo por banco comercial creditado em conta corrente.","transferência da conta corrente para a poupança.","troca de cédulas por moedas."],2,`O banco cria depósito à vista ao emprestar.`]]]],
sum:{k:[`Funções: troca, conta, reserva.`,`M1 = PMPP + depósitos à vista.`,`Saque não altera M1.`,`Compra de divisas pelo BC aumenta a base.`],f:[["Base","PME + reservas"]],t:[`Poupança está em M2.`]}},

/* 3 BP */
{intro:`Balanço de pagamentos pelo BPM6. Saiba a estrutura e os sinais.`,
s:[
["Estrutura (BPM6)",[
["steps",[`<b>Transações correntes</b>bens, serviços, renda primária e secundária`,`<b>Conta capital</b>ativos não produzidos, transferências de capital`,`<b>Conta financeira</b>investimento direto, em carteira, derivativos, outros, reservas`]],
["tb",["Item","Exemplo"],[["Renda primária","Juros, lucros, dividendos, salários"],["Renda secundária","Transferências unilaterais, remessas de imigrantes"],["Investimento direto","≥ 10% do capital votante"],["Erros e omissões","Fecha a identidade"]]],
["hot",`<mark>TC + conta capital = conta financeira</mark> (+ erros e omissões). No BPM6, a conta financeira usa o sinal pela ótica dos ativos: aumento de ativos = +.`],
["p",`Déficit em transações correntes = poupança externa positiva.`]]],
["Treino",[["q",`Pagamento de juros da dívida externa brasileira é registrado em:`,["balança comercial.","renda primária.","renda secundária.","conta capital.","investimento direto."],1,`Juros são renda primária.`]]]],
sum:{k:[`TC, capital, financeira.`,`Juros e lucros: renda primária.`,`Remessas: renda secundária.`,`ID: ≥ 10% do votante.`,`Déficit em TC = poupança externa.`],f:[["Identidade","TC + KC = CF + EO"]],t:[`Renda primária x secundária.`]}},

/* 4 Elasticidades */
{intro:`Elasticidades caem com cálculo leve e relação com a receita.`,
s:[
["Tipos",[
["tb",["Elasticidade","Fórmula","Leitura"],[["Preço da demanda","%ΔQ/%ΔP","|ε| > 1 elástica"],["Renda","%ΔQ/%ΔR","< 0 inferior; 0–1 necessário; > 1 superior/luxo"],["Cruzada","%ΔQx/%ΔPy","> 0 substitutos; < 0 complementares"]]],
["hot",`<mark>Demanda elástica: preço ↓ → receita ↑. Inelástica: preço ↑ → receita ↑.</mark> Receita máxima em |ε| = 1.`],
["p",`Demanda mais elástica com muitos substitutos, longo prazo, bem de luxo e peso grande no orçamento.`]]],
["Treino",[["q",`Se a elasticidade-preço da demanda é −0,8 e o preço sobe 10%, a receita total:`,["cai cerca de 8%.","sobe cerca de 2%.","fica igual.","cai cerca de 2%.","sobe 10%."],1,`Q cai 8%, P sobe 10%: receita ≈ +2%.`]]]],
sum:{k:[`Elástica: |ε| > 1.`,`Inelástica: aumentar preço eleva a receita.`,`Renda < 0: inferior.`,`Cruzada > 0: substitutos.`],f:[["Elasticidade-preço","%ΔQ/%ΔP"]],t:[]}},

/* 5 Índices */
{intro:`2024 cobrou índice de preços, base fixa e viés de substituição.`,
s:[
["Laspeyres x Paasche",[
["cmp",[["Laspeyres",["Pesos do período-base","<mark>Superestima</mark> a inflação (viés de substituição)","IPCA é do tipo Laspeyres"]],["Paasche",["Pesos do período atual","Subestima a inflação"]]]],
["f",`Fisher = √(Laspeyres × Paasche)`,`Índice ideal.`],
["p",`IPCA (IBGE): famílias de 1 a 40 salários mínimos; base da meta. INPC: 1 a 5 SM. IGP-M (FGV): 60% IPA + 30% IPC + 10% INCC.`]]],
["Treino",[["q",`O índice de Laspeyres tende a superestimar a inflação porque:`,["usa pesos do período atual.","ignora a substituição dos consumidores para bens relativamente mais baratos.","usa média geométrica.","exclui alimentos.","é calculado pela FGV."],1,`Pesos fixos do período-base.`]]]],
sum:{k:[`Laspeyres: pesos base, superestima.`,`Paasche: pesos atuais.`,`Fisher: média geométrica.`,`IPCA: 1 a 40 SM, meta.`,`IGP-M: 60/30/10.`],f:[],t:[]}},

/* 6 FPP */
{intro:`2024 cobrou duas questões de fronteira de possibilidades de produção.`,
s:[
["Pontos-chave",[
["svg",`<svg viewBox="0 0 480 260"><line class="ax" x1="50" y1="20" x2="50" y2="240"/><line class="ax" x1="50" y1="240" x2="460" y2="240"/><path class="c1" d="M50 50 C250 55 330 150 340 240"/><path class="c3" d="M50 30 C280 35 380 140 400 240"/><circle cx="170" cy="160" r="5" fill="currentColor"/><text x="180" y="170" class="m">ineficiente</text><text x="330" y="80">FPP</text><text x="380" y="140" class="m">após avanço técnico</text></svg>`,`Pontos dentro: desemprego de recursos. Fora: inatingíveis.`],
["ul",[`Curva côncava: <mark>custo de oportunidade crescente</mark>.`,`Avanço tecnológico ou mais recursos deslocam a FPP para fora.`,`Avanço só em um bem desloca só aquele eixo.`]]]],
["Treino",[["q",`A concavidade da FPP reflete:`,["custo de oportunidade constante.","custo de oportunidade crescente.","desemprego.","retornos crescentes de escala.","progresso técnico."],1,`Recursos não são igualmente aptos.`]]]],
sum:{k:[`Na curva: eficiente.`,`Dentro: ociosidade.`,`Côncava: custo crescente.`,`Tecnologia desloca para fora.`],f:[],t:[]}}
];
