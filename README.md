# BIO GAME — Quiz de Bioquímica
Site estático (HTML5, CSS3, JavaScript puro). Sem backend; o ranking usa LocalStorage (fica só no dispositivo).

## Como cadastrar questões
1. Abra `js/questions.js` e preencha o array `QUESTIONS` seguindo o modelo comentado no arquivo (`correctAnswer`: 0=A, 1=B, 2=C, 3=D, 4=E). Cada questão aceita 4 ou 5 alternativas.
2. Coloque as imagens em `assets/questions/<tema>/` com os nomes indicados (ex.: `proteina-001.jpg`). JPG, PNG e WebP funcionam. O campo `image` é opcional: sem ele (ou vazio), a questão aparece sem imagem. Se o campo existir mas o arquivo não for encontrado, aparece o aviso "Imagem indisponível".
3. São necessárias **10 questões por tema** para ele entrar na roleta/seleção, e 10 no total para "Todos os temas". O "Sorteio misto" exige 3 temas com 10+ questões.
4. Novos temas: acrescente uma linha em `THEMES` no mesmo arquivo.

## Imagens e sons (opcionais)
`assets/logo.png`, `assets/backgrounds/bg-{inicio,quiz,resultado,ranking}.jpg`, `assets/icons/icon-*.png`, `assets/sounds/{acerto,erro,roleta,conclusao}.mp3`. Arquivos ausentes são ignorados sem quebrar o jogo.

## Publicar no GitHub Pages
1. Crie um repositório no GitHub e envie todo o conteúdo desta pasta (com `index.html` na raiz).
2. Em **Settings → Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)` e salve.
3. Acesse `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`. Todos os caminhos são relativos.
