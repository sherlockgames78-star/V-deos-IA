# Animações stickman: molde
- engine.js: boneco (stand, gait, mixP), rosto, luz, sombra, legenda na cabeça (say), câmera.
- ep1.js: cenas do episódio 1 (rua, corrida, quarto) e função draw(t). Novo episódio = novo epN.js + epN.html (com <meta charset="utf-8">).
- audio_ep1.py: som sintetizado em numpy, sincronizado com as cenas.
- Testar quadros: `PAGE=epN.html python3 render.py s 0.5 3 10` e olhar. Renderizar em dois pedaços, em paralelo: `python3 render.py r 0 540 a.mp4` e `r 540 1080 b.mp4`.
- Juntar: concat com -c:v copy, som com loudnorm=I=-15:TP=-1.5, aac 192k, +faststart. 1080x1920, 30 fps.
- Herói azul, cachecol vermelho, olhos brancos. Sombra preta, olhos e sorriso brancos.

# Andamento
- Minha Sombra, ep. 1: postado em 31/12/2026 (arquivo minha-sombra-ep1.mp4)
