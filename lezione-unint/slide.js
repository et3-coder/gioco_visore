// Slide del laboratorio "Un gioco 3D con l'IA, in Google Colab" (UNINT, LM-52, corso di IA).
// Lezione solo pratica di 90 minuti: la teoria su vibe coding e Claude è stata fatta in un'altra lezione.
// Frecce per avanzare, N per le note, F per lo schermo intero, T per il cronometro.
import { $, $$, esc } from './util.js?v=20261213';
import * as lab from './demos/lab.js?v=20261213';

// Nomi di chi parla: cambiateli qui (A e B compaiono nelle note di ogni slide)
const SPEAKERS = { A: 'Elena', B: 'Luca' };
const COURSE = 'Corso di Intelligenza Artificiale · LM-52 · UNINT';
const FOOTER = 'UNINT · LM-52 · Corso di Intelligenza Artificiale';
const ONLINE = 'https://et3-coder.github.io/gioco_visore/lezione-unint/';

const who = (k) => (k === 'AB' ? `${SPEAKERS.A} e ${SPEAKERS.B}` : SPEAKERS[k]);
const nn = (k) => String(k).padStart(2, '0');
const head = (eyebrow, title) => `<div class="head"><p class="eyebrow">${eyebrow}</p><h2>${title}</h2></div>`;
const card = (n, title, text, extra = '') => `<div class="card ${extra}">${n ? `<span class="num">${n}</span>` : ''}<h3>${title}</h3>${text ? `<p>${text}</p>` : ''}</div>`;
const tappa = (k, t, who, text) => ({
  sec: 'Il gioco a tappe',
  html: () => `${head(`Tappa ${k + 1} di 5 · ${t} minuti`, lab.TAPPE[k].title)}${lab.tappaHTML(k)}`,
  init: lab.tappaInit(k),
  notes: { t, who, text },
});

