# Uma Carta de Natal — JL

Site estático em HTML, CSS e JavaScript. Não requer instalação, servidor próprio, banco de dados ou dependências externas.

## Convites personalizados

O arquivo `js/config.js` contém os dez convites. Abra o site com um destes parâmetros:

| Código | Destinatário |
| --- | --- |
| `?carta=01` | Dra. Ingrid |
| `?carta=02` | Rafaela |
| `?carta=03` | Luximara |
| `?carta=04` | Sabrina |
| `?carta=05` | Eduardo |
| `?carta=06` | Josilene |
| `?carta=07` | Emanuel |
| `?carta=08` | André |
| `?carta=09` | Lulu |
| `?carta=10` | Mensagem geral |

Sem parâmetro ou com um código inválido, aparece a mensagem geral (10). Os links são, por exemplo, `https://SEU-USUARIO.github.io/SEU-REPOSITORIO/?carta=01` e `https://SEU-USUARIO.github.io/SEU-REPOSITORIO/?carta=10`.

## Executar localmente

Abra `index.html` no navegador. Para testar os convites, acrescente `?carta=01` até `?carta=10` ao endereço. No VS Code, também é possível usar uma extensão de servidor estático, como Live Server.

## Publicar no GitHub Pages

1. Crie manualmente um repositório no GitHub.
2. Envie o conteúdo desta pasta para a raiz do repositório. O `index.html` precisa ficar na raiz.
3. No repositório, abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**, escolha a branch `main` e a pasta `/ (root)`, depois salve.
5. Após a publicação, use o endereço HTTPS informado pelo GitHub e acrescente `?carta=01` a `?carta=10` para compartilhar cada convite.

O projeto usa caminhos relativos e recursos locais, compatíveis com GitHub Pages e com acesso por HTTPS.
