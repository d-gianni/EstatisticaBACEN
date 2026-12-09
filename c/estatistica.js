C.estatistica=[
/* 0 Estimação */
{intro:`Estimação foi o maior bloco de Estatística em 2024 (5 itens): <mark>viés, consistência, máxima verossimilhança e método dos momentos</mark>. A CVM (FGV) cobrou MV de uma Poisson e consistência.`,
s:[
["Propriedades dos estimadores",[
["tb",["Propriedade","Definição","Exemplo"],[["Não viesado","E(θ̂) = θ","Média amostral; S² com n − 1"],["Consistente","θ̂ → θ quando n → ∞","Viés e variância vão a zero"],["Eficiente","Menor variância entre os não viesados","Atinge o limite de Cramér-Rao"],["EQM","Var(θ̂) + viés²","Troca entre viés e variância"]]],
["hot",`<mark>S² = Σ(x − x̄)²/(n − 1) é não viesado para σ²</mark>, mas S (a raiz) é viesado para σ. O estimador com divisor n (o de MV na normal) é viesado, porém consistente.`]]],
["Máxima verossimilhança",[
["steps",[`<b>1</b>Escreva L(θ) = Π f(xᵢ; θ)`,`<b>2</b>Tome o log: ℓ(θ) = Σ ln f(xᵢ; θ)`,`<b>3</b>Derive e iguale a zero`,`<b>4</b>Resolva para θ̂`]],
["tb",["Distribuição","EMV"],[["Poisson(λ)","λ̂ = x̄"],["Bernoulli(p)","p̂ = proporção amostral"],["Normal(μ, σ²)","μ̂ = x̄; σ̂² = Σ(x − x̄)²/n"],["Exponencial(λ)","λ̂ = 1/x̄"],["Uniforme(0, θ)","θ̂ = máximo da amostra"]]],
["hot",`<mark>Invariância</mark>: se θ̂ é EMV de θ, então g(θ̂) é EMV de g(θ). Ex.: na Poisson, o EMV de P(X = 0) = e^(−λ) é e^(−x̄).`]]],
["Método dos momentos",[
["p",`Igualar momentos populacionais aos amostrais. Ex.: Uniforme(0, θ) tem média θ/2, então θ̂ = 2x̄. Note que é diferente do EMV (máximo da amostra).`],
["trap",`Na Uniforme(0, θ), momentos e MV dão estimadores diferentes. A FGV adora pedir os dois.`]]],
["Treino",[["q",`Numa amostra de Poisson com observações 2, 4, 3, 1, 5, o estimador de máxima verossimilhança de λ é:`,["2","3","4","1/3","15"],1,`λ̂ = x̄ = 15/5 = 3.`]]]],
sum:{k:[`Não viesado: E(θ̂) = θ.`,`Consistente: converge com n.`,`EQM = variância + viés².`,`S² com n−1 é não viesado; S é viesado.`,`EMV: log, derivar, igualar a zero.`,`<mark>Invariância do EMV.</mark>`,`Momentos: iguale médias.`],f:[["EQM","Var + viés²"],["EMV Poisson","x̄"],["EMV Exponencial","1/x̄"],["Momentos Uniforme(0,θ)","2x̄"]],t:[`EMV da variância normal divide por n.`,`Uniforme: MV = máximo, momentos = 2x̄.`]}},

/* 1 Séries temporais */
{intro:`Séries temporais caíram em 2024 (estacionariedade e VAR) e a CVM teve 2 questões de cálculo: <mark>autocovariância de MA(2)</mark> e <mark>média de longo prazo de AR(1)</mark>.`,
s:[
["Estacionariedade",[
["p",`Uma série é <mark>fracamente estacionária</mark> se média e variância são constantes e a covariância depende só da defasagem.`],
["cmp",[["Estacionária",["Ruído branco","AR(1) com |φ| < 1","Qualquer MA finito"]],["Não estacionária",["Passeio aleatório (raiz unitária)","Tendência determinística","AR(1) com φ = 1"]]]],
["p",`Teste de raiz unitária: <b>Dickey-Fuller</b> (H₀: raiz unitária). Série I(1) fica estacionária com uma diferença.`]]],
["AR, MA e ARIMA",[
["tb",["Modelo","Equação","Fatos-chave"],[["AR(1)","yₜ = c + φyₜ₋₁ + εₜ","Média = c/(1 − φ); FAC decai geometricamente; FACP corta em 1"],["MA(q)","yₜ = μ + εₜ + θ₁εₜ₋₁ + …","Sempre estacionário; FAC corta em q"],["ARIMA(p,d,q)","ARMA na série diferenciada d vezes","d = número de diferenças"]]],
["f",`AR(1): E(y) = c/(1 − φ),   Var(y) = σ²/(1 − φ²)`,`Ex.: c = 2, φ = 0,6 → média = 5.`],
["hot",`<mark>FAC identifica MA; FACP identifica AR.</mark> Box-Jenkins: identificação, estimação, diagnóstico (Ljung-Box nos resíduos).`]]],
["Treino",[["q",`Considere o processo yₜ = 3 + 0,4yₜ₋₁ + εₜ, com ε ruído branco. A média de longo prazo de y é:`,["3","5","7,5","1,2","0,4"],1,`3/(1 − 0,4) = 5.`]]]],
sum:{k:[`Estacionária: média, variância constantes; covariância depende só da defasagem.`,`Passeio aleatório não é estacionário.`,`Dickey-Fuller: H₀ raiz unitária.`,`AR(1): média c/(1−φ).`,`MA sempre estacionário.`,`FAC → MA; FACP → AR.`],f:[["Média AR(1)","c/(1−φ)"],["Var AR(1)","σ²/(1−φ²)"],["Var MA(1)","σ²(1+θ²)"]],t:[`|φ|<1 para estacionariedade.`]}},

/* 2 IC e testes */
{intro:`Testes de hipóteses não caíram em 2024, mas a FGV cobrou <mark>IC para variância</mark> e <mark>erro tipo II</mark> na CVM. Deve subir.`,
s:[
["Intervalos de confiança",[
["tb",["Parâmetro","Situação","Estatística"],[["Média","σ conhecido","z: x̄ ± z·σ/√n"],["Média","σ desconhecido","t com n − 1 g.l.: x̄ ± t·s/√n"],["Proporção","n grande","p̂ ± z·√(p̂(1−p̂)/n)"],["Variância","População normal","Qui-quadrado com n − 1 g.l."]]],
["p",`<mark>Mais confiança → intervalo mais largo. Mais n → intervalo mais estreito</mark> (cai com √n: quadruplicar n reduz a amplitude à metade).`]]],
["Testes de hipóteses",[
["tb",["","H₀ verdadeira","H₀ falsa"],[["Rejeita H₀","<mark>Erro tipo I</mark> (α)","Acerto: poder = 1 − β"],["Não rejeita H₀","Acerto","<mark>Erro tipo II</mark> (β)"]]],
["hot",`<mark>p-valor</mark>: menor nível de significância que levaria à rejeição de H₀. Rejeite se p-valor < α. Ele <b>não</b> é a probabilidade de H₀ ser verdadeira.`],
["trap",`Reduzir α, mantido n, aumenta β. Para reduzir os dois, só aumentando n.`]]],
["Treino",[["q",`Num teste de hipóteses, o p-valor obtido foi 0,03. É correto afirmar que:`,["H₀ é rejeitada a 1%.","H₀ é rejeitada a 5%.","há 3% de chance de H₀ ser verdadeira.","o poder do teste é 97%.","o erro tipo II é 3%."],1,`0,03 < 0,05 → rejeita a 5%; 0,03 > 0,01 → não rejeita a 1%.`]]]],
sum:{k:[`σ desconhecido: t de Student com n−1.`,`Variância: qui-quadrado.`,`Amplitude cai com √n.`,`Tipo I = α; tipo II = β; poder = 1−β.`,`Rejeite se p-valor < α.`],f:[["IC média","x̄ ± z·σ/√n"],["Estatística t","(x̄ − μ₀)/(s/√n)"]],t:[`p-valor não é P(H₀ verdadeira).`]}},

/* 3 Regressão */
{intro:`Regressão não caiu em 2024, mas é núcleo de econometria e a FGV cobrou <mark>p-valor de coeficiente</mark>. Saiba MQO, pressupostos e violações.`,
s:[
["MQO",[
["f",`β̂₁ = Cov(x, y)/Var(x),   β̂₀ = ȳ − β̂₁x̄`,`A reta passa por (x̄, ȳ). R² = SQReg/SQTot.`],
["p",`Na simples, <mark>R² = r²</mark> (quadrado da correlação). Na múltipla, use o R² ajustado, que penaliza variáveis inúteis.`]]],
["Pressupostos e violações",[
["tb",["Problema","Consequência","Detecção / correção"],[["Heterocedasticidade","MQO não viesado, mas ineficiente; erros-padrão errados","White, Breusch-Pagan; erros robustos, MQP"],["Autocorrelação","Idem; comum em séries","Durbin-Watson (≈2 sem autocorrelação); Newey-West"],["Multicolinearidade","Variâncias altas, t baixos, R² alto","VIF; não causa viés"],["Variável omitida / endogeneidade","<mark>Viés e inconsistência</mark>","Variáveis instrumentais"],["Erro de medida em x","Viés de atenuação","VI"]]],
["hot",`<mark>Gauss-Markov</mark>: com os pressupostos clássicos, MQO é BLUE (melhor estimador linear não viesado). Normalidade não é exigida para BLUE, só para inferência exata.`],
["p",`Dummy: com k categorias, use k − 1 dummies (armadilha da dummy). Modelo log-log: coeficiente é elasticidade.`]]],
["Treino",[["q",`Num modelo de regressão, a presença de heterocedasticidade faz com que os estimadores de MQO sejam:`,["viesados e inconsistentes.","não viesados, mas com erros-padrão usuais incorretos.","não viesados e eficientes.","viesados, mas eficientes.","inválidos para previsão."],1,`Heterocedasticidade afeta a eficiência e a inferência, não o viés.`]]]],
sum:{k:[`β̂₁ = Cov/Var.`,`R² = r² na simples.`,`Gauss-Markov: BLUE.`,`Hetero e autocorrelação: ineficiência.`,`Omissão/endogeneidade: viés.`,`Multicolinearidade não causa viés.`,`k − 1 dummies.`],f:[["Inclinação","Cov(x,y)/Var(x)"],["R²","SQReg/SQTot"],["DW","≈ 2(1 − ρ)"]],t:[`Multicolinearidade ≠ viés.`,`Log-log: elasticidade.`]}},

/* 4 Amostragem LGN */
{intro:`Inclui amostragem, lei dos grandes números, TCL e processos de Markov. 2024 cobrou LGN e cadeias de Markov; a CVM cobrou amostragem por conglomerados.`,
s:[
["Amostragem",[
["tb",["Tipo","Como","Quando"],[["Aleatória simples","Todos têm igual chance","População homogênea"],["Estratificada","Sorteia dentro de estratos homogêneos","<mark>Estratos homogêneos internamente</mark>; reduz variância"],["Conglomerados","Sorteia grupos inteiros","<mark>Grupos heterogêneos internamente</mark>; reduz custo"],["Sistemática","A cada k elementos","Lista ordenada"],["Não probabilísticas","Conveniência, cotas, julgamento","Sem inferência formal"]]],
["trap",`Estratificada: estratos <b>homogêneos por dentro</b>. Conglomerados: grupos <b>heterogêneos por dentro</b>. É a pegadinha mais comum.`]]],
["Grandes números e TCL",[
["ul",[`<mark>LGN</mark>: a média amostral converge para μ quando n cresce.`,`<mark>TCL</mark>: x̄ tem distribuição aproximadamente normal com média μ e variância σ²/n, qualquer que seja a população (variância finita).`,`Desigualdade de Chebyshev: P(|X − μ| ≥ kσ) ≤ 1/k².`]]]],
["Cadeias de Markov",[
["p",`<mark>Propriedade markoviana</mark>: o futuro depende só do estado presente, não do passado. Matriz de transição com linhas somando 1. Distribuição estacionária: π = πP.`]]],
["Treino",[["q",`Na amostragem por conglomerados, é desejável que:`,["cada conglomerado seja homogêneo internamente.","cada conglomerado seja heterogêneo internamente, como uma miniatura da população.","os conglomerados tenham tamanhos idênticos obrigatoriamente.","todos os elementos tenham chances diferentes.","não haja sorteio."],1,`Cada grupo deve representar a diversidade da população.`]]]],
sum:{k:[`Estratos homogêneos; conglomerados heterogêneos.`,`LGN: x̄ → μ.`,`TCL: x̄ ~ N(μ, σ²/n).`,`Chebyshev: ≤ 1/k².`,`Markov: só o presente importa; π = πP.`],f:[["Erro-padrão da média","σ/√n"],["Chebyshev","P(|X−μ|≥kσ) ≤ 1/k²"]],t:[`Inverter estrato e conglomerado.`]}},

/* 5 Painel */
{intro:`Dados em painel caíram 2 vezes em 2024: <mark>efeitos fixos x efeitos aleatórios</mark> e o pressuposto de exogeneidade.`,
s:[
["Efeito fixo x aleatório",[
["f",`yᵢₜ = β xᵢₜ + aᵢ + uᵢₜ`,`aᵢ = efeito individual não observado, constante no tempo.`],
["cmp",[["Efeitos fixos",["<mark>Permite correlação entre aᵢ e x</mark>","Elimina aᵢ (within ou primeira diferença)","Não estima variáveis constantes no tempo"]],["Efeitos aleatórios",["<mark>Exige aᵢ não correlacionado com x</mark>","Mais eficiente se a hipótese vale","Estima variáveis constantes no tempo"]]]],
["hot",`<mark>Teste de Hausman</mark>: H₀ = efeitos aleatórios consistente. Rejeitou → use efeitos fixos.`]]],
["Treino",[["q",`Se o efeito individual não observado é correlacionado com os regressores, o estimador adequado é:`,["MQO agrupado (pooled).","efeitos aleatórios.","efeitos fixos.","mínimos quadrados generalizados factíveis.","qualquer um, pois todos são consistentes."],2,`Efeitos fixos removem aᵢ e continuam consistentes.`]]]],
sum:{k:[`EF: aᵢ pode correlacionar com x.`,`EA: exige não correlação; mais eficiente.`,`Hausman: rejeitou → EF.`,`EF não estima variáveis fixas no tempo.`],f:[],t:[`Pooled é viesado se aᵢ correlaciona com x.`]}},

/* 6 VAR GARCH */
{intro:`VAR e modelos de volatilidade são cobrados de forma conceitual.`,
s:[
["VAR",[
["ul",[`Vetor autorregressivo: cada variável depende das defasagens de <mark>todas</mark> as variáveis do sistema.`,`Exige séries estacionárias (ou cointegração, com VEC).`,`Ferramentas: causalidade de Granger, função impulso-resposta, decomposição de variância.`,`VAR(p) com k variáveis tem k² parâmetros por defasagem: perde graus de liberdade rápido.`]],
["trap",`Causalidade de Granger é <b>precedência temporal</b>, não causalidade econômica.`]]],
["ARCH e GARCH",[
["f",`σₜ² = ω + α εₜ₋₁² + β σₜ₋₁²`,`GARCH(1,1). Captura <mark>agrupamento de volatilidade</mark>. Estacionário se α + β < 1.`]]],
["Treino",[["q",`O modelo GARCH é usado principalmente para:`,["modelar tendências determinísticas.","capturar volatilidade condicional variável no tempo.","testar raiz unitária.","estimar efeitos fixos.","corrigir multicolinearidade."],1,`GARCH modela a variância condicional.`]]]],
sum:{k:[`VAR: todas as variáveis com defasagens de todas.`,`Impulso-resposta e Granger.`,`Granger = precedência.`,`GARCH: volatilidade condicional; α + β < 1.`],f:[["GARCH(1,1)","σ² = ω + αε²₋₁ + βσ²₋₁"]],t:[]}},

/* 7 Distribuições conjuntas */
{intro:`Base para o resto: momentos, covariância e distribuições conjuntas.`,
s:[
["Propriedades",[
["tb",["Relação","Fórmula"],[["Variância da soma","Var(X+Y) = Var X + Var Y + 2Cov"],["Variância da diferença","Var(X−Y) = Var X + Var Y − 2Cov"],["Linear","Var(aX + b) = a²Var X"],["Correlação","ρ = Cov/(σX σY)"],["Independência","f(x,y) = f(x)f(y) ⇒ Cov = 0"]]],
["trap",`<mark>Covariância zero não implica independência</mark> (só na normal conjunta). Mas independência implica covariância zero.`],
["p",`Função geradora de momentos M(t) = E(e^{tX}): a k-ésima derivada em t = 0 dá E(Xᵏ).`]]],
["Treino",[["q",`X e Y são independentes com variâncias 4 e 9. A variância de X − Y é:`,["5","13","−5","36","√13"],1,`Var(X − Y) = 4 + 9 = 13 (a covariância é zero).`]]]],
sum:{k:[`Var(X±Y) = VarX + VarY ± 2Cov.`,`Var(aX+b) = a²VarX.`,`Cov = 0 não implica independência.`,`FGM gera momentos.`],f:[["Correlação","Cov/(σxσy)"]],t:[`Na diferença, as variâncias somam.`]}}
];
