C.logica=[
{intro:`Probabilidade é o tema mais cobrado pela FGV em Estatística (cerca de 36%). Domine <mark>condicional, independência e Bayes</mark>.`,
s:[
["Regras",[
["tb",["Regra","Fórmula"],[["União","P(A∪B) = P(A) + P(B) − P(A∩B)"],["Condicional","P(A|B) = P(A∩B)/P(B)"],["Independência","P(A∩B) = P(A)·P(B)"],["Complementar","P(Aᶜ) = 1 − P(A)"],["Probabilidade total","P(B) = Σ P(B|Aᵢ)P(Aᵢ)"]]],
["f",`P(A|B) = P(B|A)·P(A) / P(B)`,`Teorema de Bayes.`],
["trap",`<mark>Mutuamente exclusivos ≠ independentes.</mark> Eventos exclusivos com probabilidade positiva são dependentes.`]]],
["Árvore de Bayes",[
["steps",[`<b>Prevalência</b>1% doentes`,`<b>Teste</b>positivo em 90% dos doentes e em 5% dos sãos`,`<b>P(positivo)</b>0,009 + 0,0495 = 0,0585`,`<b>P(doente | positivo)</b>0,009/0,0585 ≈ 15%`]],
["hot",`A FGV adora o resultado contraintuitivo: mesmo com teste bom, <mark>se a prevalência é baixa, a maioria dos positivos é falso positivo</mark>.`]]],
["Treino",[["q",`Dois dados honestos são lançados. A probabilidade de a soma ser 7, dado que o primeiro deu 3, é:`,["1/36","1/6","1/12","7/36","1/3"],1,`Precisa sair 4 no segundo: 1/6.`]]]],
sum:{k:[`União: soma menos interseção.`,`Condicional: P(A∩B)/P(B).`,`Independentes: produto.`,`Exclusivos ≠ independentes.`,`Bayes com prevalência baixa: muitos falsos positivos.`],f:[["Bayes","P(B|A)P(A)/P(B)"]],t:[]}},

{intro:`Variáveis aleatórias e distribuições: binomial, Poisson e normal são as que mais caem.`,
s:[
["Distribuições",[
["tb",["Distribuição","Uso","Média","Variância"],[["Bernoulli","1 tentativa","p","p(1−p)"],["Binomial","nº de sucessos em n","np","np(1−p)"],["Poisson","eventos por intervalo","λ","<mark>λ</mark>"],["Geométrica","tentativas até o 1º sucesso","1/p","(1−p)/p²"],["Uniforme contínua (a,b)","","(a+b)/2","(b−a)²/12"],["Exponencial","tempo entre eventos","1/λ","1/λ²"],["Normal","","μ","σ²"]]],
["hot",`Normal: <mark>68% em ±1σ, 95% em ±1,96σ, 99,7% em ±3σ</mark>. Padronize com Z = (X − μ)/σ.`],
["p",`Exponencial não tem memória. Binomial com n grande e p pequeno aproxima-se da Poisson com λ = np.`]]],
["Treino",[["q",`Em uma Poisson com média 4, a variância é:`,["2","4","16","8","1/4"],1,`Na Poisson, média = variância.`]]]],
sum:{k:[`Binomial: np, np(1−p).`,`Poisson: média = variância = λ.`,`Normal: 68–95–99,7.`,`Z = (X−μ)/σ.`,`Exponencial sem memória.`],f:[["Binomial","C(n,k)p^k(1−p)^(n−k)"],["Poisson","e^(−λ)λ^k/k!"]],t:[]}},

{intro:`Estatística descritiva caiu em 2024: média, mediana, moda, quartis e dispersão.`,
s:[
["Medidas",[
["tb",["Medida","Ponto de prova"],[["Média","Sensível a extremos; soma dos desvios = 0"],["Mediana","Robusta a extremos"],["Moda","Pode não existir ou ser múltipla"],["Variância","Somar constante não altera; multiplicar por k multiplica por k²"],["Coeficiente de variação","σ/média, sem unidade"],["Amplitude interquartil","Q3 − Q1"]]],
["hot",`<mark>Assimetria à direita: média > mediana > moda.</mark> Em simétrica, as três coincidem.`],
["p",`Desigualdade das médias: aritmética ≥ geométrica ≥ harmônica.`]]],
["Treino",[["q",`Somando-se 5 a todos os valores de um conjunto, o desvio-padrão:`,["aumenta 5.","não se altera.","aumenta 25.","dobra.","cai 5."],1,`Translação não altera a dispersão.`]]]],
sum:{k:[`Média sensível; mediana robusta.`,`Direita: média > mediana > moda.`,`Somar constante não muda variância.`,`CV sem unidade.`,`A ≥ G ≥ H.`],f:[["CV","σ/x̄"]],t:[]}},

{intro:`Lógica não caiu em 2024, mas é comum na FGV: <mark>negações e equivalências</mark>.`,
s:[
["Tabela essencial",[
["tb",["Proposição","Negação","Equivalente"],[["p ∧ q","~p ∨ ~q","—"],["p ∨ q","~p ∧ ~q","~p → q"],["p → q","<mark>p ∧ ~q</mark>","<mark>~q → ~p</mark>; ~p ∨ q"],["p ↔ q","p ⊻ q","(p→q) ∧ (q→p)"],["Todo A é B","Algum A não é B","—"],["Nenhum A é B","Algum A é B","—"]]],
["trap",`A negação de "se chove, levo guarda-chuva" é "chove e não levo guarda-chuva", <b>não</b> "se não chove, não levo".`]]],
["Treino",[["q",`A negação de "Se o juro sobe, a inflação cai" é:`,["Se o juro não sobe, a inflação não cai.","O juro sobe e a inflação não cai.","O juro não sobe ou a inflação cai.","Se a inflação cai, o juro sobe.","O juro não sobe e a inflação cai."],1,`~(p→q) = p ∧ ~q.`]]]],
sum:{k:[`~(p→q) = p ∧ ~q.`,`p→q ≡ ~q→~p ≡ ~p ∨ q.`,`De Morgan.`,`Todo → algum não.`],f:[],t:[`Recíproca não é equivalente.`]}},

{intro:`Análise combinatória: decida se a ordem importa.`,
s:[
["Fórmulas",[
["tb",["Caso","Ordem importa?","Fórmula"],[["Permutação","Sim, todos","n!"],["Com repetição","Sim","n!/(a!b!…)"],["Arranjo","Sim","n!/(n−p)!"],["Combinação","<mark>Não</mark>","n!/[p!(n−p)!]"],["Circular","Sim","(n−1)!"]]],
["hot",`Comissões e grupos: combinação. Senhas, filas e cargos: arranjo.`]]],
["Treino",[["q",`De 6 analistas, quantas comissões de 3 podem ser formadas?`,["120","20","18","216","60"],1,`C(6,3) = 20.`]]]],
sum:{k:[`Ordem importa: arranjo.`,`Não importa: combinação.`,`Anagrama com repetição: divide pelas repetições.`,`Circular: (n−1)!.`],f:[["Combinação","n!/[p!(n−p)!]"]],t:[]}},

{intro:`Argumentos e quantificadores: validade não depende da verdade das premissas.`,
s:[
["Pontos-chave",[
["ul",[`Argumento <mark>válido</mark>: se as premissas forem verdadeiras, a conclusão é necessariamente verdadeira.`,`Modus ponens: p→q, p ⊢ q. Modus tollens: p→q, ~q ⊢ ~p.`,`Falácias: afirmar o consequente, negar o antecedente.`,`Use diagramas de Venn para quantificadores.`]]]],
["Treino",[["q",`"Se é economista, sabe estatística. Pedro sabe estatística. Logo, Pedro é economista." O argumento:`,["é válido por modus ponens.","é inválido: afirma o consequente.","é válido por modus tollens.","é uma tautologia.","é válido por silogismo."],1,`Falácia de afirmar o consequente.`]]]],
sum:{k:[`Válido ≠ verdadeiro.`,`Modus ponens e tollens.`,`Afirmar o consequente: falácia.`],f:[],t:[]}},

{intro:`Conjuntos, matrizes e sistemas: cobrados de forma direta.`,
s:[
["Pontos-chave",[
["ul",[`n(A∪B) = n(A) + n(B) − n(A∩B).`,`det(AB) = det A · det B; det(Aᵀ) = det A; det(kA) = kⁿ det A.`,`Matriz inversível ⇔ det ≠ 0.`,`Sistema: det ≠ 0 → possível e determinado; det = 0 → indeterminado ou impossível.`]]]],
["Treino",[["q",`Se A é 3×3 com det A = 2, então det(2A) é:`,["4","8","16","6","2"],2,`2³ × 2 = 16.`]]]],
sum:{k:[`Inclusão-exclusão.`,`det(kA) = kⁿ det A.`,`det ≠ 0: inversível.`],f:[],t:[]}}
];
