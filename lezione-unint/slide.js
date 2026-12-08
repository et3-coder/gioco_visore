// Slide della lezione "Videogiochi nei mondi virtuali con il vibe coding" (UNINT, LM-52, corso di IA).
// 90 minuti, due relatori. Frecce per avanzare, N per le note, F per lo schermo intero, T per il cronometro.
// Nessun dato viene salvato: sondaggi e quiz restano solo nella pagina aperta.
import { $, $$, esc, flipCards, bindFlips } from './util.js';
import * as vibesim from './demos/vibesim.js';
import * as anatomy from './demos/anatomy.js';
import * as colab from './demos/colab.js';
import * as claudecode from './demos/claudecode.js';

// ✏️ Nomi di chi parla: cambiateli qui (A e B compaiono nelle note di ogni slide)
const SPEAKERS = { A: 'Relatore A', B: 'Relatore B' };
const COURSE = 'Corso di Intelligenza Artificiale · LM-52 · UNINT';
const ONLINE = 'https://et3-coder.github.io/gioco_visore/lezione-unint/';

const who = (k) => (k === 'AB' ? `${SPEAKERS.A} e ${SPEAKERS.B}` : SPEAKERS[k]);
const head = (eyebrow, title) => `<div class="head"><p class="eyebrow">${eyebrow}</p><h2>${title}</h2></div>`;
const card = (ico, title, text, extra = '') => `<div class="card ${extra}"><div class="ico">${ico}</div><h3>${title}</h3>${text ? `<p>${text}</p>` : ''}</div>`;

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

