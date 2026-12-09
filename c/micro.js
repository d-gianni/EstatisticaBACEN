C.micro=[
/* 0 Estruturas de mercado */
{intro:`Monopólio caiu em todas as provas FGV analisadas e ficou de fora em 2024. É a maior aposta de Micro: <mark>RMg = CMg</mark>, <mark>markup</mark>, <mark>peso morto</mark> e <mark>discriminação de preços</mark>.`,
s:[
["Monopólio",[
["svg",`<svg viewBox="0 0 480 300"><line class="ax" x1="50" y1="20" x2="50" y2="270"/><line class="ax" x1="50" y1="270" x2="460" y2="270"/><path class="c1" d="M60 40 L440 250"/><path class="c1" d="M60 40 L250 250" opacity=".55"/><path class="c2" d="M80 230 C160 210 260 150 420 60"/><polygon class="fl1" points="196,115 285,163 196,170"/><line class="c3" x1="196" y1="115" x2="196" y2="270"/><line class="c3" x1="50" y1="115" x2="196" y2="115"/><text x="410" y="240">D</text><text x="226" y="245">RMg</text><text x="415" y="58">CMg</text><text x="58" y="110" class="m">Pm</text><text x="186" y="288" class="m">Qm</text><text x="220" y="150" class="m">peso morto</text></svg>`,`O monopolista produz onde RMg = CMg e cobra o preço da demanda nessa quantidade.`],
["f",`(P − CMg)/P = 1/|ε|   →   P = CMg / (1 − 1/|ε|)`,`Índice de Lerner. O monopolista opera sempre na parte elástica da demanda (|ε| > 1).`],
["hot",`<mark>Monopólio não tem curva de oferta</mark>. Com demanda linear P = a − bQ, a RMg = a − 2bQ (o dobro da inclinação).`]]],
["Discriminação de preços",[
["tb",["Grau","Como","Excedente do consumidor"],[["1º (perfeita)","Cada um paga sua disposição máxima","<mark>Zero; sem peso morto</mark>"],["2º","Preço por quantidade (pacotes, tarifas em blocos)","Parcial"],["3º","Mercados separados; <mark>preço maior onde a demanda é menos elástica</mark>","Parcial"]]]]],
["Oligopólio e concentração",[
["tb",["Modelo","Variável","Resultado"],[["Cournot","Quantidade, simultâneo","Entre monopólio e concorrência"],["Bertrand (bens iguais)","Preço","<mark>P = CMg</mark> mesmo com 2 firmas"],["Stackelberg","Quantidade, líder move antes","Líder produz mais e lucra mais"],["Sweezy","Demanda quebrada","Rigidez de preços"],["Cartel","Conluio","Instável: incentivo a trapacear"]]],
["f",`HHI = Σ (participação em %)²`,`Vai até 10.000. No Guia do Cade, acima de 2.500 o mercado é altamente concentrado. As diretrizes dos EUA de 2023 baixaram esse limite para 1.800.`]]],
["Treino",[["q",`Um monopolista enfrenta demanda com elasticidade-preço de −2 e custo marginal constante de R$ 10. O preço que maximiza o lucro é:`,["R$ 10","R$ 15","R$ 20","R$ 5","R$ 30"],2,`P = 10/(1 − 1/2) = 20.`]]]],
sum:{k:[`Monopólio: RMg = CMg; P na demanda.`,`Opera na parte elástica.`,`Lerner = 1/|ε|.`,`Não tem curva de oferta.`,`1º grau: sem peso morto.`,`3º grau: preço maior na demanda menos elástica.`,`Bertrand: P = CMg.`,`HHI > 2.500: altamente concentrado (Cade).`],f:[["Markup","P = CMg/(1 − 1/|ε|)"],["RMg linear","a − 2bQ"],["HHI","Σ sᵢ²"]],t:[`Monopolista não opera na parte inelástica.`]}},

/* 1 Consumidor */
{intro:`Teoria do consumidor está em todas as provas FGV: <mark>Cobb-Douglas</mark>, <mark>efeito renda e substituição</mark> e <mark>Giffen</mark>.`,
s:[
["Escolha ótima",[
["f",`TMS = UMgx/UMgy = Px/Py`,`Tangência entre curva de indiferença e reta orçamentária.`],
["hot",`Com U = xᵃy^b, o consumidor <mark>gasta a fração a/(a+b) da renda em x</mark>: x* = [a/(a+b)]·R/Px.`],
["tb",["Preferências","Utilidade","Demanda"],[["Cobb-Douglas","xᵃyᵇ","Frações fixas da renda"],["Substitutos perfeitos","ax + by","Solução de canto"],["Complementares perfeitos","min(ax, by)","Proporção fixa"],["Quase-linear","v(x) + y","<mark>Sem efeito renda em x</mark>"]]]]],
["Efeito renda e substituição",[
["tb",["Bem","Efeito substituição","Efeito renda","Total (preço cai)"],[["Normal","+","+","Quantidade sobe"],["Inferior","+","−, menor","Sobe"],["Giffen","+","<mark>−, maior que o substituição</mark>","Quantidade cai"]]],
["p",`Equação de Slutsky decompõe o efeito total. <mark>Todo Giffen é inferior; nem todo inferior é Giffen.</mark>`]]],
["Treino",[["q",`Com U = x^0,4 y^0,6, renda de R$ 1.000 e Px = R$ 8, a quantidade ótima de x é:`,["40","50","75","125","80"],1,`0,4 × 1000/8 = 50.`]]]],
sum:{k:[`TMS = Px/Py.`,`Cobb-Douglas: fração a/(a+b) da renda.`,`Substitutos: canto. Complementares: proporção fixa.`,`Quase-linear: sem efeito renda.`,`Giffen: efeito renda supera o substituição.`],f:[["Demanda CD","x = [a/(a+b)]R/Px"]],t:[`Inferior ≠ Giffen.`]}},

/* 2 Jogos */
{intro:`Teoria dos jogos caiu 2 vezes em 2024 (Nash misto e Stackelberg) e em 3 de 4 provas FGV.`,
s:[
["Conceitos",[
["tb",["Conceito","Definição"],[["Estratégia dominante","Melhor resposta a qualquer estratégia do outro"],["Equilíbrio de Nash","Ninguém melhora mudando sozinho"],["Dilema dos prisioneiros","Nash em estratégias dominantes, mas <mark>não Pareto-eficiente</mark>"],["Maximin","Maximiza o pior resultado possível"],["Estratégia mista","Aleatoriza; torna o outro indiferente"]]],
["tb",["","B: confessa","B: nega"],[["A: confessa","−5, −5 (Nash)","0, −10"],["A: nega","−10, 0","−1, −1"]]],
["hot",`Para achar o Nash misto, use a <mark>condição de indiferença</mark>: escolha a probabilidade de um jogador que deixa o outro indiferente entre suas estratégias.`]]],
["Jogos sequenciais e repetidos",[
["ul",[`Indução retroativa: resolva do fim para o começo → equilíbrio perfeito em subjogos.`,`Ameaças não críveis são descartadas.`,`Repetição infinita: cooperação pode ser sustentada (tit-for-tat, gatilho).`,`Repetição finita e conhecida: por indução retroativa, volta ao Nash do jogo único.`]]]],
["Treino",[["q",`No dilema dos prisioneiros jogado uma única vez, o equilíbrio de Nash:`,["é Pareto-eficiente.","é ambos cooperarem.","é ambos confessarem, embora ambos ficassem melhor negando.","não existe.","existe só em estratégias mistas."],2,`Confessar é dominante, mas o resultado é ineficiente.`]]]],
sum:{k:[`Nash: ninguém ganha desviando sozinho.`,`Dilema: Nash ineficiente.`,`Misto: indiferença.`,`Sequencial: indução retroativa.`,`Infinito: cooperação possível.`],f:[],t:[`Jogo pode ter mais de um Nash.`]}},

/* 3 Produção e custos */
{intro:`Produção e custos aparecem com cálculo (Cobb-Douglas na STN e no TJMT).`,
s:[
["Produção",[
["ul",[`Retornos de escala em Q = AKᵃLᵇ: <mark>a + b > 1 crescentes; = 1 constantes; < 1 decrescentes</mark>.`,`Lei dos rendimentos decrescentes: curto prazo, um fator fixo.`,`TMST = PMgL/PMgK = w/r no ótimo.`]]]],
["Custos",[
["svg",`<svg viewBox="0 0 480 280"><line class="ax" x1="50" y1="20" x2="50" y2="250"/><line class="ax" x1="50" y1="250" x2="460" y2="250"/><path class="c2" d="M90 160 C160 220 240 210 420 40"/><path class="c1" d="M80 70 C170 200 280 190 430 110"/><text x="420" y="36">CMg</text><text x="425" y="106">CMe</text><circle cx="270" cy="182" r="5" fill="currentColor"/><text x="250" y="205" class="m">mínimo do CMe</text></svg>`,`<mark>O CMg corta o CMe e o CVMe no ponto mínimo deles.</mark>`],
["tb",["Conceito","Regra"],[["Fechamento no curto prazo","P < mínimo do CVMe"],["Oferta da firma competitiva","CMg acima do mínimo do CVMe"],["Economias de escala","CMe de longo prazo decrescente"],["Economias de escopo","Produzir junto é mais barato que separado"]]]]],
["Treino",[["q",`A função Q = K^0,5 L^0,7 apresenta:`,["retornos constantes de escala.","retornos crescentes de escala.","retornos decrescentes de escala.","rendimentos marginais crescentes em L.","custo médio de longo prazo crescente."],1,`0,5 + 0,7 = 1,2 > 1.`]]]],
sum:{k:[`Soma dos expoentes define retornos de escala.`,`TMST = w/r.`,`CMg corta CMe no mínimo.`,`Fecha se P < CVMe mínimo.`,`Escopo ≠ escala.`],f:[["CMg","dCT/dQ"]],t:[`Retornos de escala (longo prazo) ≠ rendimentos marginais (curto prazo).`]}},

/* 4 Info assimétrica */
{intro:`Caiu 2 vezes em 2024 (sinalização e agente-principal) e em várias provas FGV.`,
s:[
["Os dois problemas",[
["cmp",[["Seleção adversa (antes do contrato)",["Informação oculta","Mercado de limões (Akerlof)","Soluções: <mark>sinalização</mark> (quem sabe mais sinaliza), <mark>screening</mark> (quem sabe menos filtra), garantias, obrigatoriedade"]],["Risco moral (depois do contrato)",["Ação oculta","Segurado relaxa cuidados","Soluções: franquia, coparticipação, monitoramento, incentivos"]]]],
["hot",`<mark>Agente-principal</mark>: o principal não observa o esforço do agente; contratos de incentivo (bônus, participação nos lucros) alinham interesses.`]]],
["Treino",[["q",`Exigir exames médicos antes de contratar um seguro saúde é uma forma de lidar com:`,["risco moral, por screening.","seleção adversa, por screening.","externalidade negativa.","bem público.","risco moral, por coparticipação."],1,`É filtragem antes do contrato.`]]]],
sum:{k:[`Seleção adversa: antes; informação oculta.`,`Risco moral: depois; ação oculta.`,`Sinalização: parte informada; screening: não informada.`,`Franquia combate risco moral.`],f:[],t:[`Inverter antes/depois.`]}},

/* 5 Externalidades */
{intro:`Externalidades e bens públicos caíram em todas as provas FGV analisadas.`,
s:[
["Externalidades",[
["tb",["Tipo","Mercado produz","Correção"],[["Negativa (poluição)","<mark>Demais</mark>","Imposto de Pigou = custo marginal externo"],["Positiva (vacina)","De menos","Subsídio"]]],
["p",`<mark>Teorema de Coase</mark>: com direitos de propriedade bem definidos e custos de transação baixos, a negociação privada leva à eficiência, independentemente de quem detém o direito.`]]],
["Bens públicos",[
["tb",["","Excludível","Não excludível"],[["Rival","Privado","Comum (recurso de uso comum)"],["Não rival","Clube","<mark>Público</mark>"]]],
["p",`Bem público gera <b>carona</b> (free rider). Bem comum gera <b>tragédia dos comuns</b>. Provisão ótima de bem público: soma vertical das disposições a pagar (Samuelson).`]]],
["Treino",[["q",`Um bem não rival e excludível é classificado como:`,["privado","comum","de clube","público puro","meritório"],2,`Ex.: TV por assinatura.`]]]],
sum:{k:[`Negativa: produz demais; Pigou.`,`Coase: negociação resolve sem custo de transação.`,`Público: não rival e não excludível.`,`Clube: não rival, excludível.`,`Comum: rival, não excludível.`],f:[["Samuelson","Σ BMg = CMg"]],t:[`Coase exige baixo custo de transação.`]}},

/* 6 Equilíbrio geral */
{intro:`Em 2024 caíram lei de Walras e 1º teorema do bem-estar; a STN cobrou caixa de Edgeworth.`,
s:[
["Pontos-chave",[
["ul",[`<mark>Lei de Walras</mark>: a soma dos excessos de demanda é zero; se n − 1 mercados estão em equilíbrio, o n-ésimo também está.`,`<mark>1º teorema</mark>: equilíbrio competitivo é Pareto-eficiente.`,`<mark>2º teorema</mark>: qualquer alocação eficiente pode ser alcançada por mercados após redistribuição de dotações.`,`Caixa de Edgeworth: eficiência onde as TMS se igualam (curva de contrato).`,`Pareto-eficiente não significa justo.`]],
["trap",`Os teoremas falham com externalidades, bens públicos, poder de mercado e informação assimétrica.`]]],
["Treino",[["q",`Segundo o Primeiro Teorema do Bem-Estar:`,["toda alocação justa é eficiente.","o equilíbrio competitivo é Pareto-eficiente.","o governo deve fixar preços.","há sempre externalidades.","a eficiência exige monopólio."],1,`Mercados competitivos levam à eficiência de Pareto.`]]]],
sum:{k:[`Walras: soma dos excessos = 0.`,`1º teorema: competitivo → eficiente.`,`2º teorema: eficiente → alcançável com redistribuição.`,`Curva de contrato: TMS iguais.`],f:[],t:[`Eficiência ≠ equidade.`]}},

/* 7 Comportamental */
{intro:`2024 cobrou Kahneman-Tversky e efeito certeza; a FGV cobra utilidade esperada e vieses.`,
s:[
["Risco e utilidade esperada",[
["tb",["Perfil","Utilidade","Equivalente certo"],[["Avesso","Côncava","< valor esperado"],["Neutro","Linear","= valor esperado"],["Amante do risco","Convexa","> valor esperado"]]],
["p",`Prêmio de risco = valor esperado − equivalente certo.`]]],
["Vieses",[
["ul",[`<mark>Teoria do prospecto</mark>: ponto de referência, aversão à perda, avesso ao risco nos ganhos e amante nas perdas.`,`<mark>Efeito certeza</mark>: peso excessivo a resultados certos.`,`Heurísticas: disponibilidade, representatividade, ancoragem.`,`Efeito dotação, contabilidade mental, viés do presente.`]]]],
["Treino",[["q",`Loteria: 50% de R$ 100 e 50% de R$ 0. Com U(x) = √x, o equivalente certo é:`,["R$ 50","R$ 25","R$ 5","R$ 10","R$ 75"],1,`EU = 0,5×10 = 5 → EC = 25.`]]]],
sum:{k:[`Avesso: utilidade côncava, EC < VE.`,`Prêmio de risco = VE − EC.`,`Prospecto: aversão à perda.`,`Efeito certeza, ancoragem, disponibilidade.`],f:[["Prêmio de risco","VE − EC"]],t:[]}}
];
