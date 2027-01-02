# Guia de edição das gameplays (terror, PS4, voz por cima, sem facecam)

Leia antes de editar qualquer gameplay. Vale para o TikTok e o YouTube.
Cada técnica tem um selo: **[ainda a testar]** ou **[confirmado nos vídeos dele]**. Por enquanto nenhuma foi confirmada.

## 1. Regras do estilo dele (não mudar)
- Preservar a personalidade, as falas e as reações espontâneas dele.
- Um corte nunca interrompe uma fala. Na dúvida, deixar a fala inteira.
- Ritmo dinâmico, mas com silêncio e tensão mantidos no terror.
- Humor natural, sem forçar piada.
- Efeito só quando melhora a cena.
- Nunca inventar fala, acontecimento ou reação. Texto na tela só diz o que acontece de verdade.
- Legendas legíveis no celular.

## 2. O que funciona

### Abertura com trecho do próprio vídeo (vídeo longo) [ainda a testar]
- **Quando:** vídeo de 30 a 50 min que começa devagar (menu, carregamento, explicação).
- **Como:**
  1. Achar um momento forte que se entenda sem contexto: perigo chegando, perseguição ou fala engraçada.
  2. Usar de 4 a 10 s e cortar logo antes do desfecho, para deixar a pergunta "e aí?". Não entregar o maior susto.
  3. Se ele estiver falando, a frase entra inteira.
  4. Cortar direto para o começo do jogo, sem vinheta. O momento completo continua no lugar dele, mais à frente.
- **Escolha do trecho:** perguntar "quem nunca viu este jogo vai querer saber como termina?". Se não, trocar.
- **Fontes:** Derek Lieu, editor de trailers de jogos (texto "The Cold Open"); ajuda do YouTube, que sugere testar estilos nos primeiros 30 s e levar conteúdo forte mais para o começo. A duração de 4 a 10 s é ponto de partida nosso, não regra das fontes.

### Começar no meio da ação (Shorts e TikTok) [ainda a testar]
- **Quando:** todo clipe curto.
- **Como:**
  1. O primeiro quadro já mostra a ameaça, a situação estranha ou a ação. Nada de tela preta, menu ou caminhada.
  2. A voz dele entra logo no início, com a frase inteira mais forte do trecho.
  3. Se o susto precisa de preparação, deixar só o mínimo que faz ele funcionar, já em tensão.
  4. Texto curto (até 6 ou 7 palavras) com a situação real, na tela desde o primeiro quadro.
- **Fontes:** TikTok para anunciantes: suspense, surpresa ou emoção nos 6 primeiros segundos e o assunto claro nos 3 primeiros. São dados de anúncios, então servem como pista, não como prova para gameplay.

### Chegar rápido ao jogo [ainda a testar]
- **Quando:** início do vídeo longo e trocas de fase.
- **Como:** cortar menu, carregamento, tela de fim de jogo e caminho repetido depois de morrer, sempre que ele não estiver falando nada que valha. Se houver fala boa por cima, manter.
- **Fonte:** Game Retention Study (Gavin Eisenbeisz, Two Star Games, 2023). O estudo não informa quantos vídeos usou, e menus pesam menos quando há comentário.

### Título, capa e início dizendo a mesma coisa [ainda a testar]
- **Como:** o que o título e a capa prometem aparece ou é citado nos primeiros 30 s.
- **Fonte:** ajuda do YouTube (momentos-chave de retenção).

### Execução em ffmpeg (testado em vídeo de exemplo)
Achar pausas perto do ponto de corte. Os tempos saem contados a partir do `-ss`, então somar esse valor:
```
ffmpeg -ss 1200 -t 60 -i in.mp4 -af silencedetect=noise=-28dB:d=0.25 -f null -
```
O som do jogo vem junto com a voz: o filtro acha trecho baixo, não fim de fala. Ajustar o `noise` a cada vídeo e conferir ouvindo.

Colocar o trecho GI a GF na frente e começar o vídeo em INI (segundos):
```
IN=in.mp4; GI=1230; GF=1237.5; INI=12
D=$(echo "$GF-$GI-0.05" | bc)
ffmpeg -i "$IN" -filter_complex "
[0:v]trim=$GI:$GF,setpts=PTS-STARTPTS[v0];
[0:a]atrim=$GI:$GF,asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st=$D:d=0.05[a0];
[0:v]trim=start=$INI,setpts=PTS-STARTPTS[v1];
[0:a]atrim=start=$INI,asetpts=PTS-STARTPTS,afade=t=in:d=0.02[a1];
[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" \
-map "[v]" -map "[a]" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p \
-c:a aac -b:a 192k -movflags +faststart com-gancho.mp4
```
Os fades curtos evitam estalo na emenda. Depois de montar: ouvir 3 s antes e 3 s depois de cada emenda, e conferir se áudio e vídeo têm a mesma duração.
Referência: documentação de filtros do ffmpeg (trim, atrim, concat, silencedetect).

## 3. O que não funciona ou evitar
- Saudação, vinheta ou logo antes de qualquer coisa acontecer.
- Abrir com vários segundos de cenário vazio, menu ou tela preta.
- Mostrar o melhor susto inteiro na abertura: tira a força dele depois.
- Repetir o mesmo tipo de susto muitas vezes: o efeito cai a cada repetição (Game Retention Study).
- Gancho que promete algo que o vídeo não tem.
- Encher os primeiros segundos de zoom e efeito. É dica comum, mas sem base boa e contra o estilo dele.
- Cortar todo silêncio: no terror, a pausa antes do susto faz parte da cena.

## 4. Próximo teste
**No próximo clipe curto, começar no meio da ação, com a voz dele já no primeiro segundo.**
- Manter o resto parecido com os anteriores (duração próxima, mesmo estilo de legenda) para dar para comparar.
- Olhar: quanto do público continua aos 3 s e o tempo médio assistido, contra clipes de duração parecida.
- Um vídeo só não prova nada. Repetir em pelo menos 3 antes de marcar como confirmado.

## 5. Diário
- 01/01/2027 | Gancho dos primeiros segundos | Nos 3 clipes recentes do TikTok, a maior parte do público sai antes dos 3 s. São poucas visualizações, então a queda é clara, mas a causa não: falta ver as aberturas. Os números do YouTube não carregaram (limite diário do conector).

Temas ainda não feitos: cortes em volta da fala; tensão e silêncio; mixagem de voz e jogo; efeitos sonoros; zoom e efeitos visuais; humor; legendas no celular; estrutura de vídeos longos; longo para Shorts e TikTok; gravação no PS4; técnicas de ffmpeg.

## Fontes
- Ajuda do YouTube, momentos-chave de retenção: https://support.google.com/youtube/answer/9314415
- TikTok, boas práticas de criativos: https://ads.tiktok.com/help/article/creative-best-practices
- Game Retention Study: https://docs.google.com/document/d/1D4ZcUCErHkwATVYicddPUOBJMljW4lYo3HBW53uqdHQ/mobilebasic
- Derek Lieu, "The Cold Open": boletim por e-mail do autor
- Filtros do ffmpeg: https://ffmpeg.org/ffmpeg-filters.html
