// Slide della lezione "Videogiochi nei mondi virtuali con il vibe coding" (UNINT, LM-52, corso di IA).
// 90 minuti, due relatori. Frecce per avanzare, N per le note, F per lo schermo intero, T per il cronometro.
// Nessun dato viene salvato: il quiz resta solo nella pagina aperta.
import { $, $$, esc, flipCards, bindFlips } from './util.js?v=20261208';
import * as vibesim from './demos/vibesim.js?v=20261208';
import * as anatomy from './demos/anatomy.js?v=20261208';
import * as colab from './demos/colab.js?v=20261208';
import * as claudecode from './demos/claudecode.js?v=20261208';

// Nomi di chi parla: cambiateli qui (A e B compaiono nelle note di ogni slide)
const SPEAKERS = { A: 'Elena', B: 'Luca' };
const COURSE = 'Corso di Intelligenza Artificiale · LM-52 · UNINT';
const FOOTER = 'UNINT · LM-52 · Corso di Intelligenza Artificiale';
const ONLINE = 'https://et3-coder.github.io/gioco_visore/lezione-unint/';

const who = (k) => (k === 'AB' ? `${SPEAKERS.A} e ${SPEAKERS.B}` : SPEAKERS[k]);
const nn = (k) => String(k).padStart(2, '0');
const head = (eyebrow, title) => `<div class="head"><p class="eyebrow">${eyebrow}</p><h2>${title}</h2></div>`;
const card = (n, title, text, extra = '') => `<div class="card ${extra}">${n ? `<span class="num">${n}</span>` : ''}<h3>${title}</h3>${text ? `<p>${text}</p>` : ''}</div>`;
// passi in fila, numerati, separati da frecce sottili
const flow = (items) => `<div class="flow grow">${items.map(([t, d], k) => `${k ? '<span class="arrow frag">→</span>' : ''}<div class="card frag"><span class="num">${nn(k + 1)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`;
// linea del tempo cliccabile: show(k) viene chiamata al clic
function timeline(root, id, labels, show) {
  const box = $('#' + id, root);
  box.innerHTML = labels.map((t, k) => `<button><span class="ico">${nn(k + 1)}</span>${t}</button>`).join('');
  const sel = (k) => { show(k); $$('button', box).forEach((b, i) => b.classList.toggle('sel', i === k)); };
  $$('button', box).forEach((b, i) => (b.onclick = () => sel(i)));
  sel(0);
}

// ---------------- quiz finale ----------------
const QUIZ = [
  // la risposta giusta non è mai la più lunga e cambia posizione: le altre sono plausibili, non assurde
  { q: 'Nel vibe coding, cosa NON si può delegare all’IA?', o: ['Scrivere il codice di un intero gioco, dall’inizio alla fine', 'Scegliere le librerie da usare', 'Verificare che il risultato faccia ciò che serve'], a: 2, why: 'L’IA può scrivere il codice e proporre le librerie; provare il risultato e prendersene la responsabilità resta a chi la usa.' },
  { q: 'Il gioco non funziona. Quale richiesta aiuta di più l’IA?', o: ['“Con ← il cubo resta fermo: dovrebbe andare a sinistra.”', '“Il codice non funziona: ricontrolla tutto con attenzione e riscrivilo meglio.”', '“Correggi tutti gli errori.”'], a: 0, why: 'Cosa ho fatto, cosa è successo, cosa mi aspettavo: è un buon bug report. Un ordine generico costringe l’IA a indovinare cosa non va.' },
  { q: 'Nella demo, perché il cubo “che ruota” restava fermo?', o: ['Mancava la luce nella scena', 'Usava = invece di +=', 'Il game loop non era stato avviato con setAnimationLoop'], a: 1, why: 'cubo.rotation.y = 0.01 assegna sempre lo stesso angolo; += 0.01 lo fa crescere a ogni fotogramma.' },
  { q: 'Che cos’è il game loop?', o: ['L’elenco dei livelli che il giocatore sblocca uno dopo l’altro', 'Il ciclo che fa ricominciare la partita', 'Una funzione eseguita a ogni fotogramma'], a: 2, why: 'Aggiorna e ridisegna la scena circa 60 volte al secondo sul PC, 72-120 nel visore.' },
  { q: 'Che cos’è WebXR?', o: ['Un motore grafico per creare modelli 3D da usare nei visori', 'Uno standard per usare VR e AR dal browser', 'L’app di Meta per i giochi del Quest'], a: 1, why: 'Basta un sito https: il browser del visore lo apre e mostra “Entra in VR”.' },
  { q: 'Perché il visore disegna la scena due volte?', o: ['Una per occhio, per dare profondità', 'Per raddoppiare la risoluzione e rendere l’immagine più nitida', 'Per avere già pronto il fotogramma successivo e non rallentare'], a: 0, why: 'È la stereoscopia: due punti di vista leggermente diversi, come i nostri due occhi.' },
  { q: 'Perché il prompt del laboratorio indica “three.js 0.160 da jsdelivr”?', o: ['Perché Gemini conosce solo quella', 'Per evitare codice che in Colab non gira', 'Perché le versioni più recenti di three.js richiedono una licenza'], a: 1, why: 'Senza vincoli l’IA può usare file locali, importmap o versioni diverse: dentro una cella di Colab spesso non funzionano.' },
];

// ---------------- la sessione vera in cui è nato il gioco (19 novembre 2026) ----------------
// Le frasi tra virgolette sono le nostre richieste reali, con i refusi corretti.
const SESSION = [
  ['La ricerca', '“Vorrei creare un gioco per dei bambini con i robot Loona, Emo e Aibi: per ora cercali online per capire come sono fatti e che funzioni hanno.”',
    'Ha cercato sul web schede e immagini dei tre robot e ne ha riassunto forma, misure e funzioni. Nessuna riga di codice, ancora.'],
  ['Immersivo', '“Possiamo renderlo immersivo?”',
    'Ha proposto WebXR con three.js: lo stesso gioco nel browser del PC e nel visore, con il pulsante “Entra in VR”.'],
  ['Robot fedeli', '“Prendi dalla cartella le immagini dei robot e rendili più realistici.”<br><br>“Non ci siamo proprio: vorrei che venissero riprodotti in maniera fedelissima, ora sembrano dei giocattoli.”',
    'Ha provato a ricavare la forma 3D direttamente dalle foto, poi ad aggiungere le articolazioni per farli muovere.'],
  ['L’errore', '“Vedi cosa hai combinato? Ti sembra normale e bello?”',
    'Ha ammesso che quel metodo funzionava solo guardando di fronte: dall’alto, dove sta il bambino, i pezzi sembravano sciolti. L’ha abbandonato e ha ricostruito i robot <b>misurando ogni parte sulle foto</b> (pixel → centimetri, colori campionati), controllandoli dal punto di vista del giocatore.'],
  ['Il visore', '“Adesso vorrei provarlo sul visore, guidami.”<br><br>Poi, dal Quest: <i>the specified session configuration is not supported</i>',
    'Ha spiegato i passi. Per l’errore ha fatto ripartire la VR con richieste via via più semplici, dichiarando che <b>non poteva provarlo sul visore</b>: la prova l’abbiamo fatta noi.'],
  ['Il push', '“Io sto per pushare: mi fai un check per vedere se ci sono segreti?”<br><br>“Se ci sono dati che non servono più possiamo eliminarli.”',
    'Ha controllato i file (nessuna chiave o password) e ha tolto dal repository le foto e le impostazioni locali. Il push l’abbiamo fatto noi.'],
  ['I livelli', '“Vorrei che il gioco fosse solo il numero 1 ma a più livelli di difficoltà, che aumenta man mano.”<br><br>“In ogni livello si deve andare sia a destra che a sinistra, perché sennò è troppo semplice.”',
    'Livelli a difficoltà crescente, un robot diverso per livello, una scala per passare da un livello all’altro.'],
  ['Nuove modalità', '“Ci aggiungerei anche azioni tipo balla, parla… che ne pensi?”<br><br>“Aggiungi una terza modalità in cui si può interagire con i robot accarezzandoli, prendendoli con i joystick.”',
    'Il palco con balli e musica, la modalità “coccole e lanci”, poi il guardaroba e un laboratorio con due robot nuovi. Ogni modalità: prima il piano, poi il codice.'],
  ['Le regressioni', '“Il tasto torna indietro e le modalità VR non sono identiche a quelle del browser.”<br><br>“Si è persa la voce dei robot.”',
    'Ha cercato cosa era cambiato e ha corretto. Ogni funzione nuova può rompere una vecchia: dopo ogni modifica, il gioco va riprovato tutto.'],
];

// ---------------- le slide ----------------
const SLIDES = [
  // ===== Apertura =====
  {
    sec: 'Apertura', cls: 'dark',
    html: () => `<div class="col grow" style="justify-content:center;gap:30px">
        <p class="eyebrow">${COURSE}</p>
        <h1>Videogiochi nei mondi virtuali<br>con il <span class="hl">vibe coding</span></h1>
        <div class="rule"></div>
        <p class="big muted">Dall’idea al visore: come si crea un gioco 3D e VR descrivendolo a un’intelligenza artificiale</p>
        <p class="speakers">${esc(SPEAKERS.A)} &nbsp;·&nbsp; ${esc(SPEAKERS.B)}</p>
      </div>`,
    notes: { t: 1, who: 'AB', text: 'Presentatevi. Premete T per far partire il cronometro della lezione (in basso a destra). Tasto N per queste note, F per lo schermo intero.' },
  },
  {
    sec: 'Apertura',
    html: () => `${head('Programma', 'Struttura della lezione')}
      <div class="agenda grow">
        ${[['Vibe coding', 'Programmare descrivendo: definizione, metodo, demo dal vivo', '21′'],
          ['Mondi virtuali', 'Realtà virtuale e mista, WebXR, com’è fatto un mondo 3D', '15′'],
          ['Il nostro caso', 'Un gioco VR vero e come l’abbiamo creato con Claude Code', '17′'],
          ['Laboratorio in Google Colab', 'Il vostro gioco 3D con Gemini, senza abbonamenti', '22′'],
          ['Limiti e verifica', 'Responsabilità e quiz finale', '7′']]
          .map(([t, d, m], k) => `<div class="arow frag"><span class="num">${nn(k + 1)}</span><div><h3>${t}</h3><p class="muted">${d}</p></div><span class="min">${m}</span></div>`).join('')}
      </div>`,
    notes: { t: 2, who: 'A', text: 'Freccia → fa comparire le parti una alla volta. Anticipate che nel laboratorio useranno Colab sul loro PC: chi vuole può aprirlo già adesso (colab.research.google.com).' },
  },

  // ===== Vibe coding =====
  {
    sec: 'Vibe coding', cls: 'dark',
    html: () => `<div class="col grow" style="justify-content:center;gap:34px">
        <p class="eyebrow">Vibe coding</p>
        <h1>Descrivi quello che vuoi.<br><span class="hl">L’IA scrive il codice.</span></h1>
        <div class="rule"></div>
        <p class="big muted" style="max-width:1250px">Il termine è stato proposto da Andrej Karpathy a febbraio 2025: programmare “seguendo le vibrazioni”, parlando con l’IA, provando il risultato e chiedendo modifiche, senza guardare quasi mai il codice.</p>
        <p class="big frag">Per chi non programma è una porta d’ingresso. Per chi programma è un acceleratore. <span class="hl">Per tutti richiede spirito critico.</span></p>
      </div>`,
    notes: { t: 2, who: 'A', text: 'Karpathy è stato tra i fondatori di OpenAI e responsabile dell’IA di Tesla. Distinzione utile: “vibe coding” in senso stretto = non leggere il codice; nella pratica conviene almeno capirlo a grandi linee, ed è quello che farete nel corso di Python.' },
  },
  {
    sec: 'Vibe coding',
    html: () => `${head('Il ciclo', 'Come si lavora, in quattro passi')}
      ${flow([['Descrivi', 'Cosa vuoi, dove, come si comporta'], ['Genera', 'L’IA scrive o modifica il codice'], ['Prova', 'Esegui e gioca: fa quello che volevi?'], ['Correggi', 'Descrivi cosa non va, con precisione']])}
      <p class="big center frag">Poi si ricomincia: <b>una modifica alla volta</b>, salvando le versioni che funzionano.</p>`,
    notes: { t: 2, who: 'A', text: 'Insistete su “una modifica alla volta”: se chiedi dieci cose insieme e qualcosa si rompe, non sai quale. E sul salvare le versioni: nei nostri progetti usiamo Git, ma anche una copia del notebook va bene.' },
  },
  {
    sec: 'Vibe coding',
    html: () => `${head('Gli strumenti', 'Dove si fa il vibe coding')}
      <div class="grow" style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px;align-content:center">
        ${card('01', 'Chatbot', 'Gemini, ChatGPT, Claude…<br>Si chiede, si copia il codice, si prova altrove.', 'frag')}
        ${card('02', 'Assistente nel notebook', '<b>Gemini in Google Colab</b>: scrive e corregge le celle dove le esegui. Gratuito con un account Google, con limiti di uso. Lo userete oggi.', 'accent frag')}
        ${card('03', 'Agenti di programmazione', 'Claude Code, Cursor, Copilot…<br>Leggono e modificano interi progetti, eseguono comandi.', 'frag')}
        ${card('04', 'Generatori di app', 'Piattaforme che creano e pubblicano un’app intera da una descrizione.', 'frag')}
      </div>
      <p class="big center frag">Il nostro gioco è nato con un <b>agente di programmazione</b>: lo vedremo nel caso di studio.</p>`,
    notes: { t: 2, who: 'A', text: 'Non serve fare la classifica degli strumenti: cambiano ogni pochi mesi. Il ciclo descrivi-genera-prova-correggi resta lo stesso.' },
  },
  {
    sec: 'Vibe coding',
    html: () => `${head('Il prompt', 'Più dettagli, meno indovinelli')}
      <div class="card" style="gap:8px"><h3>Livello di dettaglio: <span id="prLev" class="hl"></span></h3><input type="range" id="prRange" min="0" max="3" step="1" value="0"></div>
      <div class="row grow">
        <div class="col"><p class="small">Il prompt</p><div class="prompt grow" id="prText" style="font-size:25px"></div></div>
        <div class="col"><p class="small">Cosa deve indovinare l’IA</p><div class="card grow" id="prGuess" style="justify-content:center"></div></div>
      </div>`,
    init(root) {
      const L = [
        ['vago', 'Fammi un gioco.', '<b>Da indovinare:</b> che genere? 2D o 3D? Che personaggio? Che obiettivo? Con quali tasti?<br><br><b>Risultato:</b> qualcosa di generico, diverso ogni volta.'],
        ['parziale', 'Fammi un gioco 3D con un robot che raccoglie monete.', '<b>Da indovinare:</b> dove si svolge? Come si muove? Quando si vince?<br><br><b>Risultato:</b> il tema è giusto, i dettagli sono a caso.'],
        ['buono', 'Fammi un gioco 3D in cui un robot si muove con le frecce su un’isola e raccoglie 10 monete. Mostra il punteggio in alto. Quando le ha prese tutte, scrivi “Hai vinto!”.', '<b>Specificato:</b> cosa, dove, come si gioca, quando si vince.<br><br><b>Risultato:</b> molto vicino a quello che hai in mente.'],
        ['ottimo', 'Fammi un gioco 3D in cui un robot si muove con le frecce su un’isola e raccoglie 10 monete. Mostra il punteggio in alto. Quando le ha prese tutte, scrivi “Hai vinto!”.\n\nUsa three.js in una sola cella di Google Colab. Commenta il codice in italiano: sto imparando.', '<b>In più:</b> lo strumento (three.js, Colab), il formato (una cella) e chi sei (un principiante).<br><br><b>Risultato:</b> codice che funziona dove lo userai, e che puoi capire.'],
      ];
      const r = $('#prRange', root);
      r.oninput = () => { const [n, p, g] = L[+r.value]; $('#prLev', root).textContent = n; $('#prText', root).textContent = p; $('#prGuess', root).innerHTML = `<p style="font-size:25px">${g}</p>`; };
      r.oninput();
    },
    notes: { t: 3, who: 'A', text: 'Spostate lo slider da “vago” a “ottimo” e commentate cosa cambia. Il prompt “ottimo” è quasi quello che useranno nel laboratorio.' },
  },
  {
    sec: 'Vibe coding',
    html: () => `${head('Demo dal vivo', 'Costruiamo un mondo 3D a parole')}${vibesim.html()}`,
    init: vibesim.init,
    notes: { t: 10, who: 'A', text: 'Fate proporre le richieste alla classe e scrivetele nel campo, oppure usate i suggerimenti. Ordine consigliato: prato → cubo che ruota → (il cubo NON ruota: aspettate che qualcuno se ne accorga, poi chiedete chi trova l’errore nel codice; “Mostra l’errore” lo evidenzia in rosso; il suggerimento bordato di rosso chiede la correzione) → monete → giocatore → salto → “Rendilo più bello” (l’IA chiede di essere più precisi) → tramonto → VR. Per giocare: clic sul riquadro 3D, poi frecce e spazio. Le righe evidenziate sono quelle nuove. È una simulazione: le risposte sono preparate, ma il codice mostrato è three.js vero e corrisponde alla scena.' },
  },
  {
    sec: 'Vibe coding',
    html: () => `${head('Cosa ci insegna la demo', 'Quattro abitudini di lavoro')}
      <div class="grow" style="display:grid;grid-template-columns:1fr 1fr;gap:20px;align-content:center">
        ${card('01', 'Piccoli passi', 'Una richiesta, una prova. Così sai sempre cosa ha rotto cosa.', 'frag')}
        ${card('02', 'Errori descritti bene', '“Cosa ho fatto, cosa è successo, cosa mi aspettavo.” Non “non va”.', 'frag')}
        ${card('03', 'Richieste concrete', '“Più bello” costringe l’IA a indovinare. “Luce da tramonto e nebbia” no.', 'frag')}
        ${card('04', 'Leggere il codice', 'Anche senza saper programmare, i commenti e i nomi aiutano a capire dov’è il problema.', 'frag')}
      </div>`,
    notes: { t: 2, who: 'A', text: 'Collegate ogni punto a un momento della demo appena fatta. Il quarto punto è il ponte con il corso di Python.' },
  },

  // ===== Mondi virtuali =====
  {
    sec: 'Mondi virtuali',
    html: () => `${head('Mondi virtuali', 'Dal mondo reale al mondo virtuale')}
      <div class="col grow" style="gap:20px;justify-content:center">
        <div class="spectrum"><span>reale</span><span>virtuale</span></div>
        <div class="tl" id="spBtns"></div>
        <div class="card grow" id="spInfo" style="justify-content:center"></div>
      </div>`,
    init(root) {
      const INFO = [
        ['Il mondo fisico', 'Nessun contenuto digitale. È il punto di partenza dello spettro (Milgram e Kishino, 1994).', 'Il tavolo, la stanza, le persone.'],
        ['Oggetti digitali sopra il mondo reale', 'Il digitale si sovrappone alla realtà, ma non interagisce davvero con essa.', 'Filtri dei social, Pokémon GO, navigatori con le frecce sulla strada.'],
        ['Il digitale “sa” dov’è il mondo reale', 'Il visore vede la stanza con le telecamere (passthrough) e capisce dove sono pavimento, pareti, tavoli.', 'Nel nostro gioco i robot camminano su un <b>tavolo vero</b> e il tabellone si appoggia sopra.'],
        ['Immersione completa', 'Il visore copre tutta la vista: tutto quello che vedi e senti è generato dal computer.', 'Giochi VR, simulazioni di addestramento, visite virtuali a musei e luoghi lontani.'],
      ];
      timeline(root, 'spBtns', ['Realtà', 'Realtà aumentata (AR)', 'Realtà mista (MR)', 'Realtà virtuale (VR)'], (k) => {
        const [t, d, e] = INFO[k];
        $('#spInfo', root).innerHTML = `<h3 style="font-size:36px">${t}</h3><p>${d}</p><p class="muted"><b>Esempi:</b> ${e}</p>`;
      });
    },
    notes: { t: 3, who: 'B', text: 'Cliccate le quattro tappe da sinistra a destra. Lo spettro “realtà-virtualità” è di Milgram e Kishino (1994). Il Meta Quest 3 fa sia VR sia realtà mista. Per il corso di Relazioni Internazionali potete citare usi in diplomazia culturale, formazione e simulazioni.' },
  },
  {
    sec: 'Mondi virtuali',
    html: () => `${head('WebXR', 'Un gioco VR che si apre come un sito')}
      ${flow([['Codice', 'HTML + JavaScript + three.js'], ['Pubblicazione', 'Un sito <b>https</b> (es. GitHub Pages, gratis)'], ['Browser del visore', 'Si apre l’indirizzo sul Quest'], ['“Entra in VR”', 'Un pulsante e si è dentro']])}
      <div class="row frag" style="gap:20px">
        <div class="card accent" style="flex:1"><h3>Vantaggi</h3><p>Nessuna app da installare, niente store, si aggiorna come un sito. Lo stesso codice gira sul PC (con il mouse) e nel visore.</p></div>
        <div class="card warn" style="flex:1"><h3>Limiti</h3><p>Meno potenza dei giochi installati; serve https; alcune funzioni dipendono dal browser del visore.</p></div>
      </div>`,
    notes: { t: 3, who: 'B', text: 'WebXR è lo standard del web per VR e AR. three.js lo supporta con due righe (renderer.xr.enabled = true e il VRButton): le avete viste comparire nella demo di prima con la richiesta “giocabile nel visore”.' },
  },
  {
    sec: 'Mondi virtuali',
    html: () => `${head('Demo', 'Anatomia di un mondo 3D')}${anatomy.html()}`,
    init: anatomy.init,
    notes: { t: 6, who: 'B', text: 'Accendete e spegnete gli interruttori uno alla volta e leggete il pezzo di codice: luci spente = tutto nero; “Oggetti” mostra i triangoli (wireframe); game loop spento = tutto si ferma; fisica spenta = la palla resta sospesa; camera = vista dall’alto; “Vista del visore” = due immagini, una per occhio (distanza esagerata apposta). Clic sulla scena e frecce per muovere il robot. Messaggio: sono questi i “mattoni” che chiederete all’IA nel laboratorio.' },
  },
  {
    sec: 'Mondi virtuali',
    html: () => `${head('Progettare per la VR', 'Cosa cambia rispetto allo schermo')}
      ${flipCards([
        { ico: '01', front: 'Comfort', sub: 'clic per girare', back: '<b>Mal di movimento:</b> se la camera si muove ma il corpo no, si sta male. Niente movimenti bruschi, frame rate alto (72+ fps), teletrasporto invece di camminare.' },
        { ico: '02', front: 'Scala reale', sub: 'clic per girare', back: 'In VR <b>1 unità = 1 metro</b>. Un tavolo è alto 75 cm, un robot giocattolo 20 cm: se sbagli le misure, il mondo sembra “strano”.' },
        { ico: '03', front: 'Interazione', sub: 'clic per girare', back: 'Niente tastiera: si <b>punta</b>, si <b>afferra</b>, si <b>tocca</b> con controller o mani. Pulsanti grandi, a portata di braccio.' },
        { ico: '04', front: 'Sessioni brevi', sub: 'clic per girare', back: 'Il visore è pesante e isola. Partite di 10-15 minuti, istruzioni anche a voce, qualcuno vicino a chi gioca.' },
      ], { cols: 4, height: 460 })}`,
    init: bindFlips,
    notes: { t: 3, who: 'B', text: 'Chiedete prima alla classe cosa immagina, poi girate le carte. Esempi dal nostro gioco: robot e tabellone con misure in centimetri (ricavate dalle foto dei robot veri), carte comando grandi, voce che legge le istruzioni.' },
  },

  // ===== Il nostro caso =====
  {
    sec: 'Il nostro caso',
    html: () => `${head('Caso di studio', 'I tre amici robot: coding per bambini in VR')}
      <div class="row grow">
        <div class="col" style="flex:1.2">
          <div class="grow" style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
            ${card('01', 'Carte comando', 'Avanti, gira, ripeti: si guida il robot fino al tesoro, con livelli di difficoltà crescente.')}
            ${card('02', 'Realtà mista', 'Tabellone e robot si appoggiano su un tavolo vero.')}
            ${card('03', 'Il palco', 'Coreografie con le carte azione: i robot ballano insieme, con la musica.')}
            ${card('04', 'Coccole, lanci, vestiti', 'Si toccano, si prendono e si lanciano con i controller; si vestono.')}
          </div>
        </div>
        <div class="col" style="gap:16px">
          <div class="card accent"><h3>In numeri</h3><p>circa <b>7.000</b> righe di JavaScript in 34 file<br>three.js + WebXR, nessuna app da installare<br>Gira su Meta Quest e su PC</p></div>
          <div class="card"><h3>Fatto con il vibe coding</h3><p>Ogni funzione è nata da una richiesta in italiano a un agente di programmazione, provata nel browser e nel visore, e corretta.</p></div>
          <a class="btn big" href="../robot-vr/" target="_blank" rel="noopener" style="text-align:center">Apri il gioco</a>
        </div>
      </div>`,
    notes: { t: 6, who: 'B', text: 'Aprite il gioco in una nuova scheda (funziona anche sul PC col mouse) e mostrate un livello e la modalità “Coccole e lanci”. Se avete il visore, potete proiettarlo con la trasmissione (casting) del Quest. Raccontate come l’avete provato con i bambini.' },
  },
  {
    sec: 'Il nostro caso',
    html: () => `${head('Lo strumento', 'Come l’abbiamo creato: Claude Code')}
      <div class="row grow">
        <div class="col" style="gap:16px">
          <div class="card"><h3>Un chatbot…</h3><p>risponde con del codice. Lo copi, lo incolli in un file, lo provi, torni in chat a dire cosa non va.</p></div>
          <div class="card accent"><h3>…un agente di programmazione</h3><p>lavora <b>dentro la cartella del progetto</b> sul nostro PC: legge e modifica i file, esegue comandi, apre il gioco in un browser per provarlo, salva le versioni con Git.</p></div>
          <p class="big frag">L’abbiamo usato nella scheda <b>Code</b> dell’app desktop di Claude, su Windows.</p>
        </div>
        <div class="col" style="gap:16px">
          <div class="card frag"><h3>Cosa fa l’agente</h3><ul><li>Scrive e modifica il codice</li><li>Prova il risultato e corregge i propri errori</li><li>Spiega cosa ha fatto e cosa non ha potuto verificare</li></ul></div>
          <div class="card frag"><h3>Cosa decidiamo noi</h3><ul><li>Cosa fare, per chi, con quale stile</li><li>Se il piano va bene</li><li>Quando salvare e pubblicare</li></ul></div>
          <div class="card warn frag"><h3>E per voi?</h3><p>Claude Code richiede un abbonamento a pagamento. <b>Oggi non vi serve</b>: Colab e Gemini sono gratuiti.</p></div>
        </div>
      </div>`,
    notes: { t: 2, who: 'B', text: 'Differenza chiave: il chatbot dà testo da copiare, l’agente agisce sui file e prova da solo. Non entrate nel dettaglio dei prezzi: basta dire che è a pagamento e che per il laboratorio non serve.' },
  },
  {
    sec: 'Il nostro caso',
    html: () => `${head('Com’è impostato', 'La scheda Code, pezzo per pezzo')}${claudecode.html()}`,
    init: claudecode.init,
    notes: { t: 3, who: 'B', text: 'Cliccate i numeri da 1 a 7: tutti gli esempi vengono dalla sessione in cui è nato “I tre amici robot”. È uno schema semplificato, non l’interfaccia vera: se volete, a fine lezione mostrate l’app reale dal vostro PC. Punti da sottolineare: modalità piano (prima il piano, poi il codice), permessi (il push lo abbiamo fatto noi), anteprima nel browser (si controlla da solo, ma nel visore no).' },
  },
  {
    sec: 'Il nostro caso',
    html: () => `${head('Una sessione vera', 'Come è nato il gioco, una richiesta alla volta')}
      <div class="tl" id="ssBtns"></div>
      <div class="row grow">
        <div class="col"><p class="small">La nostra richiesta</p><div class="prompt grow" id="ssWe" style="font-size:25px;display:flex;align-items:center"></div></div>
        <div class="col"><p class="small">Cosa ha fatto Claude</p><div class="card grow" id="ssIt" style="justify-content:center"></div></div>
      </div>
      <p class="small">Un giorno di lavoro, circa 35 richieste. Le frasi tra virgolette sono le nostre richieste reali (refusi corretti).</p>`,
    init(root) {
      timeline(root, 'ssBtns', SESSION.map((s) => s[0]), (k) => {
        $('#ssWe', root).innerHTML = `<span>${SESSION[k][1]}</span>`;
        $('#ssIt', root).innerHTML = `<p style="font-size:26px">${SESSION[k][2]}</p>`;
      });
    },
    notes: { t: 4, who: 'B', text: 'Cliccate le tappe da sinistra a destra. È la storia reale della sessione del 19 novembre 2026. Fermatevi su “L’errore”: l’IA aveva scelto un metodo che sembrava funzionare, ma solo da un punto di vista; ce ne siamo accorti noi guardando il gioco come lo vede un bambino. E su “Il visore”: l’agente ha detto chiaramente cosa non poteva verificare. Messaggio: la parte di Claude è molta, ma ogni direzione e ogni correzione nasce da qualcosa che abbiamo notato provando.' },
  },
  {
    sec: 'Il nostro caso',
    html: () => `${head('Bilancio', 'Chi ha fatto cosa')}
      <div class="row grow">
        <div class="card frag" style="flex:1"><h3>L’IA</h3><ul>
          <li>Ha scritto quasi tutte le righe di codice</li><li>Ha cercato informazioni sui robot e proposto soluzioni tecniche (WebXR, fisica, animazioni)</li><li>Ha corretto gli errori quando glieli descrivevamo</li><li>Ha aiutato a scrivere i testi e la documentazione</li></ul></div>
        <div class="card accent frag" style="flex:1"><h3>Noi</h3><ul>
          <li>Abbiamo deciso cosa fare e per chi (i bambini)</li><li>Abbiamo provato tutto, nel browser e nel visore</li><li>Ci siamo accorti degli errori e li abbiamo descritti</li><li>Abbiamo scelto cosa tenere, cosa buttare e quando pubblicare</li></ul></div>
      </div>
      <p class="big center frag">L’IA ha accelerato la <b>scrittura</b>. Le <b>idee</b>, le <b>prove</b> e le <b>scelte</b> sono rimaste nostre.</p>`,
    notes: { t: 2, who: 'B', text: 'Adattate gli elenchi alla vostra esperienza reale. Buon momento per domande prima del laboratorio.' },
  },

  // ===== Laboratorio =====
  {
    sec: 'Laboratorio',
    html: () => `${head('Laboratorio · 20 minuti', 'Il vostro gioco 3D, in Google Colab')}
      <div class="grow" style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;align-content:center">
        ${[['Aprite Colab', '<b>colab.research.google.com</b> → Nuovo notebook'],
          ['Scegliete l’IA (gratis)', 'Il pulsante Gemini nel notebook; se non c’è, <b>gemini.google.com</b> in un’altra scheda'],
          ['Incollate il prompt', 'Lo costruite nella prossima slide. Se usate gemini.google.com, copiate la risposta in una cella'],
          ['Eseguite la cella', 'Il gioco compare sotto la cella'],
          ['Cliccate e giocate', 'Clic sul gioco, poi le frecce'],
          ['Chiedete modifiche', 'Una alla volta, provando ogni volta']]
          .map(([t, d], k) => card(nn(k + 1), t, d, 'frag')).join('')}
      </div>
      <div class="card accent" style="padding:14px 22px"><p style="font-size:22px"><b>Costo zero.</b> Colab gratuito con il runtime standard (niente GPU, niente Colab Pro), three.js gratuito, nessuna chiave API, nessun abbonamento. Basta un account Google personale.</p></div>
      <p class="small center">Si può lavorare in coppia: uno scrive le richieste, l’altro gioca e trova gli errori. Poi ci si scambia.</p>`,
    notes: { t: 2, who: 'AB', text: 'Il trucco tecnico: Colab mostra l’HTML prodotto da una cella Python, quindi un gioco three.js gira dentro il notebook senza installare niente. Python serve solo come “contenitore”. Gemini in Colab risulta disponibile anche senza abbonamento, con limiti di uso, per maggiorenni nei Paesi supportati; non c’è però una conferma ufficiale aggiornata, quindi PRIMA della lezione provate con un account Google gratuito che il pulsante compaia. Fate usare l’account personale: gli account istituzionali possono avere Gemini disattivato. Se Gemini in Colab non c’è o finisce le richieste: gemini.google.com (gratis) in un’altra scheda, oppure la cella di partenza.' },
  },
  {
    sec: 'Laboratorio',
    html: () => `${head('Laboratorio', 'Costruite il vostro prompt')}${colab.builderHTML()}`,
    init: colab.builderInit,
    notes: { t: 10, who: 'AB', text: 'Fate scegliere alla classe un esempio insieme, copiatelo e provatelo voi dal proiettore, poi lasciateli lavorare. Ognuno può costruire il proprio prompt su questa pagina (link nell’ultima slide). I vincoli tecnici in fondo al prompt servono perché il gioco funzioni dentro Colab.' },
  },
  {
    sec: 'Laboratorio',
    html: () => `${head('Laboratorio', 'Poi si itera: richieste da provare')}${colab.followHTML()}`,
    init: colab.followInit,
    notes: { t: 8, who: 'AB', text: 'Lasciate questa slide proiettata mentre lavorano. Girate tra i banchi. La richiesta 05 è il modello di segnalazione di un errore; la 06 collega al corso di Python: farsi spiegare il codice.' },
  },
  {
    sec: 'Laboratorio',
    html: () => `${head('Piano B', 'La cella di partenza, già funzionante')}${colab.starterHTML()}`,
    init: colab.starterInit,
    notes: { t: 1, who: 'AB', text: 'Per chi è bloccato o se Gemini non risponde: questa cella funziona da sola, senza nessuna IA e senza abbonamenti. Da qui si possono chiedere modifiche a Gemini (in Colab o su gemini.google.com). Se il gioco non compare: serve la connessione a internet (three.js arriva da jsdelivr).' },
  },
  {
    sec: 'Laboratorio',
    html: () => `${head('Se qualcosa non va', 'Problemi tipici e cosa chiedere')}
      ${flipCards([
        { ico: '01', front: 'Non compare niente', sub: 'clic per girare', back: 'Chiedi: <i>“La cella non mostra niente. Controlla che l’import di three.js sia un modulo ES dall’URL di jsdelivr e che l’HTML sia restituito con IPython.display.HTML.”</i>' },
        { ico: '02', front: 'I tasti non vanno', sub: 'clic per girare', back: 'Prima <b>clicca sul gioco</b>. Se ancora non va: <i>“Le frecce non muovono il personaggio. Ascolta i tasti sul riquadro del gioco con tabindex=0.”</i>' },
        { ico: '03', front: 'Gemini non c’è o è finito', sub: 'clic per girare', back: 'Il pulsante non compare o hai esaurito le richieste gratuite? Apri <b>gemini.google.com</b> (gratis) in un’altra scheda e copia il codice nella cella. Oppure parti dalla <b>cella di partenza</b>.' },
        { ico: '04', front: 'Si è rotto tutto', sub: 'clic per girare', back: 'Torna alla <b>versione che funzionava</b> (Ctrl+Z o la cella di prima) e chiedi la modifica in un passo più piccolo.' },
      ], { cols: 4, height: 440 })}`,
    init: bindFlips,
    notes: { t: 1, who: 'AB', text: 'Da mostrare quando i primi incontrano problemi. Sono anche un ripasso del “descrivere bene l’errore”.' },
  },

  // ===== Chiusura =====
  {
    sec: 'Chiusura',
    html: () => `${head('Responsabilità', 'Prima di pubblicare un gioco fatto con l’IA')}
      ${flipCards([
        { ico: '01', front: 'Funziona davvero?', sub: 'clic per girare', back: 'Provalo come lo userà qualcun altro: altri dispositivi, altri giocatori, casi strani. L’IA non lo fa per te: nel nostro caso, il visore l’abbiamo provato noi.' },
        { ico: '02', front: 'Di chi è?', sub: 'clic per girare', back: 'Modelli 3D, musiche, personaggi famosi: servono licenze. Chiedere all’IA “fai Super Mario” non lo rende tuo.' },
        { ico: '03', front: 'Dati e privacy', sub: 'clic per girare', back: 'Non incollare nei prompt dati personali, password, chiavi. Prima di pubblicare, controlla che non ci siano segreti nei file. Un gioco per bambini non deve raccogliere dati.' },
        { ico: '04', front: 'Lo capisco?', sub: 'clic per girare', back: 'Se non capisci il codice non puoi ripararlo né garantirlo. Farsi spiegare il codice dall’IA è il modo migliore per imparare.' },
      ], { cols: 4, height: 450 })}`,
    init: bindFlips,
    notes: { t: 2, who: 'A', text: 'Collegamento con il corso: le stesse domande valgono per qualsiasi uso dell’IA generativa (e sono al centro dell’AI Act europeo per i sistemi più rischiosi).' },
  },
  {
    sec: 'Chiusura',
    html: () => `<div class="row" style="justify-content:space-between;align-items:flex-end">${head('Quiz', 'Verifica finale')}<div class="dots" id="qDots"></div></div>
      <div class="col grow" style="justify-content:center;gap:16px">
        <h3 id="qText" style="font-size:36px"></h3>
        <div class="col" id="qOpts" style="gap:14px;flex:none"></div>
        <p id="qWhy" class="big" style="min-height:50px"></p>
      </div>
      <div class="row" style="justify-content:flex-end;gap:12px"><button class="btn light" id="qPrev">Indietro</button><button class="btn" id="qNext">Avanti</button></div>`,
    init(root) {
      let i = 0;
      const show = () => {
        const q = QUIZ[i];
        $('#qText', root).textContent = `${i + 1}. ${q.q}`;
        $('#qWhy', root).textContent = '';
        $('#qOpts', root).innerHTML = q.o.map((o, k) => `<button class="qopt" data-k="${k}"><b>${'ABC'[k]}</b>${esc(o)}</button>`).join('');
        $('#qDots', root).innerHTML = QUIZ.map((_, k) => `<i class="${k === i ? 'cur' : ''}"></i>`).join('');
        $$('.qopt', root).forEach((b) => (b.onclick = () => {
          $$('.qopt', root).forEach((x) => x.classList.toggle('right', +x.dataset.k === q.a));
          if (+b.dataset.k !== q.a) b.classList.add('wrong');
          $('#qWhy', root).textContent = q.why;
        }));
        $('#qPrev', root).disabled = i === 0;
        $('#qNext', root).disabled = i === QUIZ.length - 1;
      };
      $('#qPrev', root).onclick = () => { if (i > 0) { i--; show(); } };
      $('#qNext', root).onclick = () => { if (i < QUIZ.length - 1) { i++; show(); } };
      show();
    },
    notes: { t: 3, who: 'A', text: 'Leggete la domanda, fate votare per alzata di mano (A, B o C), poi cliccate la risposta più votata: si colora la giusta e compare la spiegazione. I pulsanti in basso cambiano domanda (le frecce della tastiera cambiano slide).' },
  },
  {
    sec: 'Chiusura', cls: 'dark',
    html: () => `${head('Conclusioni', 'Cosa portiamo a casa')}
      <div class="grow" style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px;align-content:center">
        ${card('01', 'Prompt precisi', 'Cosa, dove, come si comporta, con quale strumento: meno l’IA deve indovinare, meglio è.', 'frag')}
        ${card('02', 'Descrivi, genera, prova, correggi', 'Una modifica alla volta, salvando ciò che funziona.', 'frag')}
        ${card('03', 'Un mondo 3D ha pochi mattoni', 'Scena, camera, luci, oggetti, game loop, input. WebXR lo porta nel visore.', 'frag')}
        ${card('04', 'Le scelte restano nostre', 'Idee, prove, responsabilità: l’IA accelera, non decide.', 'frag')}
      </div>
      <div class="row" style="justify-content:space-between;align-items:center">
        <p class="muted" style="font-size:22px">Slide e demo: <b>${ONLINE}</b></p>
        <h3>Domande?</h3>
      </div>`,
    notes: { t: 2, who: 'AB', text: 'Lasciate l’indirizzo proiettato: gli studenti possono riaprire le demo e il costruttore di prompt. Ringraziate e aprite alle domande.' },
  },
];

// ---------------- motore delle slide ----------------
const stage = $('#stage');
const roots = SLIDES.map((s, i) => {
  const d = document.createElement('section');
  d.className = 'slide' + (s.cls ? ' ' + s.cls : '');
  d.innerHTML = s.html();
  d.dataset.i = i;
  d.insertAdjacentHTML('beforeend', `<footer class="foot"><span>${FOOTER}</span><span>${i + 1}</span></footer>`);
  stage.appendChild(d);
  return d;
});
const life = new Map(); // slide → { enter, leave } restituiti da init (per fermare le scene 3D)
let cur = -1;

function fit() {
  const s = Math.min(innerWidth / 1640, (innerHeight - 56) / 930);
  stage.style.transform = `scale(${s})`;
}
addEventListener('resize', fit);
fit();

const total = SLIDES.reduce((a, s) => a + (s.notes?.t || 0), 0);
function notesHTML(i) {
  const n = SLIDES[i].notes || {};
  const before = SLIDES.slice(0, i).reduce((a, s) => a + (s.notes?.t || 0), 0);
  return `<b>Slide ${i + 1}</b> · parla <b>${esc(who(n.who || 'A'))}</b> · ${n.t || 0}′ (al minuto ${before}–${before + (n.t || 0)} di ${total})<br>${esc(n.text || '')}`;
}

function go(i, { back = false } = {}) {
  i = Math.max(0, Math.min(SLIDES.length - 1, i));
  if (i === cur) return;
  if (cur >= 0) { roots[cur].classList.remove('on'); life.get(cur)?.leave?.(); }
  cur = i;
  const root = roots[i], s = SLIDES[i];
  root.classList.add('on');
  $$('.frag', root).forEach((f) => f.classList.toggle('shown', back));
  if (s.init && !life.has(i)) life.set(i, s.init(root) || {});
  else life.get(i)?.enter?.();
  $('#count').textContent = `${i + 1} / ${SLIDES.length}`;
  $('#progress i').style.width = ((i + 1) / SLIDES.length) * 100 + '%';
  $('#section').textContent = s.sec;
  $('#notes').innerHTML = notesHTML(i);
  history.replaceState(null, '', '#' + (i + 1));
}
function next() {
  const hidden = $$('.frag:not(.shown)', roots[cur]);
  if (hidden.length) { hidden[0].classList.add('shown'); return; }
  go(cur + 1);
}
function prev() {
  const shown = $$('.frag.shown', roots[cur]);
  if (shown.length) { shown[shown.length - 1].classList.remove('shown'); return; }
  go(cur - 1, { back: true });
}

// cronometro della lezione
let t0 = null, tick = null;
function toggleTimer() {
  if (t0) { t0 = null; clearInterval(tick); $('#timer').textContent = 'avvia cronometro'; return; }
  t0 = Date.now();
  const upd = () => {
    const m = Math.floor((Date.now() - t0) / 60000), sec = Math.floor((Date.now() - t0) / 1000) % 60;
    $('#timer').textContent = `${m}:${String(sec).padStart(2, '0')} / ${total}′`;
  };
  upd(); tick = setInterval(upd, 1000);
}

addEventListener('keydown', (e) => {
  const t = e.target;
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
  if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next(); }
  else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
  else if (e.key === 'Home') go(0);
  else if (e.key === 'End') go(SLIDES.length - 1);
  else if (e.key === 'n' || e.key === 'N') $('#notes').classList.toggle('on');
  else if (e.key === 'f' || e.key === 'F') toggleFull();
  else if (e.key === 't' || e.key === 'T') toggleTimer();
  else if (e.key === 'Escape') document.activeElement?.blur?.();
});
function toggleFull() { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); }

$('#bNext').onclick = next;
$('#bPrev').onclick = prev;
$('#bNotes').onclick = () => $('#notes').classList.toggle('on');
$('#bFull').onclick = toggleFull;
$('#timer').onclick = toggleTimer;
$('#bMenu').onclick = () => {
  let html = '', last = '';
  SLIDES.forEach((s, i) => {
    if (s.sec !== last) { html += `<h4>${esc(s.sec)}</h4>`; last = s.sec; }
    const title = ($('h2, h1', roots[i])?.textContent || '').trim();
    html += `<button data-go="${i}">${i + 1}. ${esc(title)}</button>`;
  });
  $('#menuList').innerHTML = html;
  $$('[data-go]', $('#menuList')).forEach((b) => (b.onclick = () => { $('#menu').hidden = true; go(+b.dataset.go, { back: true }); }));
  $('#menu').hidden = false;
};
$('#menuClose').onclick = () => ($('#menu').hidden = true);
// i pulsanti della barra non devono tenere il focus (altrimenti lo spazio li "ripreme")
$$('#bar button').forEach((b) => b.addEventListener('mouseup', () => b.blur()));

const start = parseInt(location.hash.slice(1), 10);
go(Number.isFinite(start) ? start - 1 : 0);

// per prove dalla console
window.slides = { go, next, prev, SLIDES, roots };
