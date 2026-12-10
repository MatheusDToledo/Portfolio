# Quadrante · painel interno

Painel interno de uma **empresa fictícia** (Quadrante, Lda.): equipa, projetos, ausências e horas registadas.
O site é feito em **C# com Blazor WebAssembly** e corre todo no navegador. Os dados são preparados por um script em **Python**.

Projeto do portfólio de Matheus Elias de Toledo, feito com apoio de IA (Claude).
As pessoas, os clientes e os números foram inventados.

- Online: https://matheusdtoledo.github.io/Portfolio/projetos/painel-quadrante/
- Como funciona: https://matheusdtoledo.github.io/Portfolio/projetos/painel-quadrante-como-funciona.html

## Pastas

```
painel-quadrante/
├── index.html, css/, data/, _framework/   ← o site já publicado (criado pelo publicar.py, não editar à mão)
├── LEIA-ME.md
└── codigo/
    ├── dados/                 ← OS DADOS: edita aqui
    │   ├── equipa.csv         pessoas, cargo, departamento, dias de férias, competências
    │   ├── projetos.csv       projetos, cliente, estado, equipa, datas, horas orçadas, progresso
    │   ├── ausencias.csv      férias, formações e eventos
    │   ├── horas.csv          horas registadas por semana, pessoa e projeto
    │   ├── avisos.csv         avisos da página inicial
    │   ├── traducoes.csv      os textos dos dados em inglês (colunas pt,en) para o botão PT/EN
    │   └── empresa.json       nome, anos e tolerâncias de ponto
    ├── scripts/
    │   ├── gerar_dados.py     verifica os CSV, calcula feriados e somas → painel.json
    │   ├── test_gerar_dados.py
    │   ├── criar_horas_exemplo.py   cria um horas.csv fictício
    │   └── publicar.py        gera os dados, compila e copia o site para cima
    ├── Quadrante.Logica/      contas em C#: dias úteis, saldo de férias, risco dos projetos
    ├── Quadrante.Painel/      o site Blazor (páginas .razor e CSS)
    └── Quadrante.Testes/      testes xUnit da lógica
```

## O que é preciso

- [.NET SDK 8](https://dotnet.microsoft.com/download/dotnet/8.0) — `winget install Microsoft.DotNet.SDK.8`
- [Python 3.10 ou mais recente](https://www.python.org/) — só usa a biblioteca padrão

## Correr no computador

Na pasta `codigo/`:

```powershell
python scripts/gerar_dados.py
dotnet run --project Quadrante.Painel
```

Abre http://localhost:5013. Depois de mudares um CSV, corre outra vez o `gerar_dados.py` e recarrega a página.

O painel tem um botão PT/EN. Os textos do próprio painel estão no código, com `T("português", "english")`. Os textos que vêm dos dados (cargos, projetos, avisos, feriados...) são traduzidos pelo `dados/traducoes.csv`. Se acrescentares um aviso ou um projeto e te esqueceres do inglês, o `gerar_dados.py` avisa, e no modo EN esse texto aparece em português.

Se houver um erro nos dados (uma pessoa que não existe, datas trocadas, férias sobrepostas...),
o `gerar_dados.py` diz em que ficheiro e linha está e não escreve nada.

## Testes

```powershell
dotnet test Quadrante.Testes
python -m unittest discover scripts
```

## Publicar no GitHub Pages

```powershell
python scripts/publicar.py
```

O script corre o `gerar_dados.py`, faz `dotnet publish -c Release`, copia a pasta `wwwroot` publicada
para `projetos/painel-quadrante/` e troca o `<base href="/">` por `/Portfolio/projetos/painel-quadrante/`.
Depois é só fazer commit e **Push origin** no GitHub Desktop.

Na raiz do repositório há um ficheiro `.nojekyll`: sem ele, o GitHub Pages esconde a pasta `_framework`
(as pastas que começam por `_` são ignoradas pelo Jekyll).

## Testar o site publicado sem o GitHub (XAMPP)

O Blazor publicado não abre com duplo clique (`file://`): precisa de um servidor.
Copia `index.html`, `css`, `data` e `_framework` para `C:\xampp\htdocs\Portfolio\projetos\painel-quadrante\`
e abre http://localhost/Portfolio/projetos/painel-quadrante/ com o Apache ligado.

## Ver noutro dia

No topo há um campo "Ver o painel no dia". Muda a data para ver quem está fora, os prazos e o risco
dos projetos nesse dia. Os separadores também têm endereço próprio, por exemplo `#ausencias`.
