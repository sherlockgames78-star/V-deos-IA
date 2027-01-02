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

### Cortar no fim da frase, com folga [ainda a testar]
- **Quando:** todo corte perto da voz dele, no vídeo longo e no curto.
- **Como:**
  1. Cortar só quando a frase acabou e o tom da voz desceu. Nunca no meio, nem comendo a última letra.
  2. Deixar folga: cerca de 0,3 s antes e 0,5 s depois da fala. No terror, deixar mais. São valores de partida nossos.
  3. Respiração fica inteira ou sai inteira. Não deixar duas seguidas na emenda.
  4. Riso, grito, susto e suspiro contam como fala: não cortar.
  5. Não mudar o sentido: não juntar pedaços de frases diferentes nem colar uma reação em outra cena.
- **Fontes:** guia da rádio KPFA (emendas ruins); Ask.Audio (fades de cerca de 10 ms e respiração natural).

### Tirar a espera antes, guardar a pausa da reação [ainda a testar]
- **Quando:** ele vê algo estranho, demora e reage; ou anda muito até a cena.
- **Como:** encurtar a caminhada vazia antes. Do momento em que a coisa aparece até o fim da reação, não cortar nada: essa pausa faz a graça e o susto.
- **Teste rápido:** se o trecho não tem fala, pista, ameaça nem clima crescendo, pode sair. Na dúvida, fica.
- **Fonte:** Creator Handbook, sobre a edição do canal Neebs Gaming.

### Execução: cortes que respeitam a fala (testado com voz sintética, falta testar com a dele)
1. Achar o tempo de cada palavra com o `faster-whisper` (Python, roda sem placa de vídeo; precisa de internet para instalar e baixar o modelo):
```
import json
from faster_whisper import WhisperModel
seg, _ = WhisperModel("small", device="cpu", compute_type="int8").transcribe(
    "in.mp4", language="pt", word_timestamps=True)
json.dump([[w.start, w.end] for s in seg for w in s.words], open("falas.json", "w"))
```
2. Escrever em `cortes.json` o que tirar, em segundos: `[[310, 342.5], [900, 915]]`.
3. Rodar `python3 cortes.py in.mp4 out.mp4`. Ele encolhe ou recusa o corte que encosta em fala. Serve para vídeo de 30 quadros; se for outro, mudar `FPS`.
```
import json, subprocess, sys
ent, sai = sys.argv[1], sys.argv[2]
falas = json.load(open("falas.json"))    # [[inicio, fim], ...] de cada palavra
cortes = json.load(open("cortes.json"))  # [[inicio, fim], ...] trechos a tirar
ANTES, DEPOIS, MIN, FPS = 0.3, 0.5, 0.7, 30
dur = float(subprocess.check_output(["ffprobe","-v","error","-show_entries",
    "format=duration","-of","csv=p=0",ent]))
ok = []
for a, b in sorted(cortes):
    livres = [(a, b)]                     # tira do corte tudo que encosta em fala
    for i, f in falas:
        i, f = i-ANTES, f+DEPOIS
        livres = [p for x, y in livres for p in ((x, min(y, i)), (max(x, f), y)) if p[1] > p[0]]
    livres = [(round(x*FPS)/FPS, round(y*FPS)/FPS) for x, y in livres if y-x >= MIN]
    print(f"{a}-{b} ->", [(round(x,2), round(y,2)) for x, y in livres] or "RECUSADO (fala)")
    ok += livres
fica, t = [], 0.0
for x, y in ok:
    if x > t: fica.append((t, x))
    t = max(t, y)
if t < dur: fica.append((t, dur))
g = ""
for n, (x, y) in enumerate(fica):
    g += f"[0:v]trim={x:.4f}:{y:.4f},setpts=PTS-STARTPTS[v{n}];"
    g += (f"[0:a]atrim={x:.4f}:{y:.4f},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,"
          f"afade=t=out:st={y-x-0.01:.4f}:d=0.01[a{n}];")
g += "".join(f"[v{n}][a{n}]" for n in range(len(fica))) + f"concat=n={len(fica)}:v=1:a=1[v][a]"
open("grafo.txt", "w").write(g)
subprocess.check_call(["ffmpeg","-v","error","-y","-i",ent,"-filter_complex_script","grafo.txt",
    "-map","[v]","-map","[a]","-r",str(FPS),"-c:v","libx264","-crf","18","-pix_fmt","yuv420p",
    "-c:a","aac","-b:a","192k","-movflags","+faststart",sai])
t = 0
for x, y in fica[:-1]:
    t += y-x; print(f"ouvir a emenda em {t:.2f}s")
```
4. O whisper pode errar tempos e não marca grito nem riso. Antes de tirar, medir cada trecho e ouvir os que têm pico bem acima dos outros:
```
ffmpeg -ss 310 -to 342.5 -i in.mp4 -vn -af volumedetect -f null -
```
5. Ouvir 3 s antes e 3 s depois de cada emenda que o script listar. Se o som do jogo pular (música, chuva), mudar o ponto do corte.

