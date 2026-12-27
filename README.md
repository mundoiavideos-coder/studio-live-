# Live Studio

Protótipo PWA para organizar e reproduzir vídeos locais, criar playlists e preparar dados de destino RTMP.

## O que funciona nesta versão
- Selecionar vários vídeos do computador.
- Reproduzir, pausar, avançar, voltar e remover vídeos da playlist.
- Repetir o vídeo ou avançar pela playlist.
- Alternar pré-visualização horizontal (16:9) e vertical (9:16).
- Interface de configuração RTMP demonstrativa.
- Instalação como PWA quando hospedado em HTTPS.

## O que ainda NÃO funciona
Esta versão **não transmite lives** para YouTube, Shopee, Mercado Livre, TikTok ou Twitch. Os campos RTMP são apenas uma interface de preparação; não há conexão com servidores, codificação, autenticação nem envio de vídeo. A compatibilidade deve ser verificada diretamente com cada plataforma.

Para transmissão real será necessária uma versão desktop (por exemplo, Tauri + FFmpeg), tratamento seguro das chaves e testes de compatibilidade. Não publique chaves RTMP no GitHub.

## Testar no computador
Abra `index.html` no navegador. Para testar a instalação PWA e o modo offline, hospede o projeto em HTTPS (por exemplo, GitHub Pages).

## Publicar no GitHub Pages
1. Crie um repositório novo no GitHub chamado `live-studio`.
2. Extraia todos os arquivos deste projeto.
3. Envie `index.html`, `styles.css`, `app.js`, `manifest.json`, `service-worker.js`, `assets/` e este README para a raiz do repositório.
4. No GitHub, abra **Settings → Pages**.
5. Em **Build and deployment**, escolha **Deploy from a branch**.
6. Selecione a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
7. Aguarde a publicação e abra o endereço indicado pelo GitHub Pages.

## Segurança e direitos
- Nunca coloque chaves de transmissão em arquivos do projeto, commits ou repositórios públicos.
- Use somente vídeos próprios, licenciados ou com autorização para retransmissão.
- Cada plataforma pode exigir aprovação, chave temporária ou ferramenta própria para habilitar RTMP.
