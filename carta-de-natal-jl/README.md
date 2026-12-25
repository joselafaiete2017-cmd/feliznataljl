# Convites de Natal — JL

Site estático em HTML, CSS e JavaScript, sem dependências externas. O projeto fica na pasta `carta-de-natal-jl/`; o fluxo do GitHub Pages publica o conteúdo dessa pasta sem mover os arquivos. Não há música ou arquivos de áudio neste projeto.

## Convites

As dez mensagens completas ficam em `js/config.js`:

| Código | Destinatário |
| --- | --- |
| `01` | Ingrid |
| `02` | Rafaela |
| `03` | Luximara |
| `04` | Sabrina |
| `05` | Eduardo |
| `06` | Josilene |
| `07` | Emanuel |
| `08` | André |
| `09` | Lulu |
| `10` | Mensagem geral |

O mesmo envelope abre a carta selecionada pela query string `?carta=01` até `?carta=10`. Sem parâmetro ou com um código inválido, é exibida a mensagem geral (10).

## Atualizar uma carta

1. Abra `js/config.js` e encontre o objeto com o código desejado (`"01"` a `"10"`).
2. Edite `destinatario`, `saudacao`, `mensagemPrincipal`, `mensagemFinal` ou `assinatura`, mantendo os textos entre aspas. Use crases para `mensagemPrincipal` se quiser preservar parágrafos e acentos.
3. Salve e abra localmente o convite correspondente, por exemplo `?carta=01`.

Não altere o formato das chaves nem remova vírgulas entre os campos. A separação de parágrafos em `mensagemPrincipal` é feita por linhas em branco.

## Testar localmente

Abra `index.html` em um navegador ou use um servidor estático na pasta `carta-de-natal-jl/`. Teste os dez parâmetros `?carta=01` até `?carta=10` e confira o console do navegador.

## Publicar no GitHub Pages

O workflow `../.github/workflows/pages.yml` publica somente a pasta do site e só é executado quando acionado manualmente:

1. No repositório, abra **Settings → Pages** e selecione **GitHub Actions** como origem do build.
2. Envie os arquivos deste projeto para o GitHub quando estiver pronto.
3. Em **Actions**, execute manualmente o workflow **Publicar site no GitHub Pages**.
4. Aguarde a conclusão e use o endereço apresentado pelo GitHub Pages.

O endereço esperado para este repositório é `https://joselafaiete2017-cmd.github.io/feliznataljl/`. Cada link de convite é esse endereço seguido do respectivo parâmetro:

| Código | Link |
| --- | --- |
| `01` | <https://joselafaiete2017-cmd.github.io/feliznataljl/?carta=01> |
| `02` | <https://joselafaiete2017-cmd.github.io/feliznataljl/?carta=02> |
| `03` | <https://joselafaiete2017-cmd.github.io/feliznataljl/?carta=03> |
| `04` | <https://joselafaiete2017-cmd.github.io/feliznataljl/?carta=04> |
| `05` | <https://joselafaiete2017-cmd.github.io/feliznataljl/?carta=05> |
| `06` | <https://joselafaiete2017-cmd.github.io/feliznataljl/?carta=06> |
| `07` | <https://joselafaiete2017-cmd.github.io/feliznataljl/?carta=07> |
| `08` | <https://joselafaiete2017-cmd.github.io/feliznataljl/?carta=08> |
| `09` | <https://joselafaiete2017-cmd.github.io/feliznataljl/?carta=09> |
| `10` | <https://joselafaiete2017-cmd.github.io/feliznataljl/?carta=10> |

Esses endereços só funcionarão depois que o repositório for enviado e o workflow for executado com sucesso. Nenhuma publicação é iniciada automaticamente por este projeto.