// ---------------- le slide ----------------
const SLIDES = [
  // ===== Apertura =====
  {
    sec: 'Apertura', cls: 'dark',
    html: () => `<div class="col grow" style="justify-content:center;gap:30px">
        <p class="eyebrow">${COURSE} · Laboratorio</p>
        <h1>Un gioco 3D con l’IA,<br>in <span class="hl">Google Colab</span></h1>
        <div class="rule"></div>
        <p class="big muted">90 minuti di pratica: lo costruite voi, una richiesta alla volta, con Gemini. Gratis.</p>
        <p class="speakers">${esc(SPEAKERS.A)} &nbsp;·&nbsp; ${esc(SPEAKERS.B)}</p>
      </div>`,
    notes: { t: 1, who: 'AB', text: 'Presentatevi. Premete T per far partire il cronometro (in basso a destra). N per queste note, F per lo schermo intero. La teoria sul vibe coding e su Claude l’hanno già fatta: oggi solo pratica.' },
  },
  {
    sec: 'Apertura',
    html: () => `${head('Cosa faremo', 'Dal prato vuoto al vostro gioco')}
      <div class="row grow">
        <div class="col agenda" style="flex:1.3">
          ${[['Preparazione', 'Colab, Gemini, primo notebook', '5′'], ['Il gioco a tappe', 'Mondo, personaggio, monete, nemico, rifinitura: uguale per tutti', '39′'], ['Caccia all’errore', 'Una cella con un errore da far correggere', '6′'], ['Fase libera', 'Ognuno trasforma il proprio gioco', '25′'], ['Mostra il tuo gioco', 'Alcuni giochi al proiettore', '8′']]
            .map(([t, d, m], k) => `<div class="arow frag"><span class="num">${nn(k + 1)}</span><div><h3>${t}</h3><p class="muted">${d}</p></div><span class="min">${m}</span></div>`).join('')}
        </div>
        <div class="col" style="gap:16px;justify-content:center">
          <p class="eyebrow">Tre regole</p>
          ${card('01', 'Una richiesta alla volta', 'Così sai sempre cosa ha rotto cosa.')}
          ${card('02', 'Prova sempre', 'Esegui la cella e gioca prima di chiedere altro.')}
          ${card('03', 'Tieni la cella che funziona', 'Ogni versione nuova in un blocco nuovo, sotto la precedente.')}
        </div>
      </div>`,
    notes: { t: 3, who: 'A', text: 'Le parti compaiono con la freccia. Insistete sulle tre regole: sono il metodo che hanno visto nella lezione teorica, ora lo applicano. Lavorano da soli, ognuno sul proprio PC.' },
  },
  {
    sec: 'Apertura',
    html: () => `${head('Preparazione · 5 minuti', 'Pronti a partire')}
      <div class="grow" style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px;align-content:center">
        ${card('01', 'Aprite Colab', '<b>colab.research.google.com</b> con il vostro account Google personale', 'frag')}
        ${card('02', 'Nuovo notebook', 'File → Nuovo notebook. Rinominatelo, per esempio “Il mio gioco”', 'frag')}
        ${card('03', 'Trovate Gemini', 'Il pulsante Gemini nel notebook apre la chat a lato. Lì incollerete le richieste', 'frag')}
        ${card('04', 'Aprite queste slide', `<b>${ONLINE.replace('https://', '')}</b>: ogni richiesta ha il suo pulsante Copia`, 'frag')}
      </div>
      <div class="row" style="gap:20px">
        <div class="card warn" style="flex:1"><h3>Gemini non c’è o finisce le richieste?</h3><p>Aprite <b>gemini.google.com</b> (gratis) in un’altra scheda e copiate il codice che vi dà in una cella di Colab. Oppure usate le celle già pronte di ogni tappa.</p></div>
        <div class="card accent" style="flex:1"><h3>Costo zero</h3><p>Colab gratuito con il runtime standard (niente GPU, niente Colab Pro), three.js gratuito, nessuna chiave API, nessun abbonamento.</p></div>
      </div>`,
    notes: { t: 5, who: 'B', text: 'Gemini in Colab risulta disponibile anche senza abbonamento, con limiti di uso, per maggiorenni nei Paesi supportati: PRIMA della lezione provate con un account Google gratuito che il pulsante compaia. Fate usare l’account personale: quelli istituzionali possono avere Gemini disattivato. Girate tra i banchi finché tutti hanno il notebook aperto.' },
  },

  // ===== Il gioco a tappe =====
  tappa(0, 8, 'A', 'Tutti incollano la stessa richiesta: è lunga perché contiene i vincoli tecnici che fanno funzionare il gioco dentro Colab (three.js da jsdelivr, una sola cella, niente librerie da installare). Fate notare che le tappe successive saranno brevi. Il trucco: Colab mostra l’HTML prodotto da una cella Python, quindi il gioco three.js gira nel notebook. Chi ha problemi usa la cella pronta.'),
  tappa(1, 8, 'B', 'Ricordate di cliccare sul gioco prima di usare le frecce. Ogni nuova versione in un blocco nuovo, sotto: se qualcosa si rompe, quella di prima c’è ancora.'),
  tappa(2, 8, 'A', 'Primo momento in cui il gioco diventa un gioco. Chiedete a qualcuno di leggere ad alta voce la parte di codice che fa sparire la moneta: servirà per l’esercizio dell’errore.'),
  tappa(3, 8, 'B', 'È la tappa più lunga da descrivere: fate notare che il prompt dice esattamente cosa deve succedere e quando. Se Gemini sbaglia qualcosa, è il momento per allenarsi a descrivere l’errore.'),
  tappa(4, 7, 'A', 'Tre richieste piccole, una alla volta, provando dopo ognuna. Chi è veloce può già passare alla fase libera; chi è indietro copia la cella della tappa 5.'),

  // ===== Caccia all'errore =====
  {
    sec: 'Caccia all’errore',
    html: () => `${head('Caccia all’errore · 6 minuti', 'Un errore da far correggere a Gemini')}${lab.bugHTML()}`,
    init: lab.bugInit,
    notes: { t: 6, who: 'B', text: 'Tutti copiano la cella con l’errore in un blocco nuovo e giocano. Aspettate che qualcuno se ne accorga (il punteggio sale da solo restando su una moneta), poi fate scrivere la segnalazione senza guardare il codice. Con la freccia mostrate una buona segnalazione e poi la riga che manca.' },
  },

  // ===== Fase libera =====
  {
    sec: 'Fase libera',
    html: () => `${head('Fase libera · 20 minuti', 'Trasformate il vostro gioco')}
      <p class="small">Scegliete un’idea alla volta, oppure scrivete la vostra. Dopo ogni richiesta: eseguite, giocate, poi la successiva.</p>
      ${lab.ideasHTML()}`,
    init: lab.ideasInit,
    notes: { t: 20, who: 'AB', text: 'Lasciate questa slide proiettata e girate tra i banchi. Incoraggiate a scrivere idee proprie, non solo quelle della lista. Se qualcuno si blocca: tornare alla cella che funzionava e chiedere la modifica in un passo più piccolo. A 5 minuti dalla fine chiedete chi vuole mostrare il proprio gioco.' },
  },
  {
    sec: 'Fase libera',
    html: () => `${head('Capire il codice · 5 minuti', 'Fatevi spiegare cosa avete costruito')}
      ${lab.spiegaHTML()}
      <p class="big center">Il codice è vostro solo se sapete <b>dove</b> mettere le mani: è il ponte con il corso di Python.</p>`,
    init: lab.spiegaInit,
    notes: { t: 5, who: 'A', text: 'Fate scegliere una domanda a testa. La 2 collega al corso: Python qui fa solo da contenitore, il gioco è JavaScript. La 4 è un esercizio: trovare il numero da soli, poi verificare cambiandolo.' },
  },

  // ===== Chiusura =====
  {
    sec: 'Chiusura',
    html: () => `${head('Mostra il tuo gioco · 8 minuti', 'Tre domande per chi presenta')}
      <div class="grow" style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;align-content:center">
        ${card('01', 'Che cosa hai cambiato?', 'Fai vedere il gioco e la modifica di cui sei più soddisfatto.')}
        ${card('02', 'Quale richiesta ha funzionato meglio?', 'Leggila ad alta voce: cosa la rendeva chiara?')}
        ${card('03', 'Un errore e come l’hai risolto', 'Cosa è successo, cosa hai scritto a Gemini, quante prove ci sono volute.')}
      </div>`,
    notes: { t: 8, who: 'AB', text: 'Tre o quattro studenti, due minuti ciascuno, dal proprio PC collegato al proiettore oppure condividendo il notebook. Valorizzate soprattutto i racconti degli errori.' },
  },
  {
    sec: 'Chiusura', cls: 'dark',
    html: () => `${head('Conclusioni', 'Cosa portiamo a casa')}
      <div class="grow" style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px;align-content:center">
        ${card('01', 'Richieste precise', 'Cosa, dove, come si comporta, quando si vince: meno l’IA deve indovinare, meglio è.', 'frag')}
        ${card('02', 'Una modifica alla volta', 'E una prova dopo ognuna, tenendo la versione che funziona.', 'frag')}
        ${card('03', 'Errori descritti bene', 'Cosa ho fatto, cosa è successo, cosa mi aspettavo.', 'frag')}
        ${card('04', 'Capire, non solo copiare', 'Farsi spiegare il codice è il modo più veloce per imparare.', 'frag')}
      </div>
      <div class="row" style="justify-content:space-between;align-items:center">
        <p class="muted" style="font-size:22px">Slide, richieste e celle pronte: <b>${ONLINE}</b></p>
        <h3>Domande?</h3>
      </div>`,
    notes: { t: 2, who: 'AB', text: 'Lasciate l’indirizzo proiettato: le richieste e le celle restano disponibili. Ringraziate e aprite alle domande.' },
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