// ---------------- le slide ----------------
const SLIDES = [
  // ===== Apertura =====
  {
    sec: 'Apertura', cls: 'dark',
    html: () => `<div class="col grow" style="justify-content:center;gap:30px">
        <p class="eyebrow">${COURSE}</p>
        <h1>Videogiochi nei <span class="hl">mondi virtuali</span>,<br>scritti a parole</h1>
        <p class="big muted">Come si crea un gioco 3D e VR con il <b>vibe coding</b>: dall’idea al visore</p>
        <div class="row" style="gap:18px;margin-top:20px">
          <div class="card" style="flex:none;padding:14px 24px"><h3>🎤 ${esc(SPEAKERS.A)}</h3></div>
          <div class="card" style="flex:none;padding:14px 24px"><h3>🎤 ${esc(SPEAKERS.B)}</h3></div>
        </div>
      </div>`,
    notes: { t: 1, who: 'AB', text: 'Presentatevi. Premete T per far partire il cronometro della lezione (in basso a destra). Tasto N per queste note, F per lo schermo intero.' },
  },
  {
    sec: 'Apertura',
    html: () => `${head('Programma', 'Cosa facciamo in 90 minuti')}
      <div class="grow" style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;align-content:center">
        ${[['🪄', 'Vibe coding', 'Programmare descrivendo: metodo e demo dal vivo', '20’'],
          ['🥽', 'Mondi virtuali', 'VR, AR, WebXR e com’è fatto un mondo 3D', '15’'],
          ['🤖', 'Il nostro caso', 'Due giochi veri e come li abbiamo creati con Claude Code', '19’'],
          ['💻', 'Laboratorio in Colab', 'Il vostro gioco 3D, gratis, con Gemini', '20’'],
          ['⚖️', 'Limiti e quiz', 'Cosa controllare sempre', '7’']]
          .map(([i, t, d, m]) => `<div class="card frag"><div class="row" style="justify-content:space-between;align-items:center"><div class="ico">${i}</div><span class="tag">${m}</span></div><h3>${t}</h3><p class="muted">${d}</p></div>`).join('')}
      </div>`,
    notes: { t: 2, who: 'A', text: 'Freccia → fa comparire le parti una alla volta. Anticipate che nel laboratorio useranno Colab sul loro PC: chi vuole può aprirlo già adesso (colab.research.google.com).' },
  },
  {
    sec: 'Apertura',
    html: () => `${head('Sondaggio per alzata di mano', 'Da dove partiamo?')}
      <div class="row" style="align-items:center;gap:16px"><h3>👥 Presenti</h3><div class="counter" data-c="tot"><button data-d="-5">−5</button><button data-d="-1">−</button><span class="num">0</span><button data-d="1">+</button><button data-d="5">+5</button></div></div>
      <div class="poll grow" style="align-content:center">
        ${['Ho chiesto a un’IA di scrivere del codice', 'Ho usato Gemini dentro Colab', 'Ho indossato un visore VR', 'Ho mai pensato di creare un videogioco']
          .map((q, i) => `<div class="card" style="gap:12px"><p style="font-size:24px;font-weight:600">${q}</p>
            <div class="row" style="align-items:center;gap:14px"><div class="counter" data-c="${i}"><button data-d="-1">−</button><span class="num">0</span><button data-d="1">+</button><button data-d="5">+5</button></div>
            <div class="barrow" style="flex:1;border:0;padding:0"><span class="track"><span class="fill" style="width:0%"></span></span><span class="val">–</span></div></div></div>`).join('')}
      </div>`,
    init(root) {
      const v = { tot: 0, 0: 0, 1: 0, 2: 0, 3: 0 };
      const render = () => {
        $$('[data-c]', root).forEach((c) => { $('.num', c).textContent = v[c.dataset.c]; });
        [0, 1, 2, 3].forEach((i) => {
          const box = $(`[data-c="${i}"]`, root).parentElement;
          const pct = v.tot ? Math.min(100, (v[i] / v.tot) * 100) : 0;
          $('.fill', box).style.width = pct + '%';
          $('.val', box).textContent = v.tot ? Math.round(pct) + '%' : '–';
        });
      };
      $$('[data-c]', root).forEach((c) => $$('button', c).forEach((b) => (b.onclick = () => { v[c.dataset.c] = Math.max(0, v[c.dataset.c] + +b.dataset.d); render(); })));
      render();
    },
    notes: { t: 2, who: 'A', text: 'Contate i presenti (+5 per fare prima), poi leggete le domande e contate le mani: le barre mostrano la percentuale. Serve a calibrare il livello. Niente viene salvato.' },
  },

  // ===== Vibe coding =====
  {
    sec: 'Vibe coding', cls: 'dark',
    html: () => `<div class="col grow" style="justify-content:center;gap:34px">
        <p class="eyebrow">Vibe coding</p>
        <h1>Descrivi quello che vuoi.<br><span class="hl">L’IA scrive il codice.</span></h1>
        <p class="big muted" style="max-width:1250px">Il termine è stato proposto da Andrej Karpathy a febbraio 2025: programmare “seguendo le vibrazioni”, parlando con l’IA, provando il risultato e chiedendo modifiche, senza guardare quasi mai il codice.</p>
        <p class="big frag">Per chi non programma è una porta d’ingresso. Per chi programma è un acceleratore. <span class="hl">Per tutti richiede spirito critico.</span></p>
      </div>`,
    notes: { t: 2, who: 'A', text: 'Karpathy è stato tra i fondatori di OpenAI e responsabile dell’IA di Tesla. Distinzione utile: “vibe coding” in senso stretto = non leggere il codice; nella pratica conviene almeno capirlo a grandi linee, ed è quello che farete nel corso di Python.' },
  },
  {
    sec: 'Vibe coding',
    html: () => `${head('Il ciclo', 'Come si lavora, in quattro passi')}
      <div class="flow grow">
        ${[['🗣️', '1. Descrivi', 'Cosa vuoi, dove, come si comporta'], ['🤖', '2. Genera', 'L’IA scrive o modifica il codice'], ['🎮', '3. Prova', 'Esegui e gioca: fa quello che volevi?'], ['🔧', '4. Correggi', 'Descrivi cosa non va, con precisione']]
          .map(([i, t, d], k) => `${k ? '<span class="arrow frag">➜</span>' : ''}<div class="card frag"><div class="ico">${i}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}
      </div>
      <div class="row frag" style="justify-content:center;gap:40px">
        <p class="big">🔁 e si ricomincia, <b>una modifica alla volta</b></p>
        <p class="big">💾 salvando le versioni che funzionano</p>
      </div>`,
    notes: { t: 2, who: 'A', text: 'Insistete su “una modifica alla volta”: se chiedi dieci cose insieme e qualcosa si rompe, non sai quale. E sul salvare le versioni: nei nostri progetti usiamo Git, ma anche una copia del notebook va bene.' },
  },
  {
    sec: 'Vibe coding',
    html: () => `${head('Gli strumenti', 'Dove si fa il vibe coding')}
      <div class="grow" style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px;align-content:center">
        ${card('💬', 'Chatbot', 'Gemini, ChatGPT, Claude…<br>Si chiede, si copia il codice, si prova altrove.', 'accent frag')}
        ${card('📓', 'Assistente nel notebook', '<b>Gemini in Google Colab</b>: scrive e corregge le celle dove le esegui. Gratuito con un account Google, con limiti di uso. Lo userete oggi.', 'warn frag')}
        ${card('🧑‍💻', 'Agenti di programmazione', 'Claude Code, Cursor, Copilot…<br>Leggono e modificano interi progetti, eseguono comandi.', 'accent frag')}
        ${card('🌐', 'Generatori di app', 'Piattaforme che creano e pubblicano un’app intera da una descrizione.', 'accent frag')}
      </div>
      <p class="big center frag">I nostri giochi sono nati con un <b>agente di programmazione</b>: lo vedremo nel caso di studio.</p>`,
    notes: { t: 2, who: 'A', text: 'Non serve fare la classifica degli strumenti: cambiano ogni pochi mesi. Il ciclo descrivi-genera-prova-correggi resta lo stesso.' },
  },
  {
    sec: 'Vibe coding',
    html: () => `${head('Il prompt', 'Più dettagli, meno indovinelli')}
      <div class="card" style="gap:8px"><div class="row" style="justify-content:space-between"><h3>Livello di dettaglio: <span id="prLev" class="hl"></span></h3></div><input type="range" id="prRange" min="0" max="3" step="1" value="0"></div>
      <div class="row grow">
        <div class="col"><p class="small">Il prompt</p><div class="prompt grow" id="prText" style="font-size:25px"></div></div>
        <div class="col"><p class="small">Cosa deve indovinare l’IA</p><div class="card grow" id="prGuess" style="justify-content:center"></div></div>
      </div>`,
    init(root) {
      const L = [
        ['vago', 'Fammi un gioco.', '❓ Che genere? 2D o 3D? Che personaggio? Che obiettivo? Con quali tasti?<br><br>👉 Risultato: qualcosa di <b>generico</b>, diverso ogni volta.'],
        ['un po’', 'Fammi un gioco 3D con un robot che raccoglie monete.', '❓ Dove si svolge? Come si muove? Quando si vince?<br><br>👉 Risultato: il tema è giusto, i dettagli sono a caso.'],
        ['buono', 'Fammi un gioco 3D in cui un robot si muove con le frecce su un’isola e raccoglie 10 monete. Mostra il punteggio in alto. Quando le ha prese tutte, scrivi “Hai vinto!”.', '✅ Cosa, dove, come si gioca, quando si vince.<br><br>👉 Risultato: molto vicino a quello che hai in mente.'],
        ['ottimo', 'Fammi un gioco 3D in cui un robot si muove con le frecce su un’isola e raccoglie 10 monete. Mostra il punteggio in alto. Quando le ha prese tutte, scrivi “Hai vinto!”.\n\nUsa three.js in una sola cella di Google Colab. Commenta il codice in italiano: sto imparando.', '✅ In più: <b>lo strumento</b> (three.js, Colab), <b>il formato</b> (una cella) e <b>chi sei</b> (un principiante).<br><br>👉 Risultato: codice che funziona dove lo userai, e che puoi capire.'],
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
    notes: { t: 9, who: 'A', text: 'Fate proporre le richieste alla classe e scrivetele nel campo, oppure usate i suggerimenti. Ordine consigliato: prato → cubo che ruota → (il cubo NON ruota: aspettate che qualcuno se ne accorga, poi chiedete chi trova l’errore nel codice; 💡 lo evidenzia in rosso; il chip rosso chiede la correzione) → monete → giocatore → salto → “Rendilo più bello” (l’IA chiede di essere più precisi) → tramonto → VR. Per giocare: clic sul riquadro 3D, poi frecce e spazio. Le righe verdi sono quelle nuove. È una simulazione: le risposte sono preparate, ma il codice mostrato è three.js vero e corrisponde alla scena.' },
  },
  {
    sec: 'Vibe coding',
    html: () => `${head('Cosa ci insegna la demo', 'Quattro abitudini da prendere')}
      <div class="grow" style="display:grid;grid-template-columns:1fr 1fr;gap:20px;align-content:center">
        ${card('🧱', 'Piccoli passi', 'Una richiesta, una prova. Così sai sempre cosa ha rotto cosa.', 'accent frag')}
        ${card('🐞', 'Errori descritti bene', '“Cosa ho fatto, cosa è successo, cosa mi aspettavo.” Non “non va”.', 'accent frag')}
        ${card('🎯', 'Richieste concrete', '“Più bello” costringe l’IA a indovinare. “Luce da tramonto e nebbia” no.', 'accent frag')}
        ${card('👀', 'Leggere il codice', 'Anche senza saper programmare, i commenti e i nomi aiutano a capire dov’è il problema.', 'accent frag')}
      </div>`,
    notes: { t: 2, who: 'A', text: 'Collegate ogni punto a un momento della demo appena fatta. Il quarto punto è il ponte con il corso di Python.' },
  },

  // ===== Mondi virtuali =====
  {
    sec: 'Mondi virtuali',
    html: () => `${head('Mondi virtuali', 'Dal mondo reale al mondo virtuale')}
      <div class="col grow" style="gap:20px;justify-content:center">
        <div class="spectrum"></div>
        <div class="tl" id="spBtns">${[['🌳', 'Realtà'], ['📱', 'Realtà aumentata (AR)'], ['🪑', 'Realtà mista (MR)'], ['🥽', 'Realtà virtuale (VR)']].map(([i, t], k) => `<button data-k="${k}"><span class="ico">${i}</span>${t}</button>`).join('')}</div>
        <div class="card grow" id="spInfo" style="justify-content:center"></div>
      </div>`,
    init(root) {
      const INFO = [
        ['Il mondo fisico', 'Nessun contenuto digitale. È il punto di partenza dello spettro (Milgram e Kishino, 1994).', 'Il tavolo, la stanza, le persone.'],
        ['Oggetti digitali sopra il mondo reale', 'Il digitale si sovrappone alla realtà, ma non interagisce davvero con essa.', 'Filtri dei social, Pokémon GO, navigatori con le frecce sulla strada.'],
        ['Il digitale “sa” dov’è il mondo reale', 'Il visore vede la stanza con le telecamere (passthrough) e capisce dove sono pavimento, pareti, tavoli.', 'Nel nostro gioco i robot camminano su un <b>tavolo vero</b> e il tabellone si appoggia sopra.'],
        ['Immersione completa', 'Il visore copre tutta la vista: tutto quello che vedi e senti è generato dal computer.', 'Giochi VR, simulazioni di addestramento, visite virtuali a musei e luoghi lontani.'],
      ];
      const show = (k) => {
        const [t, d, e] = INFO[k];
        $('#spInfo', root).innerHTML = `<h3 style="font-size:36px">${t}</h3><p>${d}</p><p class="muted"><b>Esempi:</b> ${e}</p>`;
        $$('[data-k]', root).forEach((b) => b.classList.toggle('sel', +b.dataset.k === k));
      };
      $$('[data-k]', root).forEach((b) => (b.onclick = () => show(+b.dataset.k)));
      show(0);
    },
    notes: { t: 3, who: 'B', text: 'Cliccate le quattro tappe da sinistra a destra. Lo spettro “realtà-virtualità” è di Milgram e Kishino (1994). Il Meta Quest 3 fa sia VR sia realtà mista. Per il corso di Relazioni Internazionali potete citare usi in diplomazia culturale, formazione e simulazioni.' },
  },
  {
    sec: 'Mondi virtuali',
    html: () => `${head('WebXR', 'Un gioco VR che si apre come un sito')}
      <div class="flow grow">
        ${[['📝', 'Codice', 'HTML + JavaScript + three.js'], ['☁️', 'Pubblicazione', 'Un sito <b>https</b> (es. GitHub Pages, gratis)'], ['🥽', 'Browser del visore', 'Si apre l’indirizzo sul Quest'], ['▶️', '“Entra in VR”', 'Un pulsante e si è dentro']]
          .map(([i, t, d], k) => `${k ? '<span class="arrow frag">➜</span>' : ''}<div class="card frag"><div class="ico">${i}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}
      </div>
      <div class="row frag" style="gap:20px">
        <div class="card accent" style="flex:1"><h3>✅ Perché ci piace</h3><p>Nessuna app da installare, niente store, si aggiorna come un sito. Lo stesso codice gira sul PC (con il mouse) e nel visore.</p></div>
        <div class="card warn" style="flex:1"><h3>⚠️ I limiti</h3><p>Meno potenza dei giochi installati; serve https; alcune funzioni dipendono dal browser del visore.</p></div>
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
        { ico: '🤢', front: 'Comfort', sub: 'clic per girare', back: '<b>Mal di movimento:</b> se la camera si muove ma il corpo no, si sta male. Niente movimenti bruschi, frame rate alto (72+ fps), teletrasporto invece di camminare.' },
        { ico: '📏', front: 'Scala reale', sub: 'clic per girare', back: 'In VR <b>1 unità = 1 metro</b>. Un tavolo è alto 75 cm, un robot giocattolo 20 cm: se sbagli le misure, il mondo sembra “strano”.' },
        { ico: '🖐️', front: 'Interazione', sub: 'clic per girare', back: 'Niente tastiera: si <b>punta</b>, si <b>afferra</b>, si <b>tocca</b> con controller o mani. Pulsanti grandi, a portata di braccio.' },
        { ico: '⏱️', front: 'Sessioni brevi', sub: 'clic per girare', back: 'Il visore è pesante e isola. Partite di 10-15 minuti, istruzioni anche a voce, qualcuno vicino a chi gioca.' },
      ], { cols: 4, height: 460 })}`,
    init: bindFlips,
    notes: { t: 3, who: 'B', text: 'Chiedete prima alla classe cosa immagina, poi girate le carte. Esempi dal nostro gioco: robot e tabellone con misure in centimetri, carte comando grandi, voce che legge le istruzioni.' },
  },

  // ===== Il nostro caso =====
  {
    sec: 'Il nostro caso',
    html: () => `${head('Caso di studio 1', 'I tre amici robot: coding per bambini in VR')}
      <div class="row grow">
        <div class="col" style="flex:1.2">
          <div class="grow" style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
            ${card('🃏', 'Carte comando', 'Avanti, gira, ripeti: si guida il robot fino al tesoro. 18 livelli.', '')}
            ${card('🪑', 'Realtà mista', 'Tabellone e robot si appoggiano su un tavolo vero.', '')}
            ${card('🎭', 'Il palco', 'Coreografie con le carte azione: i robot ballano insieme.', '')}
            ${card('🧪', 'Laboratorio', 'Due robot nuovi, programmabili a blocchi (stile Scratch).', '')}
          </div>
        </div>
        <div class="col" style="gap:16px">
          <div class="card accent"><h3>In numeri</h3><p>~<b>7.000</b> righe di JavaScript in 34 file<br>three.js + WebXR, nessuna app da installare<br>Gira su Meta Quest e su PC</p></div>
          <div class="card warn"><h3>Fatto con il vibe coding</h3><p>Ogni funzione è nata da una richiesta in italiano a un agente di programmazione, provata nel visore e corretta.</p></div>
          <a class="btn big" href="../robot-vr/" target="_blank" rel="noopener" style="text-align:center">▶ Apri il gioco</a>
        </div>
      </div>`,
    notes: { t: 5, who: 'B', text: 'Aprite il gioco in una nuova scheda (funziona anche sul PC col mouse) e mostrate un livello e la modalità “Coccole e lanci”. Se avete il visore, potete proiettarlo con la trasmissione (casting) del Quest. Raccontate come l’avete provato con i bambini.' },
  },
  {
    sec: 'Il nostro caso',
    html: () => `${head('Come è cresciuto', 'Una richiesta alla volta (la storia vera dei commit)')}
      <div class="tl" id="hsBtns"></div>
      <div class="row grow">
        <div class="col"><p class="small">Esempio di richiesta all’agente</p><div class="prompt grow" id="hsPrompt" style="font-size:30px;display:flex;align-items:center"></div></div>
        <div class="col"><p class="small">Cosa è cambiato nel gioco</p><div class="card grow" id="hsWhat" style="justify-content:center"></div></div>
      </div>`,
    init(root) {
      const H = [
        ['🌱', 'Prima versione', 'Crea un gioco WebXR per Meta Quest dove i bambini guidano un robot su una griglia con delle carte comando: avanti, gira a destra, gira a sinistra.', 'La base: scena 3D, griglia, un robot, le carte e il pulsante “Via!”. Funziona sia nel browser sia nel visore.'],
        ['🎭', 'Il palco', 'Aggiungi una modalità senza obiettivo: si compone una coreografia con carte come “balla”, “salta”, “giravolta”, e i tre robot la eseguono insieme con la musica.', 'Una modalità creativa, con musica generata dal browser e applausi finali.'],
        ['🤖', 'Tre robot, 18 livelli', 'I robot devono giocare a turno. Fai 18 livelli di difficoltà crescente e in ogni livello bisogna girare sia a destra sia a sinistra.', 'Livelli con griglie da 5×5 a 8×8, cicli (“ripeti”) e ostacoli. Ogni livello ha una soluzione verificata.'],
        ['🪜', 'Scala magica', 'Tra un livello e l’altro il robot sale una scala colorata e sparisce; nel livello dopo il nuovo robot scende da un’altra scala.', 'Transizioni animate: il gioco sembra un mondo unico invece di schermate separate.'],
        ['🎩', 'Guardaroba', 'Metti un vassoio con cappelli, occhiali e papillon: si prendono con il controller e si agganciano da soli sulla testa del robot.', 'Interazione fisica in VR: afferrare, lanciare, agganciare. Qui ci sono stati più giri di correzioni (punti di aggancio, misure).'],
        ['🧪', 'Laboratorio', 'Crea un laboratorio con due robot nuovi, Binot e Galaxine, programmabili a blocchi come Scratch, con la stessa interfaccia nel browser e nel visore.', 'Una seconda pagina, con Blockly. Nel visore i pannelli 3D replicano quelli del browser.'],
        ['🎮', 'Secondo gioco', 'Crea un gioco per PC che insegna il vibe coding ai bambini: scrivono cosa vogliono e un’IA simulata scrive il codice di un mini-gioco.', '“Crea il tuo gioco con AIBI”: un gioco sul vibe coding, fatto con il vibe coding.'],
      ];
      const show = (k) => {
        const [, , p, w] = H[k];
        $('#hsPrompt', root).textContent = '“' + p + '”';
        $('#hsWhat', root).innerHTML = `<p style="font-size:30px">${w}</p>`;
        $$('#hsBtns button', root).forEach((b, i) => b.classList.toggle('sel', i === k));
      };
      $('#hsBtns', root).innerHTML = H.map(([i, t]) => `<button><span class="ico">${i}</span>${t}</button>`).join('');
      $$('#hsBtns button', root).forEach((b, i) => (b.onclick = () => show(i)));
      show(0);
    },
    notes: { t: 4, who: 'B', text: 'Le tappe sono i commit reali del progetto (19-25 novembre 2026); le richieste sono esempi riscritti per la slide: se ricordate le richieste vere o aneddoti (errori dell’IA, cose rifatte più volte), raccontateli. Messaggio: un gioco grande nasce da tante richieste piccole, ognuna provata.' },
  },
  {
    sec: 'Il nostro caso',
    html: () => `${head('Caso di studio 2', 'Un gioco sul vibe coding, fatto con il vibe coding')}
      <div class="row grow">
        <div class="col" style="gap:16px">
          ${card('🗣️', 'Si scrive cosa si vuole', '“Fai un gatto rosso nello spazio”, “aggiungi 5 stelle”…', 'accent')}
          ${card('🤖', 'AIBI scrive il codice', 'Un’IA simulata, a regole: niente servizi esterni, funziona offline.', 'accent')}
          ${card('⚠️', 'AIBI sbaglia apposta', 'In due sfide scrive codice sbagliato con sicurezza: bisogna accorgersene giocando.', 'warn')}
        </div>
        <div class="col" style="gap:16px;justify-content:center">
          <div class="card"><h3>In numeri</h3><p>~<b>3.200</b> righe, 15 sfide, una modalità a immagini per chi non sa ancora leggere.</p></div>
          <a class="btn big" href="../vibe-coding/" target="_blank" rel="noopener" style="text-align:center">▶ Apri il gioco</a>
        </div>
      </div>`,
    notes: { t: 2, who: 'B', text: 'Aprite il gioco e fate una sfida veloce. Nota di metodo: l’IA “simulata” è una scelta di progetto (privacy, nessun costo, funziona senza rete con i bambini).' },
  },
  {
    sec: 'Il nostro caso',
    html: () => `${head('Lo strumento', 'Come li abbiamo creati: Claude Code')}
      <div class="row grow">
        <div class="col" style="gap:16px">
          <div class="card"><h3>💬 Un chatbot…</h3><p>risponde con del codice. Lo copi, lo incolli in un file, lo provi, torni in chat a dire cosa non va.</p></div>
          <div class="card accent"><h3>🧑‍💻 …un agente di programmazione</h3><p>lavora <b>dentro la cartella del progetto</b> sul nostro PC: legge e modifica i file, esegue comandi, apre il gioco in un browser per provarlo, salva le versioni con Git.</p></div>
          <p class="big frag">Noi l’abbiamo usato nella scheda <b>Code</b> dell’app desktop di Claude, su Windows.</p>
        </div>
        <div class="col" style="gap:16px">
          <div class="card frag"><h3>🤖 Cosa fa lui</h3><ul><li>Scrive e modifica il codice</li><li>Prova il risultato e corregge i propri errori</li><li>Spiega cosa ha fatto</li></ul></div>
          <div class="card frag"><h3>🧑 Cosa decidiamo noi</h3><ul><li>Cosa fare, per chi, con quale stile</li><li>Se il piano va bene</li><li>Quando salvare e pubblicare</li></ul></div>
          <div class="card warn frag"><h3>💸 E voi?</h3><p>Claude Code richiede un abbonamento a pagamento. <b>Oggi non vi serve</b>: Colab e Gemini sono gratuiti.</p></div>
        </div>
      </div>`,
    notes: { t: 2, who: 'B', text: 'Differenza chiave: il chatbot dà testo da copiare, l’agente agisce sui file e prova da solo. Non entrate nel dettaglio dei prezzi: basta dire che è a pagamento e che per il laboratorio non serve.' },
  },
  {
    sec: 'Il nostro caso',
    html: () => `${head('Com’è impostato', 'La scheda Code, pezzo per pezzo')}${claudecode.html()}`,
    init: claudecode.init,
    notes: { t: 2, who: 'B', text: 'Cliccate i numeri da 1 a 7 e raccontate come li avete usati voi. È uno schema semplificato, non l’interfaccia vera: se volete, a fine lezione mostrate l’app reale dal vostro PC. Punti da sottolineare: modalità piano (prima il piano, poi il codice), permessi (commit e push solo su richiesta), anteprima nel browser (si controlla da solo).' },
  },
  {
    sec: 'Il nostro caso',
    html: () => `${head('Una sessione vera', 'Come sono nate queste slide')}
      <div class="tl" id="ssBtns"></div>
      <div class="row grow">
        <div class="col"><p class="small">Cosa abbiamo scritto noi</p><div class="prompt grow" id="ssWe" style="font-size:25px;display:flex;align-items:center"></div></div>
        <div class="col"><p class="small">Cosa ha fatto Claude</p><div class="card grow" id="ssIt" style="justify-content:center"></div></div>
      </div>`,
    init(root) {
      const S = [
        ['🗣️', 'La richiesta', '“Devo fare una lezione al corso di LM-52 alla UNINT insieme a un’altra persona su come creare i videogiochi in mondi virtuali in vibe coding. Devo fare le slide e voglio che siano anche interattive.”', 'In <b>modalità piano</b>: ha letto le slide e i giochi già presenti nella cartella, senza modificare niente.'],
        ['❓', 'Le domande', 'Abbiamo risposto: corso di intelligenza artificiale, 1 ora e 30, demo dentro le slide, italiano, gli studenti usano Google Colab.', 'Prima di scrivere ci ha chiesto taglio, durata, interattività, lingua, se parlare di Python e come ci dividiamo le parti.'],
        ['📋', 'Il piano', 'Abbiamo letto il piano e l’abbiamo approvato.', 'Ha proposto la scaletta, i file da creare, le demo e come avrebbe controllato il risultato.'],
        ['🛠️', 'Costruzione', '(nessuna richiesta: lavora da solo, noi seguiamo l’elenco delle attività)', 'Ha scritto una decina di file: il motore delle slide, le demo 3D con three.js, il laboratorio per Colab.'],
        ['🐞', 'Errori trovati da solo', '(nessuna richiesta)', 'Aprendo le slide nel browser ha trovato e corretto: la scena 3D che non partiva, una demo che andava in errore all’apertura, un riquadro che usciva dalla slide.'],
        ['✍️', 'Le nostre correzioni', '“Non voglio la parte su cos’è un LLM: sono studenti di IA.”<br><br>“La risposta giusta del quiz non può essere la più lunga.”', 'Ha tolto tre slide e ridistribuito i minuti; ha riscritto il quiz e misurato la lunghezza di tutte le risposte per controllare.'],
        ['🚀', 'Online', '“Ho finito, fai il commit.” · “Sì, fai il push.”', 'Commit e push su GitHub; poi ha aperto il sito pubblicato e controllato che le demo funzionassero.'],
        ['🔄', 'Questa parte', '“Vorrei spiegargli come abbiamo impostato Claude sulla modalità Code… e la parte su Colab non deve richiedere abbonamenti.”', 'Ha cercato se Gemini in Colab è gratuito, ha fatto un nuovo piano e ha scritto queste tre slide.'],
      ];
      $('#ssBtns', root).innerHTML = S.map(([i, t]) => `<button><span class="ico">${i}</span>${t}</button>`).join('');
      const show = (k) => {
        $('#ssWe', root).innerHTML = `<span>${S[k][2]}</span>`;
        $('#ssIt', root).innerHTML = `<p style="font-size:27px">${S[k][3]}</p>`;
        $$('#ssBtns button', root).forEach((b, i) => b.classList.toggle('sel', i === k));
      };
      $$('#ssBtns button', root).forEach((b, i) => (b.onclick = () => show(i)));
      show(0);
    },
    notes: { t: 2, who: 'B', text: 'Cliccate le tappe da sinistra a destra. È la storia reale della sessione con cui sono state fatte queste slide (dicembre 2026). Messaggio: la parte di Claude è molta, ma ogni direzione l’abbiamo data noi, e ogni correzione nasce da qualcosa che abbiamo notato rivedendo.' },
  },
  {
    sec: 'Il nostro caso',
    html: () => `${head('Bilancio', 'Chi ha fatto cosa')}
      <div class="row grow">
        <div class="card accent frag" style="flex:1"><h3>🤖 L’IA</h3><ul>
          <li>Ha scritto quasi tutte le righe di codice</li><li>Ha proposto soluzioni tecniche (WebXR, fisica, animazioni)</li><li>Ha corretto gli errori quando glieli descrivevamo</li><li>Ha aiutato a scrivere i testi e la documentazione</li></ul></div>
        <div class="card warn frag" style="flex:1"><h3>🧑 Noi</h3><ul>
          <li>Abbiamo deciso cosa fare e per chi (i bambini)</li><li>Abbiamo provato tutto, nel browser e nel visore</li><li>Ci siamo accorti degli errori e li abbiamo descritti</li><li>Abbiamo scelto cosa tenere e cosa buttare</li></ul></div>
      </div>
      <p class="big center frag">L’IA ha accelerato la <b>scrittura</b>. Le <b>idee</b>, le <b>prove</b> e le <b>scelte</b> sono rimaste nostre.</p>`,
    notes: { t: 2, who: 'B', text: 'Adattate gli elenchi alla vostra esperienza reale. Buon momento per domande prima del laboratorio.' },
  },

  // ===== Laboratorio =====
  {
    sec: 'Laboratorio', cls: 'warm',
    html: () => `${head('Laboratorio · 20 minuti', 'Il vostro gioco 3D, in Google Colab')}
      <div class="grow" style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;align-content:center">
        ${[['1', '📓', 'Aprite Colab', '<b>colab.research.google.com</b> → Nuovo notebook'],
          ['2', '✨', 'Scegliete l’IA (gratis)', 'Il pulsante Gemini nel notebook; se non c’è, <b>gemini.google.com</b> in un’altra scheda'],
          ['3', '📋', 'Incollate il prompt', 'Lo costruite nella prossima slide. Se usate gemini.google.com, copiate la risposta in una cella'],
          ['4', '▶️', 'Eseguite la cella', 'Il gioco compare sotto la cella'],
          ['5', '🖱️', 'Cliccate e giocate', 'Clic sul gioco, poi le frecce'],
          ['6', '🔁', 'Chiedete modifiche', 'Una alla volta, provando ogni volta']]
          .map(([n, i, t, d]) => `<div class="card frag"><div class="row" style="align-items:center;gap:14px"><span class="tag o" style="font-size:22px">${n}</span><div class="ico">${i}</div></div><h3>${t}</h3><p>${d}</p></div>`).join('')}
      </div>
      <div class="card warn" style="flex-direction:row;align-items:center;gap:18px;padding:14px 22px"><span style="font-size:38px">💸</span><p style="font-size:22px"><b>Costo zero.</b> Colab gratuito con il runtime standard (niente GPU, niente Colab Pro), three.js gratuito, nessuna chiave API, nessun abbonamento. Basta un account Google personale.</p></div>
      <p class="small center">Si può lavorare in coppia: uno scrive le richieste, l’altro gioca e trova gli errori. Poi ci si scambia.</p>`,
    notes: { t: 2, who: 'AB', text: 'Il trucco tecnico: Colab mostra l’HTML prodotto da una cella Python, quindi un gioco three.js gira dentro il notebook senza installare niente. Python serve solo come “contenitore”. Gemini in Colab risulta disponibile anche senza abbonamento, con limiti di uso, per maggiorenni nei Paesi supportati; non c’è però una conferma ufficiale aggiornata, quindi PRIMA della lezione provate con un account Google gratuito che il pulsante compaia. Fate usare l’account personale: gli account istituzionali possono avere Gemini disattivato. Se Gemini in Colab non c’è o finisce le richieste: gemini.google.com (gratis) in un’altra scheda, oppure la cella di partenza.' },
  },
  {
    sec: 'Laboratorio', cls: 'warm',
    html: () => `${head('Laboratorio', 'Costruite il vostro prompt')}${colab.builderHTML()}`,
    init: colab.builderInit,
    notes: { t: 10, who: 'AB', text: 'Fate scegliere alla classe un esempio insieme, copiatelo e provatelo voi dal proiettore, poi lasciateli lavorare. Ognuno può costruire il proprio prompt su questa pagina (link nell’ultima slide). I vincoli tecnici in fondo al prompt servono perché il gioco funzioni dentro Colab.' },
  },
  {
    sec: 'Laboratorio', cls: 'warm',
    html: () => `${head('Laboratorio', 'Poi si itera: richieste da provare')}${colab.followHTML()}`,
    init: colab.followInit,
    notes: { t: 6, who: 'AB', text: 'Lasciate questa slide proiettata mentre lavorano. Girate tra i banchi. Il “🐞” è il modello di segnalazione di un errore; il “🧠” collega al corso di Python: farsi spiegare il codice.' },
  },
  {
    sec: 'Laboratorio', cls: 'warm',
    html: () => `${head('Piano B', 'La cella di partenza, già funzionante')}${colab.starterHTML()}`,
    init: colab.starterInit,
    notes: { t: 1, who: 'AB', text: 'Per chi è bloccato o se Gemini non risponde: questa cella funziona da sola, senza nessuna IA e senza abbonamenti. Da qui si possono chiedere modifiche a Gemini (in Colab o su gemini.google.com). Se il gioco non compare: serve la connessione a internet (three.js arriva da jsdelivr).' },
  },
  {
    sec: 'Laboratorio', cls: 'warm',
    html: () => `${head('Se qualcosa non va', 'Problemi tipici e cosa chiedere')}
      ${flipCards([
        { ico: '⬜', front: 'Non compare niente', sub: 'clic', back: 'Chiedi: <i>“La cella non mostra niente. Controlla che l’import di three.js sia un modulo ES dall’URL di jsdelivr e che l’HTML sia restituito con IPython.display.HTML.”</i>' },
        { ico: '⌨️', front: 'I tasti non vanno', sub: 'clic', back: 'Prima <b>clicca sul gioco</b>. Se ancora non va: <i>“Le frecce non muovono il personaggio. Ascolta i tasti sul riquadro del gioco con tabindex=0.”</i>' },
        { ico: '✨', front: 'Gemini non c’è o è finito', sub: 'clic', back: 'Il pulsante non compare o hai esaurito le richieste gratuite? Apri <b>gemini.google.com</b> (gratis) in un’altra scheda e copia il codice nella cella. Oppure parti dalla <b>cella di partenza</b>.' },
        { ico: '🌀', front: 'Si è rotto tutto', sub: 'clic', back: 'Torna alla <b>versione che funzionava</b> (Ctrl+Z o la cella di prima) e chiedi la modifica in un passo più piccolo.' },
      ], { cols: 4, height: 440 })}`,
    init: bindFlips,
    notes: { t: 1, who: 'AB', text: 'Da mostrare quando i primi incontrano problemi. Sono anche un ripasso del “descrivere bene l’errore”.' },
  },

  // ===== Chiusura =====
  {
    sec: 'Chiusura',
    html: () => `${head('Responsabilità', 'Prima di pubblicare un gioco fatto con l’IA')}
      ${flipCards([
        { ico: '✅', front: 'Funziona davvero?', sub: 'clic', back: 'Provalo come lo userà qualcun altro: altri dispositivi, altri giocatori, casi strani. L’IA non lo fa per te.' },
        { ico: '©️', front: 'Di chi è?', sub: 'clic', back: 'Modelli 3D, musiche, personaggi famosi: servono licenze. Chiedere all’IA “fai Super Mario” non lo rende tuo.' },
        { ico: '🔒', front: 'Dati e privacy', sub: 'clic', back: 'Non incollare nei prompt dati personali, password, chiavi. Un gioco per bambini non deve raccogliere dati.' },
        { ico: '🧠', front: 'Lo capisco?', sub: 'clic', back: 'Se non capisci il codice non puoi ripararlo né garantirlo. Farsi spiegare il codice dall’IA è il modo migliore per imparare.' },
      ], { cols: 4, height: 450 })}`,
    init: bindFlips,
    notes: { t: 2, who: 'A', text: 'Collegamento con il corso: le stesse domande valgono per qualsiasi uso dell’IA generativa (e sono al centro dell’AI Act europeo per i sistemi più rischiosi).' },
  },
  {
    sec: 'Chiusura',
    html: () => `<div class="row" style="justify-content:space-between;align-items:flex-end">${head('Quiz', 'Vediamo cosa è rimasto')}<div class="dots" id="qDots"></div></div>
      <div class="col grow" style="justify-content:center;gap:16px">
        <h3 id="qText" style="font-size:38px"></h3>
        <div class="col" id="qOpts" style="gap:14px;flex:none"></div>
        <p id="qWhy" class="big" style="min-height:50px"></p>
      </div>
      <div class="row" style="justify-content:flex-end;gap:12px"><button class="btn light" id="qPrev">◀ Indietro</button><button class="btn" id="qNext">Avanti ▶</button></div>`,
    init(root) {
      let i = 0;
      const show = () => {
        const q = QUIZ[i];
        $('#qText', root).textContent = `${i + 1}. ${q.q}`;
        $('#qWhy', root).textContent = '';
        $('#qOpts', root).innerHTML = q.o.map((o, k) => `<button class="qopt" data-k="${k}">${'ABC'[k]}. ${esc(o)}</button>`).join('');
        $('#qDots', root).innerHTML = QUIZ.map((_, k) => `<i class="${k === i ? 'cur' : ''}"></i>`).join('');
        $$('.qopt', root).forEach((b) => (b.onclick = () => {
          $$('.qopt', root).forEach((x) => x.classList.toggle('right', +x.dataset.k === q.a));
          if (+b.dataset.k !== q.a) b.classList.add('wrong');
          $('#qWhy', root).textContent = '💡 ' + q.why;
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
    html: () => `${head('Per finire', 'Cosa portiamo a casa')}
      <div class="grow" style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px;align-content:center">
        ${card('🎯', 'Prompt precisi', 'Cosa, dove, come si comporta, con quale strumento: meno l’IA deve indovinare, meglio è.', 'frag')}
        ${card('🔁', 'Descrivi, genera, prova, correggi', 'Una modifica alla volta, salvando ciò che funziona.', 'frag')}
        ${card('🥽', 'Un mondo 3D ha pochi mattoni', 'Scena, camera, luci, oggetti, game loop, input. WebXR lo porta nel visore.', 'frag')}
        ${card('🧑', 'Le scelte restano nostre', 'Idee, prove, responsabilità: l’IA accelera, non decide.', 'frag')}
      </div>
      <div class="row" style="justify-content:space-between;align-items:center">
        <p class="muted" style="font-size:22px">Slide e demo: <b>${ONLINE}</b></p>
        <h3>Domande? 🙋</h3>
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
  return `<b>Slide ${i + 1}</b> · 🎤 <b>${esc(who(n.who || 'A'))}</b> · ⏱ ${n.t || 0}′ (al minuto ${before}–${before + (n.t || 0)} di ${total})<br>${esc(n.text || '')}`;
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
  if (t0) { t0 = null; clearInterval(tick); $('#timer').textContent = '⏱ avvia'; return; }
  t0 = Date.now();
  const upd = () => {
    const m = Math.floor((Date.now() - t0) / 60000), sec = Math.floor((Date.now() - t0) / 1000) % 60;
    $('#timer').textContent = `⏱ ${m}:${String(sec).padStart(2, '0')} / ${total}′`;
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
