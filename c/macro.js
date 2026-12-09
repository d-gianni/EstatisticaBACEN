C.macro=[
/* 0 Câmbio */
{intro:`Câmbio foi o tema mais cobrado de Macroeconomia no BACEN 2024 (4 itens). A banca quer saber se você <mark>distingue câmbio nominal de câmbio real</mark>, se aplica as <mark>paridades (PPC e juros)</mark> e se entende o efeito de uma desvalorização sobre a balança comercial.`,
s:[
["Câmbio nominal e câmbio real",[
["p",`No Brasil, a taxa de câmbio nominal <b>E</b> é cotada como <mark>reais por unidade de moeda estrangeira</mark> (R$/US$). Se E sobe de 5,00 para 5,50, o real <b>se desvalorizou</b> (depreciou).`],
["f",`e = E × P* / P`,`Câmbio real: preço dos bens estrangeiros em termos de bens nacionais. P* = preços externos, P = preços internos.`],
["cmp",[["E ou e sobe (depreciação real)",["Produto nacional fica mais barato lá fora","Exportações sobem, importações caem","Ganho de competitividade"]],["E ou e cai (apreciação real)",["Importados ficam mais baratos","Exportações perdem competitividade","Ajuda a segurar a inflação"]]]],
["trap",`A FGV troca a convenção: em alguns enunciados o câmbio é cotado como US$/R$. Leia a definição antes de concluir se "subiu" significa depreciação ou apreciação.`]]],
["Paridade do poder de compra (PPC)",[
["p",`A <b>PPC absoluta</b> diz que um mesmo bem custa o mesmo em qualquer país, convertido pelo câmbio: <mark>E = P / P*</mark>. Ela implica câmbio real e = 1.`],
["p",`A <b>PPC relativa</b> trabalha com variações: <mark>a moeda do país com mais inflação se deprecia na diferença de inflação</mark>.`],
["f",`ΔE/E ≈ π − π*`,`Ex.: inflação no Brasil de 6% e nos EUA de 2% → o real tende a se depreciar cerca de 4%.`],
["hot",`Limites da PPC caem muito: bens não comercializáveis (serviços), custos de transporte, barreiras comerciais, diferenças de cesta nos índices de preços e o efeito Balassa-Samuelson. A PPC vale melhor no longo prazo.`]]],
["Paridade de juros",[
["p",`Investidores comparam aplicar em reais com aplicar em dólares. Sem oportunidade de arbitragem:`],
["f",`i = i* + (Ef − E)/E + prêmio de risco`,`Paridade descoberta (UIP): usa o câmbio esperado. Paridade coberta (CIP): usa o câmbio futuro contratado hoje, então não tem risco cambial.`],
["tb",["","Paridade coberta","Paridade descoberta"],[["Câmbio usado","Futuro/forward (contratado)","Esperado"],["Risco cambial","Eliminado pelo hedge","Presente"],["Funciona na prática?","Quase sempre (arbitragem)","Falha com frequência (carry trade)"]]],
["hot",`<mark>A paridade coberta é garantida por arbitragem</mark>; a descoberta depende de expectativas e de neutralidade ao risco. Questão clássica de 2024.`]]],
["Marshall-Lerner e curva J",[
["p",`Uma desvalorização melhora a balança comercial <mark>se a soma das elasticidades-preço (em módulo) das exportações e importações for maior que 1</mark>. Essa é a condição de Marshall-Lerner.`],
["svg",`<svg viewBox="0 0 480 260"><line class="ax" x1="40" y1="130" x2="460" y2="130"/><line class="ax" x1="40" y1="20" x2="40" y2="240"/><path class="c1" d="M40 130 L110 130 C140 130 150 215 190 215 C250 215 300 90 450 45"/><line class="c3" x1="110" y1="30" x2="110" y2="235"/><text x="116" y="40">desvalorização</text><text x="196" y="236" class="m">piora no curto prazo</text><text x="330" y="60">melhora depois</text><text x="44" y="16" class="m">saldo comercial</text><text x="420" y="150" class="m">tempo</text></svg>`,`Curva J: no curto prazo as quantidades não reagem (contratos e hábitos), só os preços. O saldo piora antes de melhorar.`],
["trap",`Marshall-Lerner é condição de <b>longo prazo</b>. Afirmar que a desvalorização melhora o saldo "imediatamente" está errado por causa da curva J.`]]],
["Regimes cambiais",[
["tb",["Regime","Como funciona","Política monetária"],[["Fixo","BC compra e vende divisas para manter E","Perde autonomia (com capital livre)"],["Flutuante","Mercado define E","Autônoma; câmbio absorve choques"],["Flutuação suja","Flutua, mas o BC intervém (Brasil)","Autônoma, com intervenções pontuais"],["Bandas","Flutua dentro de limites","Parcial"],["Currency board / dolarização","Base monetária lastreada em divisas","Nenhuma"]]],
["p",`O Brasil adota <mark>câmbio flutuante desde 1999</mark>, com intervenções do BCB via swaps cambiais, leilões de linha e venda à vista. As intervenções buscam reduzir volatilidade, não fixar um nível.`]]],
["Treino",[["q",`Considere que a inflação anual no Brasil é de 7% e nos EUA de 3%. Pela paridade do poder de compra relativa, e mantidas as demais condições, espera-se que:`,["o real se aprecie cerca de 4% frente ao dólar.","o real se deprecie cerca de 4% frente ao dólar.","o câmbio nominal fique estável, pois a PPC vale apenas em nível.","o câmbio real se deprecie 4%.","o diferencial de juros determine a variação, e não a inflação."],1,`Pela PPC relativa, ΔE/E ≈ π − π* = 7% − 3% = 4% de depreciação do real. O câmbio real fica constante sob a PPC.`]]]],
sum:{k:[`E = R$ por moeda estrangeira. <mark>E sobe = real depreciado</mark>.`,`Câmbio real e = E·P*/P mede competitividade.`,`PPC relativa: ΔE/E ≈ π − π*. Vale melhor no longo prazo.`,`Paridade coberta: arbitragem com câmbio futuro, sem risco. Descoberta: câmbio esperado, com risco.`,`Marshall-Lerner: |εX| + |εM| > 1 para desvalorização melhorar o saldo.`,`Curva J: saldo piora antes de melhorar.`,`Brasil: <mark>flutuação suja desde 1999</mark>, intervenção via swaps.`],
f:[["Câmbio real","e = E·P*/P"],["PPC absoluta","E = P/P*"],["PPC relativa","ΔE/E ≈ π − π*"],["Paridade de juros","i ≈ i* + depreciação esperada + risco"]],
t:[`Convenção da cotação (R$/US$ x US$/R$).`,`Marshall-Lerner não vale no curto prazo.`,`A paridade descoberta pode falhar; a coberta é quase sempre válida.`]}},

/* 1 Política monetária */
{intro:`Política monetária é o coração do Banco Central e a FGV cobra seus <mark>instrumentos, objetivos e canais de transmissão</mark>. Em 2024 caíram Selic, multiplicador e emissão de títulos pelo BCB.`,
s:[
["Objetivo e instrumentos",[
["p",`O BCB tem como <mark>objetivo fundamental assegurar a estabilidade de preços</mark> (LC 179/2021, que deu autonomia ao BCB). Sem prejuízo disso, também zela pela estabilidade financeira, suaviza o nível de atividade e fomenta o pleno emprego.`],
["tb",["Instrumento","Expansionista","Contracionista"],[["Operações de mercado aberto (compromissadas)","BC compra títulos e injeta reservas","BC vende títulos e retira reservas"],["Recolhimento compulsório","Reduz alíquota","Aumenta alíquota"],["Redesconto / assistência de liquidez","Taxa menor, prazo maior","Taxa maior"],["Meta da Selic","Corta","Eleva"]]],
["hot",`O instrumento do dia a dia é o <mark>open market</mark>: o BCB faz operações compromissadas para manter a Selic efetiva perto da meta definida pelo Copom. O BCB não pode emitir títulos próprios desde a LRF (2002); usa títulos do Tesouro na carteira.`]]],
["Canais de transmissão",[
["steps",[`<b>Copom</b>sobe a meta da Selic`,`<b>Juros de mercado</b>DI e curva sobem`,`<b>Crédito e preços de ativos</b>crédito encarece, ações caem`,`<b>Câmbio</b>real tende a se apreciar`,`<b>Demanda e expectativas</b>consumo e investimento caem`,`<b>Inflação</b>desacelera com defasagem`]],
["p",`Canais principais: <mark>juros, crédito, preços de ativos, câmbio e expectativas</mark>. A política age com <b>defasagens longas e variáveis</b>, por isso o BCB olha o horizonte relevante (cerca de 18 meses).`]]],
["Moeda e multiplicador",[
["f",`M1 = m × B,  m = 1 / [c + r(1 − c)]`,`c = papel-moeda em poder do público / M1; r = reservas bancárias / depósitos à vista. Quanto maiores c e r, menor o multiplicador.`],
["p",`A base monetária B = papel-moeda emitido + reservas bancárias. <mark>Compra de divisas, compra de títulos e redesconto expandem a base</mark>; venda de títulos e recolhimentos a contraem.`],
["trap",`Aumentar o compulsório <b>não</b> altera a base no instante em que é decidido; ele reduz o multiplicador. Também cuidado: depósito a prazo não entra em M1.`]]],
["Políticas não convencionais",[
["ul",[`<b>Quantitative easing</b>: compra de títulos longos e ativos privados quando os juros chegam perto de zero.`,`<b>Forward guidance</b>: comunicação sobre a trajetória futura dos juros.`,`<b>Operações de liquidez</b> de emergência, como as linhas especiais de 2020.`,`A EC 106/2020 permitiu ao BCB comprar títulos no mercado secundário durante a pandemia.`]]]],
["Treino",[["q",`Sobre a condução da política monetária no Brasil, assinale a afirmativa correta.`,["O BCB emite títulos próprios para enxugar liquidez.","A elevação do compulsório aumenta o multiplicador monetário.","O Copom fixa a meta da Selic e o BCB usa operações compromissadas para mantê-la.","A política monetária afeta a inflação no mesmo trimestre da decisão.","A estabilidade financeira é o objetivo fundamental do BCB."],2,`O Copom define a meta, e a mesa de operações usa compromissadas com títulos do Tesouro. O BCB não emite títulos desde 2002 e o objetivo fundamental é a estabilidade de preços.`]]]],
sum:{k:[`Objetivo fundamental: <mark>estabilidade de preços</mark> (LC 179/2021).`,`Instrumentos: open market, compulsório, redesconto.`,`Copom fixa a meta da Selic; compromissadas a mantêm.`,`BCB não emite títulos próprios desde a LRF.`,`Canais: juros, crédito, ativos, câmbio, expectativas.`,`m = 1/[c + r(1−c)]: c e r maiores reduzem m.`,`Não convencionais: QE, forward guidance.`],
f:[["Multiplicador","m = 1/[c + r(1−c)]"],["Oferta de moeda","M1 = m·B"],["Base","B = papel-moeda emitido + reservas"]],
t:[`Compulsório mexe no multiplicador, não na base.`,`Defasagem longa: efeito não é imediato.`,`Depósito a prazo fica fora de M1.`]}},

/* 2 IS-LM-BP */
{intro:`O modelo IS-LM-BP (Mundell-Fleming) mostra o que acontece com política fiscal e monetária numa economia aberta. A pergunta típica é: <mark>com câmbio fixo ou flutuante e capital livre, qual política funciona?</mark>`,
s:[
["As três curvas",[
["svg",`<svg viewBox="0 0 480 300"><line class="ax" x1="50" y1="20" x2="50" y2="270"/><line class="ax" x1="50" y1="270" x2="460" y2="270"/><path class="c1" d="M90 50 L420 240"/><path class="c2" d="M90 240 L420 50"/><line class="c3" x1="50" y1="145" x2="460" y2="145"/><text x="420" y="262">IS</text><text x="424" y="50">LM</text><text x="380" y="138" class="m">BP (capital livre)</text><text x="56" y="20" class="m">juros i</text><text x="430" y="290" class="m">renda Y</text></svg>`,`Com mobilidade perfeita de capital, a BP é horizontal em i = i*.`],
["tb",["Curva","Equilíbrio de","Inclinação"],[["IS","Bens: Y = C + I + G + NX","Negativa"],["LM","Moeda: M/P = L(Y, i)","Positiva"],["BP","Balanço de pagamentos","Horizontal (capital perfeito), positiva (imperfeito), vertical (sem mobilidade)"]]]]],
["Resultados com mobilidade perfeita de capital",[
["tb",["","Câmbio flutuante","Câmbio fixo"],[["Política monetária","<mark>Muito eficaz</mark>: juros caem, câmbio deprecia, NX e Y sobem","<mark>Ineficaz</mark>: BC precisa defender o câmbio e desfaz a expansão"],["Política fiscal","<mark>Ineficaz</mark>: juros sobem, câmbio aprecia, NX cai e anula o G","<mark>Muito eficaz</mark>: BC expande moeda para segurar o câmbio"]]],
["hot",`Decore a "cruz": <b>flutuante → monetária</b>; <b>fixo → fiscal</b>. Foi a base dos itens de 2024 e cai também na FGV (Senado 2022).`]]],
["Trindade impossível",[
["steps",[`<b>Câmbio fixo</b>`,`<b>Livre mobilidade de capital</b>`,`<b>Política monetária autônoma</b>`]],
["p",`<mark>Só é possível escolher duas das três</mark>. O Brasil escolheu capital livre e política monetária autônoma, abrindo mão do câmbio fixo.`],
["trap",`Com mobilidade <b>imperfeita</b>, os resultados ficam intermediários. A FGV pergunta casos em que a BP é mais inclinada que a LM: aí a fiscal expansionista gera déficit, não superávit.`]]],
["Treino",[["q",`Numa pequena economia aberta, com perfeita mobilidade de capitais e câmbio flutuante, uma expansão fiscal tende a:`,["elevar a renda de forma permanente.","reduzir os juros domésticos.","apreciar a moeda nacional e reduzir as exportações líquidas, sem efeito sobre a renda.","depreciar a moeda e ampliar as exportações.","forçar o BC a expandir a base monetária."],2,`A pressão nos juros atrai capital, aprecia o câmbio e reduz NX até anular o estímulo. Y volta ao nível inicial.`]]]],
sum:{k:[`IS (bens), LM (moeda), BP (setor externo).`,`Capital perfeito: BP horizontal em i = i*.`,`<mark>Flutuante: monetária funciona, fiscal não.</mark>`,`<mark>Fixo: fiscal funciona, monetária não.</mark>`,`Trindade impossível: escolha 2 de 3.`,`Mobilidade imperfeita: resultados intermediários.`],
f:[["IS","Y = C + I(i) + G + NX(e)"],["LM","M/P = L(Y, i)"],["BP perfeita","i = i*"]],
t:[`Inverter fixo/flutuante.`,`Esquecer que, no fixo, o BC perde a política monetária.`]}},

/* 3 Phillips */
{intro:`A curva de Phillips liga inflação e desemprego, e o regime de metas organiza a política do BCB. <mark>Phillips de longo prazo vertical</mark> e <mark>metas de inflação</mark> são temas de V/F na FGV.`,
s:[
["Curva de Phillips aumentada por expectativas",[
["f",`π = πᵉ − β(u − uₙ) + choque de oferta`,`u − uₙ é o desemprego cíclico. Se u = uₙ, a inflação é igual à esperada.`],
["svg",`<svg viewBox="0 0 480 280"><line class="ax" x1="50" y1="20" x2="50" y2="250"/><line class="ax" x1="50" y1="250" x2="460" y2="250"/><path class="c1" d="M90 40 C160 160 260 210 430 230"/><path class="c1" d="M90 90 C160 190 260 225 430 240" opacity=".45"/><line class="c2" x1="240" y1="25" x2="240" y2="250"/><text x="246" y="40">longo prazo (vertical)</text><text x="380" y="215">curto prazo</text><text x="230" y="268" class="m">uₙ</text><text x="56" y="20" class="m">inflação</text><text x="400" y="272" class="m">desemprego</text></svg>`,`No curto prazo há trade-off; no longo prazo a curva é vertical na taxa natural.`],
["hot",`<mark>No longo prazo não há trade-off</mark>: tentar manter u abaixo de uₙ só acelera a inflação (NAIRU). Item clássico de 2024.`]]],
["Expectativas",[
["cmp",[["Adaptativas (Friedman)",["πᵉ = inflação passada","Trade-off temporário","Desinflação com custo"]],["Racionais (Lucas, Sargent)",["Usam toda a informação","Política antecipada não afeta Y","Desinflação crível pode ser indolor"]]]],
["p",`Taxa de sacrifício: quanto de produto se perde para reduzir 1 ponto de inflação. <mark>Credibilidade reduz a taxa de sacrifício.</mark>`]]],
["Regime de metas e regra de Taylor",[
["ul",[`O CMN fixa a meta; desde 2025 a <mark>meta é contínua</mark>, de 3% com tolerância de 1,5 p.p., medida pelo IPCA acumulado em 12 meses.`,`Descumprimento: inflação fora da banda por 6 meses seguidos; o BCB explica em nota e carta ao Ministro da Fazenda.`,`O Copom se reúne 8 vezes ao ano.`]],
["f",`i = r* + π + 0,5(π − π*) + 0,5(hiato do produto)`,`Regra de Taylor: o juro nominal sobe mais que 1 para 1 com a inflação (princípio de Taylor).`],
["trap",`A FGV troca "meta" por "teto": a meta é 3%, e 4,5% é só o limite superior da tolerância.`]]],
["Treino",[["q",`Segundo a curva de Phillips aumentada por expectativas, é correto afirmar que:`,["há trade-off permanente entre inflação e desemprego.","no longo prazo a curva é vertical na taxa natural de desemprego.","choques de oferta deslocam a curva para baixo e reduzem a inflação.","expectativas racionais tornam a política antecipada mais potente.","a taxa de sacrifício independe da credibilidade."],1,`Com expectativas que se ajustam, o desemprego volta à taxa natural, e a curva de longo prazo é vertical.`]]]],
sum:{k:[`π = πᵉ − β(u − uₙ) + choque.`,`<mark>Longo prazo: Phillips vertical</mark>, sem trade-off.`,`Adaptativas: trade-off temporário. Racionais: política antecipada é neutra.`,`Credibilidade reduz a taxa de sacrifício.`,`Meta contínua de 3% ± 1,5 p.p. (IPCA 12 meses).`,`Taylor: juros reagem mais que 1 para 1 à inflação.`],
f:[["Phillips","π = πᵉ − β(u − uₙ) + ε"],["Taylor","i = r* + π + 0,5(π−π*) + 0,5·hiato"],["Okun","(Y−Y*)/Y* ≈ −γ(u − uₙ)"]],
t:[`Meta é 3%, não 4,5%.`,`Choque de oferta adverso eleva a inflação e o desemprego.`]}},

/* 4 RBC e neokeynesianos */
{intro:`Em 2024 caíram 4 itens sobre <mark>ciclos reais (novos clássicos)</mark> e <mark>novos keynesianos</mark>. A FGV também cobrou ciclos reais na CVM e no Senado.`,
s:[
["Duas visões do ciclo",[
["cmp",[["Ciclos reais (RBC)",["Choques de <mark>produtividade</mark> causam o ciclo","Preços e salários flexíveis","Mercados sempre em equilíbrio","Moeda neutra; política de estabilização desnecessária","Flutuações são respostas ótimas"]],["Novos keynesianos",["Choques de demanda importam","<mark>Rigidez de preços e salários</mark> com microfundamentos","Desemprego involuntário possível","Moeda não neutra no curto prazo","Política de estabilização útil"]]]],
["hot",`Num choque tecnológico positivo no RBC, a produtividade marginal do trabalho sobe, salário real sobe, as pessoas trabalham mais (<mark>substituição intertemporal do trabalho</mark>) e o produto aumenta.`]]],
["Fontes de rigidez novo-keynesiana",[
["tb",["Modelo","Ideia"],[["Custo de menu","Mudar preço custa; pequenos custos geram grande rigidez agregada"],["Salário de eficiência","Firma paga acima do equilíbrio para elevar produtividade; gera desemprego"],["Insider-outsider","Empregados negociam salários altos; desempregados ficam de fora"],["Histerese","Desemprego alto hoje eleva a taxa natural futura"],["Contratos escalonados (Taylor, Calvo)","Preços não mudam todos ao mesmo tempo"]]],
["trap",`Críticas ao RBC: dificuldade em explicar recessões como "regresso tecnológico" e a elasticidade de oferta de trabalho exigida é maior que a observada.`]]],
["Treino",[["q",`Na teoria dos ciclos reais de negócios, uma recessão é explicada principalmente por:`,["queda da demanda agregada por pessimismo dos empresários.","rigidez de salários nominais.","choque negativo de produtividade.","contração monetária não antecipada.","falhas de coordenação."],2,`No RBC os ciclos vêm de choques reais, sobretudo de produtividade (resíduo de Solow).`]]]],
sum:{k:[`RBC: choques de produtividade, preços flexíveis, moeda neutra.`,`Choque tecnológico positivo: salário real, emprego e produto sobem.`,`Novos keynesianos: rigidez com microfundamentos.`,`Custo de menu, salário de eficiência, insider-outsider, histerese.`,`Para neokeynesianos, política de estabilização é útil.`],f:[],t:[`No RBC o desemprego é voluntário.`,`Histerese é dos keynesianos, não do RBC.`]}},

/* 5 Déficit e dívida */
{intro:`A FGV adora necessidades de financiamento do setor público (NFSP). Em 2024 o Cebraspe cobrou a <mark>dívida bruta do governo geral</mark> e as <mark>operações compromissadas</mark>.`,
s:[
["Conceitos de resultado",[
["steps",[`<b>Primário</b>receitas − despesas não financeiras`,`<b>Operacional</b>primário + juros reais`,`<b>Nominal</b>primário + juros nominais`]],
["f",`Nominal = Operacional + correção monetária da dívida`,`Medido "abaixo da linha" pelo BCB: variação da dívida líquida.`],
["hot",`<mark>Acima da linha</mark> = fluxos de receita e despesa (Tesouro). <mark>Abaixo da linha</mark> = variação do endividamento (BCB). As NFSP oficiais são abaixo da linha.`]]],
["Dívida bruta e líquida",[
["tb",["Indicador","O que inclui","Ponto de atenção"],[["DLSP","Dívida líquida do setor público, inclui BCB e estatais","Desconta reservas internacionais"],["DBGG","Dívida bruta do governo geral","Inclui as compromissadas do BCB"]]],
["p",`Por isso, quando o BCB faz compromissadas para enxugar liquidez, a <mark>DBGG sobe</mark>, mesmo sem novo gasto do governo.`]]],
["Sustentabilidade e equivalência ricardiana",[
["f",`Δb = (r − g)·b − s`,`b = dívida/PIB, r = juro real, g = crescimento real, s = superávit primário/PIB. Se r > g, é preciso superávit para estabilizar b.`],
["p",`<b>Equivalência ricardiana</b>: financiar gasto com dívida ou impostos dá no mesmo, porque as famílias poupam hoje para pagar impostos futuros. Falha com restrição de crédito, miopia, horizontes finitos e impostos distorcivos.`],
["trap",`Senhoriagem é receita do governo pela emissão de moeda; imposto inflacionário é a perda do poder de compra de quem retém moeda. Não são sinônimos exatos.`]]],
["Treino",[["q",`Se a taxa real de juros supera o crescimento real do PIB e o governo tem déficit primário, então:`,["a relação dívida/PIB cai.","a relação dívida/PIB permanece estável.","a relação dívida/PIB tende a crescer.","o resultado operacional é necessariamente superavitário.","a equivalência ricardiana garante sustentabilidade."],2,`Com r > g e s < 0, os dois termos de Δb = (r − g)b − s são positivos.`]]]],
sum:{k:[`Primário, operacional, nominal: diferem pelos juros.`,`Abaixo da linha (BCB) = variação da dívida.`,`<mark>Compromissadas entram na DBGG.</mark>`,`DLSP desconta reservas.`,`Δb = (r − g)b − s.`,`Equivalência ricardiana e suas exceções.`],f:[["Dinâmica","Δb = (r − g)b − s"],["Nominal","Primário + juros nominais"]],t:[`Operacional usa juros reais.`,`Acima x abaixo da linha.`]}},

/* 6 Keynesiano */
{intro:`O modelo keynesiano simples e o multiplicador são a base do IS-LM. A FGV cobra <mark>o cálculo do multiplicador</mark> com impostos e importações.`,
s:[
["Demanda agregada e multiplicador",[
["f",`Y = C + I + G + X − M,   C = C₀ + c(Y − T)`,`c = propensão marginal a consumir.`],
["tb",["Caso","Multiplicador de gastos"],[["Economia fechada, imposto fixo","1/(1 − c)"],["Imposto proporcional t","1/[1 − c(1 − t)]"],["Aberta com importação m","1/[1 − c(1 − t) + m]"],["Multiplicador de transferências/impostos","c/(1 − c) (impostos com sinal negativo)"]]],
["hot",`<mark>Teorema do orçamento equilibrado</mark>: aumentar G e T no mesmo valor eleva Y nesse mesmo valor (multiplicador = 1), no caso de imposto fixo.`]]],
["Inclinação da IS e da LM",[
["ul",[`IS mais horizontal quando o investimento é muito sensível ao juro e o multiplicador é alto.`,`LM horizontal na <mark>armadilha da liquidez</mark>: política monetária ineficaz, fiscal plena.`,`LM vertical (caso clássico): fiscal ineficaz por crowding out total.`]]]],
["Treino",[["q",`Com propensão marginal a consumir de 0,8, imposto proporcional de 25% e sem comércio exterior, o multiplicador dos gastos do governo é:`,["5","2,5","4","1,25","2"],1,`1/[1 − 0,8(1 − 0,25)] = 1/(1 − 0,6) = 2,5.`]]]],
sum:{k:[`Multiplicador simples 1/(1 − c).`,`Com t: 1/[1 − c(1−t)]. Com m: soma m no denominador.`,`Orçamento equilibrado: multiplicador 1.`,`Armadilha da liquidez: LM horizontal.`,`Caso clássico: LM vertical.`],f:[["Multiplicador","1/[1 − c(1−t) + m]"]],t:[`Multiplicador de impostos é negativo e menor que o de gastos.`]}},

/* 7 Crescimento */
{intro:`Crescimento cai cerca de uma vez por prova, com cálculo. Em 2024 o tema foi Solow com crescimento populacional; a FGV cobrou Harrod-Domar na STN.`,
s:[
["Modelo de Solow",[
["f",`Δk = s·f(k) − (n + δ)k`,`No estado estacionário s·f(k*) = (n + δ)k*.`],
["svg",`<svg viewBox="0 0 480 280"><line class="ax" x1="50" y1="20" x2="50" y2="250"/><line class="ax" x1="50" y1="250" x2="460" y2="250"/><path class="c1" d="M50 250 C120 120 250 80 450 60"/><path class="c1" d="M50 250 C120 180 250 150 450 135" opacity=".6"/><line class="c2" x1="50" y1="250" x2="450" y2="70"/><line class="c3" x1="300" y1="250" x2="300" y2="138"/><text x="410" y="52">f(k)</text><text x="410" y="128">s·f(k)</text><text x="400" y="92">(n+δ)k</text><text x="292" y="268" class="m">k*</text></svg>`,`O estado estacionário está onde o investimento s·f(k) cobre a depreciação mais o crescimento populacional.`],
["hot",`<mark>No estado estacionário, o produto por trabalhador não cresce</mark>; só o progresso tecnológico gera crescimento sustentado da renda per capita. Mais poupança eleva o nível, não a taxa de longo prazo.`],
["p",`Regra de ouro: o capital que maximiza o consumo satisfaz f'(k) = n + δ.`]]],
["Harrod-Domar e crescimento endógeno",[
["f",`g = s / v`,`Harrod-Domar: v = relação capital/produto. Ex.: s = 20%, v = 4 → g = 5%.`],
["p",`Modelos endógenos (Romer, Lucas, Schumpeter): capital humano, P&D e inovação geram retornos não decrescentes, e a política pode alterar a taxa de crescimento de longo prazo.`]]],
["Treino",[["q",`No modelo de Solow sem progresso técnico, um aumento da taxa de crescimento populacional leva a:`,["maior capital por trabalhador no estado estacionário.","menor produto por trabalhador no estado estacionário.","maior taxa de crescimento do produto per capita no longo prazo.","nenhuma mudança no estado estacionário.","aumento da poupança por trabalhador."],1,`A reta (n + δ)k fica mais inclinada e k* cai, reduzindo y*.`]]]],
sum:{k:[`Solow: s·f(k*) = (n + δ)k*.`,`Mais poupança: nível maior, não taxa.`,`n maior: k* e y* menores.`,`Regra de ouro: f'(k) = n + δ.`,`Harrod-Domar: g = s/v.`,`Endógeno: política pode mudar a taxa de longo prazo.`],f:[["Solow","Δk = sf(k) − (n+δ)k"],["Harrod-Domar","g = s/v"]],t:[`Crescimento sustentado só por tecnologia no Solow.`]}},

/* 8 Macroprudencial */
{intro:`A política macroprudencial cuida do <mark>risco sistêmico</mark>. Em 2024 caiu requerimento de capital para risco operacional (Basileia).`,
s:[
["Micro x macroprudencial",[
["cmp",[["Microprudencial",["Foco na instituição individual","Evita a quebra de um banco","Índices de capital e liquidez por banco"]],["Macroprudencial",["Foco no sistema","Risco sistêmico, contágio, prociclicidade","Colchão contracíclico, LTV, limites setoriais"]]]],
["p",`No Brasil, o Comitê de Estabilidade Financeira (Comef) do BCB conduz a política macroprudencial e publica o Relatório de Estabilidade Financeira.`]]],
["Basileia III no essencial",[
["tb",["Item","Requisito"],[["Capital principal mínimo","4,5% dos RWA"],["Nível I","6%"],["Capital total (PR)","8%"],["Colchão de conservação","2,5%"],["Colchão contracíclico","0 a 2,5%"],["Colchão sistêmico (D-SIB)","até 2%"],["LCR","≥ 100%: ativos líquidos cobrem 30 dias de estresse"],["NSFR","≥ 100%: funding estável de 1 ano"]]],
["hot",`<mark>RWA = risco de crédito + mercado + operacional</mark>. O risco operacional usa abordagens padronizadas a partir do resultado do banco. Segmentação S1 a S5: o S5 tem regime simplificado (RWAS5, PRS5).`]]],
["Treino",[["q",`É instrumento tipicamente macroprudencial:`,["meta da taxa Selic.","colchão de capital contracíclico.","redesconto de liquidez.","câmbio flutuante.","IOF sobre câmbio para arrecadação."],1,`O colchão contracíclico é acumulado na fase de expansão do crédito para ser liberado na crise.`]]]],
sum:{k:[`Macro = risco sistêmico; micro = banco individual.`,`Comef conduz a política no BCB.`,`Capital principal 4,5%, Nível I 6%, PR 8% dos RWA.`,`Colchões: conservação, contracíclico, sistêmico.`,`LCR (30 dias) e NSFR (1 ano).`,`RWA: crédito + mercado + operacional.`],f:[["Índice de Basileia","PR / RWA ≥ 8% + colchões"]],t:[`LCR é curto prazo; NSFR é estrutural.`]}},

/* 9 Clássico */
{intro:`O modelo clássico é a base de comparação. Raramente cai sozinho (em 2024 apareceu num item junto com câmbio flutuante e teoria quantitativa), mas é usado como alternativa errada em questões de keynesianos.`,
s:[
["Hipóteses e resultados",[
["ul",[`<mark>Lei de Say</mark>: a oferta cria sua própria demanda.`,`Preços e salários flexíveis; pleno emprego.`,`<mark>Dicotomia clássica</mark>: variáveis reais independem das nominais. Moeda é neutra.`,`Teoria quantitativa: MV = PY. Com V e Y fixos, mais moeda só gera inflação.`,`Juros reais equilibram poupança e investimento (fundos emprestáveis).`]],
["f",`MV = PY`,`Em taxas: %ΔM + %ΔV = %ΔP + %ΔY.`],
["trap",`No clássico, a oferta agregada é vertical: política fiscal só desloca a composição da demanda (crowding out total).`]]],
["Treino",[["q",`Na teoria quantitativa da moeda, com velocidade constante e produto crescendo 2% ao ano, se a oferta de moeda cresce 6%, a inflação será de aproximadamente:`,["2%","4%","6%","8%","3%"],1,`%ΔP = %ΔM + %ΔV − %ΔY = 6 + 0 − 2 = 4%.`]]]],
sum:{k:[`Lei de Say e pleno emprego.`,`Dicotomia clássica: moeda neutra.`,`MV = PY.`,`Oferta agregada vertical; crowding out total.`],f:[["TQM","%ΔM + %ΔV = %ΔP + %ΔY"]],t:[`Fiscal não muda Y no clássico.`]}}
];
