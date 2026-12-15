# EstatisticaBACEN

Site de estudos para o concurso do **Banco Central do Brasil, cargo de Auditor (antigo Analista), Área 2: Economia e Finanças**, com banca FGV.

O site mostra um gráfico de rosca clicável com o peso projetado de cada matéria na prova. Ao clicar numa fatia, abre um segundo gráfico com os subtópicos daquela matéria e seus pesos. Cada subtópico tem uma aula e um resumo para revisão.

> **Aviso importante:** os pesos exibidos são **projeções**, não números oficiais. Foram estimados a partir da prova BACEN 2024 (Cebraspe), classificada item a item, e de provas recentes da FGV (CVM 2024, STN 2024, TJMT, Senado 2022 e exame de qualificação do BCB de 2025). O edital da FGV está previsto até 30/12/2026; quando ele sair, as quantidades oficiais substituem estas projeções. Os pesos internos de Português, Direito Administrativo e SFN têm confiança menor.

## Estrutura

```
.
├── index.html        # página única: gráficos, tabelas, aulas e resumos
├── c/                # conteúdo de cada matéria (aulas e resumos por subtópico)
│   ├── macro.js          # Macroeconomia
│   ├── micro.js          # Microeconomia
│   ├── financas.js       # Finanças
│   ├── estatistica.js    # Estatística e Econometria
│   ├── cosif.js          # Contabilidade (COSIF)
│   ├── fundamentos.js    # Fundamentos
│   ├── logica.js         # Raciocínio lógico
│   ├── portugues.js      # Língua Portuguesa
│   ├── direito.js        # Direito Administrativo
│   └── sfn.js            # Sistema Financeiro Nacional
├── .nojekyll         # serve os arquivos como estão, sem processamento Jekyll
└── README.md
```

O site é estático: HTML, CSS e JavaScript puros, sem build e sem dependências. Todos os caminhos são relativos, então funciona tanto na raiz de um domínio quanto em `https://<usuario>.github.io/EstatisticaBACEN/`. As únicas chamadas externas são as fontes Cormorant Garamond e Jost do Google Fonts; sem internet, o navegador usa uma fonte de sistema.

Para ver localmente, basta abrir `index.html` no navegador, ou servir a pasta:

```bash
python3 -m http.server 8000
# depois abra http://localhost:8000
```

## Como publicar no GitHub Pages

1. No GitHub, abra o repositório e vá em **Settings → Pages**.
2. Em **Build and deployment → Source**, escolha **Deploy from a branch**.
3. Em **Branch**, selecione `main` e a pasta `/ (root)`. Clique em **Save**.
4. Aguarde um ou dois minutos. O endereço aparece no topo da mesma página, normalmente `https://d-gianni.github.io/EstatisticaBACEN/`.

Se o repositório for privado, o GitHub Pages exige um plano pago (Pro ou superior). Em conta gratuita, torne o repositório público em **Settings → General → Danger Zone → Change visibility** antes de ativar o Pages.

## Como atualizar

Edite `index.html` (pesos e gráficos) ou o arquivo da matéria em `c/` (aulas e resumos) e faça commit na `main`. O Pages republica sozinho em cerca de um minuto.
