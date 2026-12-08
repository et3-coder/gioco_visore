# Videogiochi nei mondi virtuali con il vibe coding

Slide interattive per la lezione al **corso di Intelligenza Artificiale della LM-52 (UNINT)**: 90 minuti, due relatori.
Gli studenti sono principianti di programmazione e usano **Google Colab** sul proprio PC.

## Come si usano
- **→ / spazio**: avanti (le parti con l'animazione compaiono una alla volta) · **←**: indietro
- **N**: note per chi parla (chi parla, minuti, cosa dire e cosa fare nella demo)
- **T**: cronometro della lezione (in basso a destra, con il totale previsto)
- **F**: schermo intero · **Indice**: salta a una slide · `#12` nell'indirizzo apre la slide 12
- Nelle demo 3D: **clic sulla scena**, poi frecce (e spazio); **Esc** per tornare alle frecce delle slide.

I nomi dei relatori si cambiano in cima a `slide.js` (`SPEAKERS`). Ogni slide nelle note dice se parla **A**, **B** o entrambi.

## Scaletta (circa 85 minuti + margine)
Non c'è una parte introduttiva su cosa sia un LLM: gli studenti la conoscono già dal corso.
Stile accademico sobrio: fondo bianco, un solo colore d'accento, numeri al posto delle icone, piè di pagina con corso e numero di slide.

| Parte | Min | Chi | Cosa c'è di interattivo |
|---|---|---|---|
| Apertura | 3 | A+B | titolo e programma |
| Vibe coding | 21 | A | slider del dettaglio del prompt; **simulatore**: richieste a parole → codice three.js (righe nuove evidenziate) → scena 3D giocabile, con un **errore voluto** da trovare |
| Mondi virtuali | 15 | B | spettro realtà–virtualità; WebXR; **anatomia di un mondo 3D** (interruttori per scena, camera, luci, oggetti, game loop, fisica, input, vista del visore) |
| Il nostro caso | 17 | B | *I tre amici robot* (pulsante per aprirlo); **come l'abbiamo creato con Claude Code**: ricostruzione cliccabile della scheda Code e la sessione vera in cui è nato il gioco (richieste reali, errori e correzioni); chi ha fatto cosa |
| Laboratorio | 22 | A+B | **costruttore di prompt** per Gemini in Colab, prompt per iterare, cella di partenza pronta (tutto con il pulsante Copia). Tutto gratuito |
| Chiusura | 7 | A | responsabilità, **quiz** per alzata di mano, riepilogo |

## Il laboratorio in Colab
Colab mostra l'HTML restituito da una cella Python (`IPython.display.HTML`): così un gioco three.js gira dentro il
notebook senza installare niente. Il prompt generato chiede a Gemini proprio questo formato; la slide “Piano B” ha una
cella già funzionante da copiare. Serve la connessione a internet (three.js arriva da jsdelivr).
Prima della lezione conviene provare un prompt in Colab, perché l'interfaccia di Gemini in Colab cambia spesso.

**Nessun abbonamento.** Colab gratuito con il runtime standard (niente GPU né Colab Pro), three.js gratuito, nessuna chiave
API; il prompt lo chiede esplicitamente. Gemini in Colab risulta disponibile anche senza abbonamento, con limiti di uso
(per maggiorenni, nei Paesi supportati), ma va verificato prima con un account Google personale gratuito: gli account
istituzionali possono averlo disattivato. Alternative gratuite: gemini.google.com in un'altra scheda, oppure la cella di
partenza, che funziona senza nessuna IA.

## Avviarle sul PC
```powershell
powershell -ExecutionPolicy Bypass -File serve.ps1
```
poi apri http://localhost:8070/lezione-unint/ (il server serve tutta la cartella, così funzionano anche i link a
`../robot-vr/`). Le scene 3D usano three.js da internet: senza rete il resto delle slide funziona.

Online (dopo la pubblicazione su GitHub Pages): `https://et3-coder.github.io/gioco_visore/lezione-unint/`.
GitHub Pages fa tenere i file in cache al browser per 10 minuti: dopo ogni modifica cambiate il numero `?v=` in `index.html`, in cima a `slide.js` e nelle demo, così si scarica subito la versione nuova.

## File
```
index.html          pagina, barra in basso, importmap di three.js
slide.js            tutte le slide (testi, note, tempi) e il motore
slide.css           stile
util.js             aiuti: evidenziazione del codice, diff, carte da girare, copia, caricamento di three.js
demos/vibesim.js    il simulatore di vibe coding (regole in interpret(), codice in codeFor())
demos/anatomy.js    l'anatomia di un mondo 3D
demos/colab.js      costruttore di prompt, prompt per iterare, cella di partenza (STARTER)
demos/claudecode.js schermata vera della scheda Code con le zone cliccabili in ZONES; img/claude-code.png resta solo sul PC (non è in Git), online la slide mostra un avviso
```
