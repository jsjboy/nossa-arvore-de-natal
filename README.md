# 🎄 Nossa Árvore de Natal

Uma árvore de Natal interativa em estilo **livro ilustrado em aquarela**, feita especialmente para presentear alguém especial — responsiva para **iPhone (iOS Safari)** e **computadores**, sem precisar de build nem servidor backend.

## ✨ O que tem na experiência

- **Abertura no céu noturno estrelado** com neve caindo suavemente e a estrela dourada pulsando no topo.
- **Transição mágica para o dia nevado em aquarela**, acendendo luzes douradas (pisca-pisca bokeh), guirlandas vermelhas, 10 bolinhas e 3 presentes.
- **Estrela interativa:** contador ao vivo de tempo juntos (`anos`, `meses`, `dias` e `HH:MM:SS`) + mão do Papai Noel entregando um **envelope postal vintage** com selo e carta romântica.
- **10 bolinhas de memória:** ao tocar, giram em 3D revelando a foto do casal, título em itálico, legenda palavra por palavra e navegação por setas ou deslize (*swipe*) no celular. As bolinhas abertas passam a mostrar a mini foto direto na árvore.
- **3 presentes interativos:** a caixa treme, a tampa salta no ar, surge um envelope creme com forro verde-pinheiro estrelado e revela um **Cartão-Vale vintage** personalizado (`Nº 01`, `Nº 02`, `Nº 03`).
- **Cartão postal final:** ao descobrir todas as surpresas, o céu escurece novamente e abre o cartão *"A nossa árvore está completa"* com guirlanda e estrela.
- **Caixinha de música suave** gerada no próprio navegador (com suporte opcional para um arquivo `.mp3` de vocês) e efeitos sonoros sutis nos cliques.

## 🎨 Como personalizar em 5 minutos

Tudo fica centralizado em um único arquivo: **[`js/config.js`](./js/config.js)**.

1. **Nomes e data do casal:** edite `couple.herName`, `couple.hisName`, `couple.startDate` e `couple.displayStartDate`.
2. **Carta romântica:** edite `letter.salutation`, `letter.paragraphs` e `letter.signature`.
3. **Suas fotos (10 memórias + selo do envelope):**
   - Coloque suas fotos em `./assets/fotos/` (`.jpg`, `.png` ou `.webp`).
   - Atualize os caminhos em `memories[i].photo` e `letter.stampPhoto` no `js/config.js`.
   - Personalize os títulos e legendas de cada bolinha.
4. **Seus 3 presentes (vales):** edite `vouchers` no `js/config.js`.
5. **Música própria (opcional):** coloque um arquivo `.mp3` em `./assets/audio/` e defina `audio.customMp3Url: "./assets/audio/sua-musica.mp3"`.
6. **Prévia do WhatsApp:** atualize as tags `<meta property="og:*">` no `index.html` com os nomes de vocês e a URL completa do GitHub Pages.

## 🚀 Como testar localmente

- **Pelo XAMPP:** abra `http://localhost/nossa-arvore-de-natal/` no navegador.
- **Pelo Python:** dentro da pasta do projeto execute `python -m http.server 8000` e acesse `http://localhost:8000/`.

*(Como o projeto usa ES Modules, abra sempre via servidor local HTTP — não dê duplo clique direto no `index.html`.)*

## 🌐 Como publicar no GitHub Pages

1. Crie um repositório no GitHub (ex.: `nossa-arvore-de-natal`) e envie os arquivos da pasta.
2. No GitHub, vá em **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, selecione `main` e `/ (root)`, e clique em **Save**.
4. Em poucos segundos seu link estará no ar em `https://SEU-USUARIO.github.io/nossa-arvore-de-natal/`, pronto para mandar no WhatsApp!

> **Dica:** para rever toda a experiência do zero depois de testar, basta tocar no botão discreto de reiniciar (ícone de seta circular) no canto superior direito.
