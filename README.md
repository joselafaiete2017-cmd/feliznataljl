# Convites de Natal — JL

Site estático em HTML, CSS e JavaScript, sem dependências externas. O site fica na raiz do repositório para publicação pelo GitHub Pages. Não há música ou arquivos de áudio neste projeto.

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

Abra `index.html` em um navegador ou inicie um servidor estático na raiz do repositório. Teste os dez parâmetros `?carta=01` até `?carta=10` e confira o console do navegador.

## Publicar no GitHub Pages

O conteúdo é publicado diretamente da branch `main`, pasta `/(root)`:

1. Em **Settings → Pages**, selecione **Deploy from a branch**.
2. Escolha a branch `main` e a pasta `/(root)`, depois salve.
3. Aguarde a conclusão da publicação do GitHub Pages.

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

Os links funcionarão depois que o GitHub Pages concluir a publicação da branch `main`.
