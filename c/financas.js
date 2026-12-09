C.financas=[
/* 0 Carteiras */
{intro:`Teoria de carteiras é o bloco mais provável de Finanças. Em 2024 caíram <mark>risco sistemático x diversificável</mark>, <mark>APT</mark> e <mark>APT x CAPM</mark>; a FGV cobrou Markowitz e CAPM na CVM e na STN.`,
s:[
["Risco e diversificação",[
["f",`σₚ² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρσ₁σ₂`,`Quanto menor a correlação ρ, maior o ganho de diversificação. Com ρ = −1 é possível risco zero.`],
["svg",`<svg viewBox="0 0 480 260"><line class="ax" x1="50" y1="20" x2="50" y2="230"/><line class="ax" x1="50" y1="230" x2="460" y2="230"/><path class="c1" d="M80 60 C160 130 260 175 440 190"/><line class="c3" x1="60" y1="190" x2="460" y2="190"/><text x="300" y="180" class="m">risco sistemático (não diversificável)</text><text x="90" y="55">risco total</text><text x="56" y="18" class="m">risco da carteira</text><text x="340" y="250" class="m">número de ativos</text></svg>`,`A diversificação elimina o risco específico, mas não o de mercado.`],
["hot",`<mark>Só o risco sistemático é remunerado</mark>, porque o específico pode ser eliminado de graça pela diversificação. Por isso o CAPM usa beta, não desvio-padrão.`]]],
["Markowitz e fronteira eficiente",[
["ul",[`Fronteira eficiente: carteiras com maior retorno para cada nível de risco.`,`Com ativo livre de risco, a melhor combinação é a <mark>linha do mercado de capitais (CML)</mark>, tangente à fronteira na carteira de mercado.`,`<mark>Separação de Tobin</mark>: todos escolhem a mesma carteira de risco; só muda a proporção com o ativo livre de risco, conforme a aversão ao risco.`,`Índice de Sharpe = (Rp − Rf)/σp: inclinação da CML.`]]]],
["CAPM e APT",[
["f",`E(Rᵢ) = Rf + βᵢ [E(Rm) − Rf],   βᵢ = Cov(Rᵢ, Rm) / Var(Rm)`,`Linha do mercado de títulos (SML). Ex.: Rf = 10%, prêmio de mercado 6%, β = 1,5 → 19%.`],
["cmp",[["CAPM",["Um fator: carteira de mercado","Equilíbrio com investidores de média-variância","Exige carteira de mercado observável"]],["APT (Ross)",["Vários fatores macroeconômicos","Baseado em <mark>ausência de arbitragem</mark>","Não diz quais são os fatores"]]]],
["trap",`Ativo acima da SML está <b>subavaliado</b> (retorno esperado maior que o exigido). Alfa de Jensen positivo = desempenho acima do previsto pelo CAPM.`]]],
["Treino",[["q",`Uma ação tem beta de 1,2. A taxa livre de risco é 8% e o retorno esperado do mercado, 13%. Pelo CAPM, o retorno exigido é:`,["13,0%","14,0%","15,6%","14,6%","9,6%"],1,`8% + 1,2 × (13% − 8%) = 8% + 6% = 14%.`]]]],
sum:{k:[`Diversificação elimina risco específico, não o sistemático.`,`<mark>Só o risco sistemático é remunerado.</mark>`,`CML tangente na carteira de mercado; Sharpe é a inclinação.`,`Separação de Tobin.`,`CAPM: E(R) = Rf + β(Rm − Rf).`,`APT: vários fatores, ausência de arbitragem.`],
f:[["CAPM","E(Ri) = Rf + β(E(Rm) − Rf)"],["Beta","Cov(Ri,Rm)/Var(Rm)"],["Sharpe","(Rp − Rf)/σp"],["Treynor","(Rp − Rf)/βp"]],t:[`Acima da SML = subavaliado.`,`Sharpe usa σ; Treynor usa β.`]}},

/* 1 Renda fixa */
{intro:`Títulos públicos caíram 3 vezes em 2024 e a STN (FGV) cobrou cada tipo. Saiba <mark>qual título paga o quê</mark> e <mark>como o preço reage aos juros</mark>.`,
s:[
["Os títulos do Tesouro",[
["tb",["Título (nome no Tesouro Direto)","Remuneração","Cupom","Risco de mercado"],[["LTN (Prefixado)","Taxa prefixada, deságio","Não","Alto"],["NTN-F (Prefixado com juros)","Prefixada","Semestral, 10% a.a.","Alto"],["LFT (Selic)","Selic diária","Não","<mark>Quase nulo</mark>"],["NTN-B Principal (IPCA+)","IPCA + taxa real","Não","Alto"],["NTN-B (IPCA+ com juros)","IPCA + taxa real","Semestral","Alto"]]],
["f",`P = 1.000 / (1 + i)^(du/252)`,`Preço da LTN: valor de face de R$ 1.000 descontado pela taxa, base 252 dias úteis.`]]],
["Marcação a mercado",[
["p",`<mark>Juros sobem → preço do título prefixado cai</mark>. Quem vende antes do vencimento pode ter perda; quem leva até o vencimento recebe a taxa contratada.`],
["hot",`Resgate antecipado no Tesouro Prefixado pode dar prejuízo se as taxas subiram desde a compra. Na LFT a marcação é quase neutra porque ela acompanha a Selic.`],
["trap",`NTN-B protege da inflação, mas <b>não</b> do risco de mercado: a taxa real também oscila e o preço também cai quando ela sobe.`]]],
["Treino",[["q",`Um investidor comprou um título prefixado e, depois disso, as taxas de juros de mercado subiram. Se ele vender antes do vencimento:`,["receberá exatamente a taxa contratada.","terá ganho, pois os juros subiram.","poderá ter perda pela marcação a mercado.","terá ganho apenas se o título for LFT.","não haverá efeito, pois o valor de face é fixo."],2,`Com juros maiores, o fluxo futuro é descontado a taxa maior e o preço cai.`]]]],
sum:{k:[`LTN e NTN-F: prefixados. LFT: Selic. NTN-B: IPCA + real.`,`NTN-F e NTN-B pagam cupom semestral.`,`<mark>Juros ↑ → preço ↓</mark>.`,`Até o vencimento, recebe a taxa contratada.`,`LFT tem risco de mercado quase nulo.`],f:[["Preço LTN","1000/(1+i)^(du/252)"]],t:[`NTN-B tem risco de mercado.`,`Base 252 dias úteis.`]}},

/* 2 Derivativos */
{intro:`Derivativos devem subir com a FGV, que cobrou <mark>swap DI x Pré</mark>, <mark>resultado de opções</mark>, futuros de petróleo e delta-gama.`,
s:[
["Contratos",[
["tb",["Derivativo","Obrigação","Ajuste"],[["Termo","Comprar/vender no futuro a preço fixado","Só no vencimento"],["Futuro","Igual ao termo, padronizado em bolsa","<mark>Ajuste diário</mark>, margem"],["Swap","Troca de indexadores sobre um nocional","Diferença entre as pontas"],["Opção","Direito, não obrigação, do titular","Titular paga prêmio"]]]]],
["Opções",[
["svg",`<svg viewBox="0 0 480 240"><line class="ax" x1="40" y1="150" x2="460" y2="150"/><line class="ax" x1="40" y1="20" x2="40" y2="230"/><path class="c1" d="M40 175 L230 175 L440 40"/><path class="c2" d="M40 40 L230 175 L440 175" opacity=".8"/><line class="c3" x1="230" y1="20" x2="230" y2="230"/><text x="236" y="225" class="m">strike K</text><text x="380" y="35">call comprada</text><text x="50" y="35">put comprada</text><text x="380" y="168" class="m">−prêmio</text></svg>`,`Resultado no vencimento para o comprador: perda máxima é o prêmio.`],
["tb",["Posição","Resultado no vencimento"],[["Compra de call","max(S − K, 0) − prêmio"],["Compra de put","max(K − S, 0) − prêmio"],["Venda de call","prêmio − max(S − K, 0): <mark>perda ilimitada</mark>"],["Venda de put","prêmio − max(K − S, 0)"]]],
["ul",[`Paridade put-call: C − P = S − K/(1 + r)^T.`,`Delta: sensibilidade do prêmio ao preço do ativo. Gama: variação do delta.`,`Americana: exercício a qualquer momento. Europeia: só no vencimento.`]]]],
["Futuros e swap",[
["p",`Preço futuro teórico: <mark>F = S(1 + r)^T</mark> (mais custos de carregamento). Contango: F > S. <mark>Backwardation</mark>: F < S.`],
["hot",`Swap DI x Pré: quem fica "ativo em DI e passivo em Pré" ganha se o CDI acumulado superar a taxa pré contratada. A liquidação é pela diferença sobre o nocional.`]]],
["Treino",[["q",`Um investidor vende uma put com strike R$ 50 e recebe prêmio de R$ 3. No vencimento, a ação vale R$ 44. O resultado é:`,["ganho de R$ 3","perda de R$ 6","perda de R$ 3","ganho de R$ 9","perda de R$ 9"],2,`A put é exercida: paga 50 − 44 = 6. Resultado: 3 − 6 = −3.`]]]],
sum:{k:[`Futuro tem ajuste diário; termo não.`,`Opção: titular tem direito, lançador tem obrigação.`,`Venda de call: perda ilimitada.`,`F = S(1+r)^T; backwardation F < S.`,`Swap liquida a diferença sobre o nocional.`,`Delta e gama.`],f:[["Call comprada","max(S−K,0) − prêmio"],["Put comprada","max(K−S,0) − prêmio"],["Paridade put-call","C − P = S − K/(1+r)^T"],["Futuro","F = S(1+r)^T"]],t:[`Comprador de opção perde no máximo o prêmio.`,`Ajuste diário é do futuro.`]}},

/* 3 ETTJ */
{intro:`Em 2024 caíram 3 itens sobre estrutura a termo. A FGV cobrou curva nominal x real. Domine as <mark>três teorias</mark> e o formato da curva.`,
s:[
["As teorias",[
["tb",["Teoria","Ideia","Curva positivamente inclinada significa"],[["Expectativas puras","Taxa longa = média das curtas esperadas","Mercado espera alta dos juros"],["Preferência por liquidez","Longas embutem prêmio de liquidez","Pode haver prêmio mesmo com juros estáveis"],["Segmentação de mercado","Cada prazo é um mercado separado","Oferta e demanda daquele prazo"],["Habitat preferido","Investidor sai do prazo preferido se houver prêmio","Combina expectativas e prêmio"]]],
["f",`(1 + i₀,₂)² = (1 + i₀,₁)(1 + f₁,₂)`,`Taxa a termo implícita (forward). Ex.: 1 ano a 10%, 2 anos a 11% → f₁,₂ ≈ 12%.`]]],
["Formatos e leitura",[
["ul",[`<mark>Positiva</mark>: normal; prêmio de prazo ou alta esperada.`,`<mark>Invertida</mark>: expectativa de queda de juros, frequentemente associada a recessão.`,`Deslocamento paralelo: todas as taxas mudam igual (base da duration).`,`Curva real (NTN-B) + inflação implícita = curva nominal (equação de Fisher).`]],
["f",`(1 + i) = (1 + r)(1 + πᵉ)`,`Inflação implícita (breakeven) = nominal / real.`],
["trap",`Pela expectativas puras, não há prêmio: curva positiva implica, necessariamente, expectativa de alta.`]]],
["Treino",[["q",`Se a taxa de 1 ano é 8% e a de 2 anos é 9% ao ano, a taxa a termo do 2º ano é aproximadamente:`,["8,5%","9,0%","10,0%","11,0%","17,0%"],2,`(1,09)²/1,08 − 1 ≈ 1,1881/1,08 − 1 ≈ 10,0%.`]]]],
sum:{k:[`Expectativas puras: longa = média das curtas esperadas.`,`Liquidez: prêmio por prazo.`,`Segmentação: prazos independentes.`,`Forward: (1+i₂)² = (1+i₁)(1+f).`,`Curva invertida sinaliza corte de juros.`,`Fisher: nominal = real × inflação.`],f:[["Forward","(1+i₀,₂)²/(1+i₀,₁) − 1"],["Fisher","(1+i) = (1+r)(1+π)"]],t:[`Expectativas puras não tem prêmio.`]}},

/* 4 Valuation */
{intro:`Valuation, custo de capital e decisão de investimento: a FGV cobrou <mark>WACC, beta alavancado e estrutura de capital</mark> na CVM e <mark>VPL x TIR</mark> na STN.`,
s:[
["VPL, TIR e payback",[
["f",`VPL = Σ FCₜ/(1+k)ᵗ − I₀`,`Aceite se VPL > 0. TIR é a taxa que zera o VPL.`],
["tb",["Critério","Vantagem","Problema"],[["VPL","Mede criação de valor, aditivo","Precisa da taxa"],["TIR","Intuitiva, em %","Múltiplas TIRs com fluxos não convencionais; conflito em projetos excludentes"],["Payback","Simples, liquidez","Ignora valor no tempo e fluxos após o prazo"]]],
["hot",`<mark>Em conflito entre VPL e TIR para projetos mutuamente excludentes, vale o VPL.</mark> A taxa de Fisher é onde os VPLs se cruzam.`]]],
["Custo de capital",[
["f",`WACC = E/V·Ke + D/V·Kd·(1 − T)`,`Kd entra líquido de IR porque juros são dedutíveis.`],
["f",`βL = βU [1 + (1 − T)·D/E]`,`Fórmula de Hamada: mais dívida, mais risco para o acionista.`],
["cmp",[["Modigliani-Miller",["Sem impostos: estrutura de capital irrelevante","Com impostos: dívida gera benefício fiscal"]],["Trade-off e pecking order",["Trade-off: benefício fiscal x custo de falência","Pecking order: lucros retidos → dívida → ações, por assimetria de informação"]]]]]],
["Modelos de valuation",[
["f",`P₀ = D₁ / (k − g)`,`Gordon: dividendo crescendo a g para sempre, k > g.`],
["p",`Fluxo de caixa livre da firma descontado pelo WACC dá o valor da empresa; do acionista, descontado pelo Ke, dá o valor do equity.`]]],
["Treino",[["q",`Uma ação pagará dividendo de R$ 2,00 no próximo ano, crescendo 4% a.a. para sempre. Com custo de capital próprio de 12%, o preço justo é:`,["R$ 16,67","R$ 25,00","R$ 50,00","R$ 26,00","R$ 12,50"],1,`2/(0,12 − 0,04) = 25.`]]]],
sum:{k:[`VPL > 0: aceite. Em conflito, vale o VPL.`,`TIR pode ser múltipla.`,`WACC com Kd(1 − T).`,`Hamada: βL = βU[1 + (1−T)D/E].`,`MM, trade-off, pecking order.`,`Gordon: D₁/(k − g).`],f:[["VPL","ΣFC/(1+k)^t − I₀"],["WACC","E/V·Ke + D/V·Kd(1−T)"],["Gordon","D₁/(k−g)"]],t:[`Gordon usa D₁, não D₀.`,`Payback ignora o valor do dinheiro no tempo.`]}},

/* 5 Eficiência ESG */
{intro:`Em 2024 caíram 4 itens entre eficiência, fundos, aversão ao risco e ESG. A FGV gosta de <mark>vieses comportamentais</mark> e <mark>greenwashing</mark>.`,
s:[
["Hipótese de mercado eficiente",[
["tb",["Forma","Preços refletem","Não gera ganho anormal"],[["Fraca","Preços passados","Análise técnica"],["Semiforte","Toda informação pública","Análise fundamentalista"],["Forte","Inclusive informação privada","Nem insider"]]],
["trap",`Eficiência <b>não</b> significa preço sempre correto; significa que não há como obter retorno anormal sistemático com a informação considerada.`]]],
["Finanças comportamentais",[
["ul",[`<mark>Aversão à perda</mark>: perda dói mais que ganho equivalente (teoria do prospecto).`,`<mark>Efeito disposição</mark>: vender vencedoras cedo e segurar perdedoras.`,`Excesso de confiança, ancoragem, efeito manada, contabilidade mental.`]]]],
["ESG e fundos",[
["ul",[`<mark>Greenwashing</mark>: rotular como sustentável algo que não é. Gera risco reputacional e regulatório (CVM Res. 175 exige coerência do nome do fundo).`,`Riscos ESG afetam crédito, mercado e operacional; o BCB exige gestão de riscos social, ambiental e climático (Res. CMN 4.943 e 4.945).`,`Fundos cambiais: mínimo de 80% do patrimônio em ativos ligados à variação cambial.`]]]],
["Treino",[["q",`A forma semiforte da hipótese de mercado eficiente implica que:`,["informações privadas não estão nos preços e geram ganho.","análise fundamentalista com dados públicos não gera retorno anormal consistente.","análise técnica gera retornos anormais.","os preços estão sempre no valor intrínseco.","não existe risco de mercado."],1,`Na semiforte, toda informação pública já está no preço.`]]]],
sum:{k:[`Fraca, semiforte, forte.`,`Eficiência ≠ preço sempre correto.`,`Aversão à perda e efeito disposição.`,`Greenwashing = risco reputacional.`,`Fundo cambial: 80% em ativos cambiais.`],f:[],t:[`Forte inclui informação privada.`]}},

/* 6 Duration */
{intro:`Duration e convexidade medem a sensibilidade do preço do título aos juros. Caiu em 2024 e na CVM (FGV, com imunização).`,
s:[
["Duration",[
["f",`D = Σ t·VPₜ / P`,`Duration de Macaulay: prazo médio ponderado dos fluxos. Título sem cupom: D = prazo.`],
["f",`ΔP/P ≈ −D_mod · Δi,   D_mod = D/(1 + i)`,`Ex.: D_mod = 4; juros sobem 1 p.p. → preço cai cerca de 4%.`],
["hot",`<mark>Duration maior = mais risco de juros.</mark> Ela aumenta com o prazo e diminui com cupom maior e taxa maior.`]]],
["Convexidade e imunização",[
["svg",`<svg viewBox="0 0 480 250"><line class="ax" x1="50" y1="20" x2="50" y2="230"/><line class="ax" x1="50" y1="230" x2="460" y2="230"/><path class="c1" d="M70 40 C150 150 260 195 450 210"/><path class="c3" d="M70 70 L450 205"/><text x="350" y="190">preço real (convexo)</text><text x="80" y="90" class="m">aproximação pela duration</text><text x="56" y="18" class="m">preço</text><text x="410" y="248" class="m">taxa</text></svg>`,`A duration é a tangente; a convexidade corrige a curvatura. Para grandes variações, a duration subestima o preço.`],
["ul",[`Convexidade positiva é desejável: o preço sobe mais do que cai para a mesma variação de taxa.`,`<mark>Imunização</mark>: igualar a duration do ativo ao horizonte do passivo; efeito preço e efeito reinvestimento se anulam.`,`Hedge por duration exige rebalanceamento.`]]]],
["Treino",[["q",`Um título tem duration modificada de 5. Se a taxa de mercado cair 0,5 p.p., o preço varia aproximadamente:`,["−2,5%","+2,5%","+5%","−5%","+0,5%"],1,`ΔP/P ≈ −5 × (−0,5%) = +2,5%.`]]]],
sum:{k:[`Macaulay: prazo médio ponderado.`,`Zero cupom: D = prazo.`,`ΔP/P ≈ −D_mod·Δi.`,`Convexidade corrige a aproximação.`,`Imunização: duration = horizonte.`],f:[["Duration modificada","D/(1+i)"],["Variação de preço","−D_mod·Δi + ½·C·(Δi)²"]],t:[`Cupom maior reduz a duration.`]}},

/* 7 VaR */
{intro:`VaR caiu em 2024, na CVM e na STN. Saiba <mark>interpretar</mark> e <mark>calcular o VaR paramétrico</mark>, e conhecer o Expected Shortfall.`,
s:[
["Definição e cálculo",[
["p",`VaR de R$ 1 milhão, 1 dia, 95%: <mark>em 95% dos dias a perda não passará de R$ 1 milhão</mark>; em 5% dos dias pode passar.`],
["f",`VaR = z · σ · V · √t`,`z = 1,645 (95%) ou 2,33 (99%). Raiz do tempo para mudar o horizonte.`],
["tb",["Método","Como"],[["Paramétrico (delta-normal)","Assume normalidade; usa volatilidade e correlações"],["Simulação histórica","Reaplica retornos passados"],["Monte Carlo","Simula cenários a partir de um modelo"]]]]],
["Limites e Expected Shortfall",[
["hot",`O VaR <mark>não diz quanto se perde além do limite</mark> e não é subaditivo. O <b>Expected Shortfall</b> (perda média além do VaR) é coerente e substituiu o VaR em Basileia (FRTB).`],
["ul",[`Backtesting compara as perdas reais com o VaR previsto.`,`Testes de estresse complementam o VaR com cenários extremos.`]]]],
["Treino",[["q",`Uma carteira de R$ 10 milhões tem volatilidade diária de 2%. O VaR paramétrico de 1 dia a 95% (z = 1,65) é aproximadamente:`,["R$ 200 mil","R$ 330 mil","R$ 465 mil","R$ 165 mil","R$ 2 milhões"],1,`1,65 × 0,02 × 10 milhões = R$ 330 mil.`]]]],
sum:{k:[`VaR: perda máxima com dada confiança e horizonte.`,`VaR = zσV√t.`,`Não diz o tamanho da perda além dele.`,`ES: média das perdas além do VaR.`,`Backtesting e estresse.`],f:[["VaR","z·σ·V·√t"],["z","1,645 (95%); 2,33 (99%)"]],t:[`VaR não é subaditivo.`,`√t só vale com retornos independentes.`]}}
];