Sem o whisper, usar o `silencedetect` abaixo e ouvir todos os cortes, um por um.

### Execução em ffmpeg: pausas e abertura (testado em vídeo de exemplo)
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
- Cortador automático de silêncio (como o auto-editor) direto no vídeo: no modo por volume ele não separa voz de som do jogo. Pode guardar barulho e jogar fora fala baixa ou tensão.
- Corte seco no meio da música ou de um som contínuo do jogo: a emenda aparece mesmo sem cortar fala.

## 4. Próximo teste
**No próximo clipe curto, começar no meio da ação, com a voz dele já no primeiro segundo.**
- Continua valendo: ainda não saiu clipe novo depois que este teste foi proposto, e a saída nos primeiros segundos segue como o ponto mais fraco.
- Terminar o clipe no fim de uma frase ou reação, nunca no meio.
- Manter o resto parecido com os anteriores (duração próxima, mesmo estilo de legenda) para dar para comparar.
- Olhar: quanto do público continua aos 3 s e o tempo médio assistido, contra clipes de duração parecida.
- Um vídeo só não prova nada. Repetir em pelo menos 3 antes de marcar como confirmado.

## 5. Diário
- 01/01/2027 | Gancho dos primeiros segundos | No TikTok a maioria sai antes dos 3 s, mas a causa não está provada. YouTube sem dados (limite do conector).
- 02/01/2027 | Cortes em volta da fala | Guiar o corte pelo tempo das palavras, com folga, e não pelo volume. Mesmos 3 clipes no TikTok, com poucas visualizações e durações diferentes: não dá para concluir nada sobre cortes. YouTube de novo sem dados (limite diário do conector).

Temas ainda não feitos: tensão e silêncio; mixagem de voz e jogo; efeitos sonoros; zoom e efeitos visuais; humor; legendas no celular; estrutura de vídeos longos; longo para Shorts e TikTok; gravação no PS4; técnicas de ffmpeg.

## Fontes
- Ajuda do YouTube, momentos-chave de retenção: https://support.google.com/youtube/answer/9314415
- TikTok, boas práticas de criativos: https://ads.tiktok.com/help/article/creative-best-practices
- Game Retention Study: https://docs.google.com/document/d/1D4ZcUCErHkwATVYicddPUOBJMljW4lYo3HBW53uqdHQ/mobilebasic
- Derek Lieu, "The Cold Open": boletim por e-mail do autor
- Filtros do ffmpeg: https://ffmpeg.org/ffmpeg-filters.html
- KPFA, como ouvir emendas ruins: https://kpfa.org/?p=339139
- Ask.Audio, edição de voz: https://ask.audio/articles/6-tips-for-vocal-editing
- Creator Handbook, edição do Neebs Gaming: https://www.creatorhandbook.net/how-neebs-gaming-edits-videos-to-make-them-funnier-and-how-you-can-too/
- faster-whisper: https://github.com/SYSTRAN/faster-whisper
- auto-editor: https://github.com/WyattBlue/auto-editor
