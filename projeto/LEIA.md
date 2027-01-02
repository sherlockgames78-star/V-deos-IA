# Séries stickman: guia de produção

## Formato
- 1080x1920, 30 fps, 30 a 40 s, com som, sem narração. Legenda curta acima da cabeça de quem fala (função `say`).
- Cada história tem 3 episódios: 1 = início, 2 = meio, 3 = fim. Todo ep. 3 termina com reviravolta de verdade, definida antes do ep. 1 e com pistas nos ep. 1 e 2; depois pede para comentar se querem mais daquela história.
- Chamada para comentar e seguir nos 3 a 4 s finais, com uma pergunta diferente por episódio.
- Gancho de texto e de imagem já no primeiro segundo. Ep. 1 e 2 terminam em suspense.
- Não prometer "amanhã" na tela final: usar "em breve", porque a postagem depende de aprovação.

## Estilo
- Herói azul, olhos brancos, cachecol vermelho. Cenário escuro com luz quente. Suspense, sem sangue.
- Corrida: pernas curvas e fluidas, corpo inteiro solto, desespero. Luta: realista, com peso, impacto forte pelo movimento e não pelo efeito, sem ficar duro.
- Personagens e histórias sempre originais.

## Como renderizar
- `engine.js` = boneco, sombra, luz, câmera e legenda. `ep1.js` = cenas do ep. 1 (serve de modelo). `index.html` carrega os dois.
- `render.py s 1.2 5 9` desenha quadros de teste; `render.py r 0 540 a.mp4` renderiza quadros. O caminho `/home/claude/sombra/` está fixo no render.py: ajustar. PAGE=outro.html escolhe outra página.
- `ep2.js`/`ep2.html`/`audio_ep2.py` = ep. 2 (PAGE=ep2.html, 1065 quadros), modelo mais recente: braço que alcança um ponto (`reach`), sentar (`sit`), lâmpadas, tela de chamada.
- `audio_ep1.py` sintetiza a trilha e os efeitos, sincronizados com as cenas.
- Juntar: concat + loudnorm I=-15, H.264 + AAC, faststart.

## História 1: "Minha Sombra"
1. Início (POSTADO 31/12/2026): na rua, à noite, ele para e a sombra continua andando. Ela acena sozinha, cresce a cada apagão, abre olhos brancos e sorri, e o persegue. Ele se tranca em casa no escuro: "Sem luz... sem sombra." A luz acende: a sombra está na parede com a mão no interruptor.
2. Meio (POSTADO 01/01/2027, ep2.js): a sombra avança na sala. Duelo no interruptor: ele apaga, ela acende. Ele quebra a lâmpada, corre apagando o corredor inteiro, e as luzes acendem de novo sozinhas, uma por uma. Ele desliga o quadro de luz ("CHEGA!"), enquanto ela tenta impedir. Silêncio. O celular dele acende sozinho, com 1% de bateria: sombra gigante. Em vez de atacar, ela faz "shhh" e olha para o outro lado. O celular morre. Chamada: "Por que ela fez shhh?".
3. Fim, com REVIRAVOLTA (spoiler, só aqui no roteiro): a sombra nunca foi a ameaça. Ela estava protegendo ele de uma coisa que só anda no escuro, e ele passou a história apagando as luzes.
   - Começa no escuro do fim do ep. 2. Ele prende a respiração, mas alguém continua respirando. Ele sussurra: "É você?". Dois olhinhos redondos e amarelados abrem atrás dele. Não são os olhos dela.
   - Ele se arrasta até o quadro de luz no escuro. A coisa vem. Ele consegue um instante de luz: a sombra está na frente dele, de braços abertos, segurando a coisa. Ele entende e religa tudo. A coisa some com a luz.
   - Revisão: a mesma rua do ep. 1 vista do outro lado. A coisa estava logo atrás dele quando a sombra "acenou". Ela estava avisando, e a perseguição era para levá-lo para casa.
   - Último quadro: ele dorme de luz acesa, com a sombra sentada ao lado, de guarda. Chamada: se perceberam, qual pista viram, comentar se querem mais, seguir.
   - Pistas já plantadas. Ep. 1: a sombra se vira e acena para ele; cresce a cada apagão; é ela quem acende a luz da sala. Ep. 2: ela só acende, nunca encosta nele; faz "não" com a cabeça no quadro de luz; olhinhos amarelados no fundo do corredor apagado (12 s) e na tela final (34 s); respiração que não é dele no silêncio (22 s); o "shhh" olhando para outro lado.
