# Séries stickman: guia de produção

## Formato
- 1080x1920, 30 fps, 30 a 40 s, com som, sem narração. Legenda curta acima da cabeça de quem fala (função `say`).
- Cada história tem 3 episódios: 1 = início, 2 = meio, 3 = fim. O ep. 3 termina pedindo para comentar se querem mais daquela história.
- Gancho de texto e de imagem já no primeiro segundo. Ep. 1 e 2 terminam em suspense.
- Não prometer "amanhã" na tela final: usar "em breve", porque a postagem depende de aprovação.

## Estilo
- Herói azul, olhos brancos, cachecol vermelho. Cenário escuro com luz quente. Suspense, sem sangue.
- Corrida: pernas curvas e fluidas, corpo inteiro solto, desespero. Luta: realista, com peso, impacto forte pelo movimento e não pelo efeito, sem ficar duro.
- Personagens e histórias sempre originais.

## Como renderizar
- `engine.js` = boneco, sombra, luz, câmera e legenda. `ep1.js` = cenas do ep. 1 (serve de modelo). `index.html` carrega os dois.
- `render.py s 1.2 5 9` desenha quadros de teste; `render.py r 0 540 a.mp4` renderiza quadros. O caminho `/home/claude/sombra/` está fixo no render.py: ajustar. PAGE=outro.html escolhe outra página.
- `audio_ep1.py` sintetiza a trilha e os efeitos, sincronizados com as cenas.
- Juntar: concat + loudnorm I=-15, H.264 + AAC, faststart.

## História 1: "Minha Sombra"
1. Início (POSTADO 31/12/2026): na rua, à noite, ele para e a sombra continua andando. Ela acena sozinha, cresce a cada apagão, abre olhos brancos e sorri, e o persegue. Ele se tranca em casa no escuro: "Sem luz... sem sombra." A luz acende: a sombra está na parede com a mão no interruptor.
2. Meio: começa na mesma sala, no instante seguinte. Ele tenta deixar a casa toda no escuro, mas a sombra vai acendendo luz por luz.
3. Fim: ele acha que venceu e o sol nasce. Quem está preso na parede agora é ele, e a sombra sai pela porta no lugar dele. Final: "Comenta SOMBRA se você quer a continuação".
