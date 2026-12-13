# Laboratorio: un gioco 3D con l'IA, in Google Colab

Slide interattive per la lezione **pratica** al **corso di Intelligenza Artificiale della LM-52 (UNINT)**: 90 minuti,
Elena e Luca. La teoria su vibe coding e Claude gli studenti l'hanno già fatta in un'altra lezione: qui ognuno costruisce
da solo, sul proprio PC, un gioco 3D in **Google Colab** con **Gemini**, gratis.

## Come si usano
- **→ / spazio**: avanti (le parti con l'animazione compaiono una alla volta) · **←**: indietro
- **N**: note per chi parla (chi parla, minuti, cosa dire e cosa fare)
- **T**: cronometro della lezione (in basso a destra, con il totale previsto)
- **F**: schermo intero · **Indice**: salta a una slide · `#5` nell'indirizzo apre la slide 5
- Ogni richiesta e ogni cella ha il suo pulsante **Copia**: gli studenti aprono le slide sul proprio PC e copiano da lì.

I nomi dei relatori si cambiano in cima a `slide.js` (`SPEAKERS`). Ogni slide nelle note dice se parla **A**, **B** o entrambi.

## Scaletta (89 minuti)
| Parte | Min | Cosa si fa |
|---|---|---|
| Apertura | 9 | titolo; cosa faremo e tre regole (una richiesta alla volta, prova sempre, tieni la cella che funziona); preparazione di Colab e Gemini |
| Il gioco a tappe | 39 | cinque tappe uguali per tutti: **mondo**, **personaggio**, **monete e punteggio**, **nemico e fine partita**, **rifinitura** (timer, camera, suono) |
| Caccia all'errore | 6 | una cella con un errore voluto da scoprire giocando e far correggere a Gemini descrivendolo bene |
| Fase libera | 25 | idee copiabili per trasformare il gioco (aspetto, regole, difficoltà, interfaccia e suono); farsi spiegare il codice |
| Chiusura | 10 | alcuni studenti mostrano il proprio gioco; cosa portare a casa |

Ogni tappa ha la stessa struttura: la richiesta da copiare, **Funziona se…** (cosa controllare), **Se non va**
(cosa scrivere a Gemini) e la **cella di recupero**, cioè il gioco già pronto a quella tappa, per chi resta indietro.

## Come funziona il gioco in Colab
Colab mostra l'HTML restituito da una cella Python (`IPython.display.HTML`): così un gioco three.js gira dentro il
notebook senza installare niente. La richiesta della tappa 1 contiene i vincoli tecnici che servono (three.js 0.160 da
jsdelivr, una sola cella, riquadro di 480 px che riceve i tasti dopo un clic). Serve la connessione a internet.

Le celle di recupero nascono tutte da un unico modello in `demos/lab.js` (`GIOCO`): ogni riga che finisce con `//@N`
compare dalla tappa N in poi; `//@Nbug` e `//@Nok` distinguono la versione con l'errore voluto. Sono state provate
tutte: movimento, bordo del prato, monete, vittoria, sconfitta, R per ricominciare, timer.

**Nessun abbonamento.** Colab gratuito con il runtime standard (niente GPU né Colab Pro), three.js gratuito, nessuna chiave
API. Gemini in Colab risulta disponibile anche senza abbonamento, con limiti di uso (per maggiorenni, nei Paesi
supportati), ma **va verificato prima** con un account Google personale gratuito: gli account istituzionali possono
averlo disattivato. Alternative gratuite: gemini.google.com in un'altra scheda, oppure le celle di recupero.

## Avviarle sul PC
```powershell
powershell -ExecutionPolicy Bypass -File serve.ps1
```
poi apri http://localhost:8070/lezione-unint/.

Online (dopo la pubblicazione su GitHub Pages): `https://et3-coder.github.io/gioco_visore/lezione-unint/`.
GitHub Pages fa tenere i file in cache al browser per 10 minuti: dopo ogni modifica cambiate il numero `?v=` in
`index.html`, in cima a `slide.js` e in `demos/lab.js`, così si scarica subito la versione nuova.

## File
```
index.html     pagina, barra in basso
slide.js       tutte le slide (testi, note, tempi) e il motore
slide.css      stile
util.js        aiuti: copia negli appunti e altre funzioni comuni
demos/lab.js   le tappe (TAPPE), il modello del gioco (GIOCO) e le celle di recupero, l'errore voluto, le idee della fase libera
```
