// Laboratorio pratico in Google Colab: un gioco 3D costruito a tappe con Gemini, poi trasformato liberamente.
// Il trucco: Colab mostra l'HTML prodotto da una cella Python (IPython.display.HTML), quindi un gioco three.js
// gira dentro il notebook senza installare niente.
//
// Per ogni tappa c'è una "cella di recupero" già funzionante, per chi resta indietro. Le celle nascono tutte
// dallo stesso modello (GIOCO): ogni riga che finisce con //@N compare dalla tappa N in poi; //@Nbug solo nella
// versione con l'errore voluto, //@Nok in tutte tranne quella (sempre dalla tappa N).
import { $, $$, esc, copy, codeHTML } from '../util.js?v=20261213';

const GIOCO = `<div id="gioco" tabindex="0" style="position:relative;width:100%;height:480px;outline:none;font:bold 20px sans-serif;color:white">
  <div id="info" style="position:absolute;left:12px;top:8px;text-shadow:0 1px 3px black">Clicca qui, poi usa le frecce</div> //@2
  <div id="tempo" style="position:absolute;right:12px;top:8px;text-shadow:0 1px 3px black"></div> //@5
  <div id="messaggio" style="position:absolute;inset:0;display:none;align-items:center;justify-content:center;text-align:center;font-size:34px;background:rgba(0,0,0,0.45)"></div> //@4
</div>
<script type="module">
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

// ---------- il mondo ----------
const box = document.getElementById('gioco');
const larghezza = box.clientWidth || 800;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(larghezza, 480);
box.prepend(renderer.domElement);

const scena = new THREE.Scene();
scena.background = new THREE.Color('skyblue');
const camera = new THREE.PerspectiveCamera(60, larghezza / 480, 0.1, 100);
camera.position.set(0, 14, 16); // in alto e un po' indietro
camera.lookAt(0, 0, 0);
scena.add(new THREE.AmbientLight('white', 0.6));
const sole = new THREE.DirectionalLight('white', 2);
sole.position.set(5, 10, 4);
scena.add(sole);
const mat = (colore) => new THREE.MeshStandardMaterial({ color: colore });

const prato = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), mat('forestgreen'));
prato.rotation.x = -Math.PI / 2; // il piano nasce in verticale: lo sdraiamo
scena.add(prato);

// alberi: un tronco (cilindro) e una chioma (cono)
for (const [x, z] of [[-12, -12], [11, -11], [-11, 10], [12, 12], [0, -13]]) {
  const tronco = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 1.5), mat('saddlebrown'));
  tronco.position.set(x, 0.75, z);
  const chioma = new THREE.Mesh(new THREE.ConeGeometry(1.2, 2.5, 8), mat('darkgreen'));
  chioma.position.set(x, 2.7, z);
  scena.add(tronco, chioma);
}

// ---------- il personaggio ---------- //@2
const giocatore = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat('royalblue')); //@2
giocatore.position.y = 0.5; //@2
scena.add(giocatore); //@2
const velocita = 0.12; //@2
const tasti = {}; //@2
box.addEventListener('keydown', (e) => { tasti[e.key] = true; e.preventDefault(); }); //@2
box.addEventListener('keyup', (e) => { tasti[e.key] = false; }); //@2
const info = document.getElementById('info'); //@2

// ---------- le monete ---------- //@3
const monete = []; //@3
for (let i = 0; i < 10; i++) { //@3
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.1, 24), mat('gold')); //@3
  m.rotation.x = Math.PI / 2; //@3
  monete.push(m); //@3
  scena.add(m); //@3
} //@3
let punti = 0; //@3

// ---------- il nemico ---------- //@4
const nemico = new THREE.Mesh(new THREE.SphereGeometry(0.6, 24, 16), mat('crimson')); //@4
nemico.position.y = 0.6; //@4
scena.add(nemico); //@4
let t = 0; // il tempo che fa muovere il nemico //@4
let fine = false; //@4
const messaggio = document.getElementById('messaggio'); //@4
function finePartita(testo) { //@4
  fine = true; //@4
  messaggio.textContent = testo; //@4
  messaggio.style.display = 'flex'; //@4
} //@4
box.addEventListener('keydown', (e) => { if (e.key === 'r' || e.key === 'R') nuovaPartita(); }); //@4

// ---------- timer e suono ---------- //@5
const orologio = new THREE.Clock(); //@5
let tempoRimasto = 60; //@5
const tempo = document.getElementById('tempo'); //@5
const audio = new AudioContext(); //@5
box.addEventListener('keydown', () => audio.resume()); // il browser fa partire l'audio solo dopo un tasto //@5
function suono() { //@5
  const nota = audio.createOscillator(); //@5
  const volume = audio.createGain(); //@5
  nota.frequency.value = 880; //@5
  volume.gain.setValueAtTime(0.2, audio.currentTime); //@5
  volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.2); //@5
  nota.connect(volume).connect(audio.destination); //@5
  nota.start(); //@5
  nota.stop(audio.currentTime + 0.2); //@5
} //@5

// ---------- una nuova partita ---------- //@3
function nuovaPartita() { //@3
  for (const m of monete) { //@3
    m.position.set(Math.random() * 24 - 12, 0.6, Math.random() * 24 - 12); //@3
    if (m.position.length() < 3) m.position.x += 5; // niente monete sotto il giocatore //@3
    m.visible = true; //@3
  } //@3
  punti = 0; //@3
  info.textContent = 'Monete: 0 / 10'; //@3
  giocatore.position.set(0, 0.5, 0); //@3
  t = 0; //@4
  fine = false; //@4
  messaggio.style.display = 'none'; //@4
  tempoRimasto = 60; //@5
} //@3
nuovaPartita(); //@3

// ---------- il game loop: si ripete a ogni fotogramma ----------
renderer.setAnimationLoop(() => {
  const dt = orologio.getDelta(); // secondi dall'ultimo fotogramma //@5
  if (!fine) { //@4
    // movimento con le frecce, senza uscire dal prato //@2
    if (tasti.ArrowLeft) giocatore.position.x -= velocita; //@2
    if (tasti.ArrowRight) giocatore.position.x += velocita; //@2
    if (tasti.ArrowUp) giocatore.position.z -= velocita; //@2
    if (tasti.ArrowDown) giocatore.position.z += velocita; //@2
    giocatore.position.x = Math.max(-14, Math.min(14, giocatore.position.x)); //@2
    giocatore.position.z = Math.max(-14, Math.min(14, giocatore.position.z)); //@2

    // monete: ruotano e si raccolgono toccandole //@3
    for (const m of monete) { //@3
      m.rotation.z += 0.05; //@3
      if (m.visible && m.position.distanceTo(giocatore.position) < 1) { //@3
        m.visible = false; //@3ok
        punti++; //@3
        info.textContent = 'Monete: ' + punti + ' / 10'; //@3
        suono(); //@5
      } //@3
    } //@3

    // il nemico va avanti e indietro; se mi tocca ho perso //@4
    t += 0.02; //@4
    nemico.position.x = Math.cos(t) * 11; // parte lontano dal cubo //@4
    nemico.position.z = Math.sin(t * 0.5) * 6; //@4
    if (nemico.position.distanceTo(giocatore.position) < 1.1) finePartita('Hai perso! Premi R per ricominciare'); //@4
    if (punti === 10) finePartita('Hai vinto! Premi R per giocare ancora'); //@4

    // il timer: se arriva a zero ho perso //@5
    tempoRimasto -= dt; //@5
    tempo.textContent = 'Tempo: ' + Math.ceil(Math.max(0, tempoRimasto)); //@5
    if (tempoRimasto <= 0) finePartita('Tempo scaduto! Premi R per ricominciare'); //@5
  } //@4

  // la camera segue il giocatore, in modo morbido //@5
  camera.position.lerp(new THREE.Vector3(giocatore.position.x, 9, giocatore.position.z + 11), 0.08); //@5
  camera.lookAt(giocatore.position); //@5
  renderer.render(scena, camera);
});
</script>`;

// Il codice del gioco a una certa tappa (1-5); bug = la tappa 3 con l'errore voluto
export function gameHTML(level, bug = false) {
  return GIOCO.split('\n').flatMap((line) => {
    const m = line.match(/^(.*?)\s*\/\/@(\d)(ok|bug)?$/);
    if (!m) return [line];
    const [, code, lv, kind] = m;
    if (+lv > level) return [];
    if (kind === 'ok' && bug) return [];
    if (kind === 'bug' && !bug) return [];
    return [code];
  }).join('\n');
}
export const cell = (level, bug = false) => `from IPython.display import HTML\n\nHTML("""\n${gameHTML(level, bug)}\n""")`;

const VINCOLI = `Vincoli tecnici:
- Usa Python solo per mostrare l'HTML: from IPython.display import HTML.
- Dentro l'HTML usa three.js 0.160 come modulo ES importato da https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js (niente importmap, niente file locali, niente immagini esterne).
- Crea le forme con le geometrie di three.js (scatole, sfere, coni, cilindri).
- Il riquadro di gioco deve essere alto 480 px e ricevere i tasti solo dopo un clic (tabindex="0").
- Deve funzionare con il Colab gratuito e il runtime standard: niente GPU, niente chiavi API, niente servizi a pagamento, niente librerie da installare con pip.
- Codice commentato in italiano, semplice da capire per chi sta imparando.`;

const COMPLETA = 'Lascia tutto il resto com’è e dammi la cella completa.';

export const TAPPE = [
  { title: 'Il mondo',
    prompts: [`Scrivi il codice per una sola cella di Google Colab che mostri un mondo 3D con three.js. Per ora solo il mondo, senza personaggi: un prato verde quadrato, il cielo azzurro, una luce come il sole, cinque alberi fatti con un cilindro marrone e un cono verde, la camera che guarda il prato dall'alto in diagonale.\n\n${VINCOLI}`],
    checks: ['Sotto la cella compare un riquadro con il cielo azzurro', 'Si vedono il prato e gli alberi, illuminati', 'Nessun messaggio di errore rosso sotto la cella'],
    fix: 'Riquadro bianco o vuoto? Scrivi: “Sotto la cella non compare niente. Controlla l’import di three.js da jsdelivr e che l’HTML sia restituito con IPython.display.HTML.”' },
  { title: 'Il personaggio',
    prompts: [`Aggiungi un personaggio: un cubo blu al centro del prato che si muove con le frecce della tastiera e non può uscire dal prato. In alto a sinistra scrivi “Clicca qui, poi usa le frecce”. ${COMPLETA}`],
    checks: ['Dopo un clic sul gioco, le frecce muovono il cubo', 'Il cubo si ferma al bordo del prato', 'La pagina di Colab non scorre quando premi le frecce'],
    fix: 'Le frecce non fanno niente? Prima clicca sul gioco. Se ancora non va: “Le frecce non muovono il cubo: ascolta i tasti sul riquadro del gioco con tabindex=0 e blocca lo scorrimento della pagina.”' },
  { title: 'Le monete',
    prompts: [`Aggiungi 10 monete dorate sparse a caso sul prato, che ruotano su se stesse. Quando il cubo ne tocca una, la moneta sparisce e il punteggio in alto a sinistra sale, così: “Monete: 3 / 10”. ${COMPLETA}`],
    checks: ['Le monete girano su se stesse', 'Toccandole spariscono', 'Il punteggio sale di uno per moneta'],
    fix: 'Il punteggio non cambia? Descrivi cosa vedi: “Tocco una moneta ma il punteggio resta a 0. Mi aspetto che salga di uno e che la moneta sparisca.”' },
  { title: 'Nemico e fine partita',
    prompts: [`Aggiungi un nemico: una sfera rossa che va avanti e indietro sul prato. Se tocca il cubo, il gioco si ferma e al centro compare “Hai perso! Premi R per ricominciare”. Se raccolgo tutte le monete compare “Hai vinto!”. Con il tasto R si ricomincia da capo con le monete in posti nuovi. ${COMPLETA}`],
    checks: ['La sfera rossa si muove da sola', 'Se ti tocca compare “Hai perso!” e tutto si ferma', 'Con R si ricomincia; con 10 monete compare “Hai vinto!”'],
    fix: 'Perdi subito appena parte il gioco? “La partita finisce appena inizia: il nemico parte sopra di me. Fallo partire lontano dal cubo.”' },
  { title: 'Rifinitura',
    prompts: [`Aggiungi un timer di 60 secondi in alto a destra: se arriva a zero compare “Tempo scaduto!” e la partita finisce. ${COMPLETA}`,
      `Fai in modo che la camera segua il cubo da dietro e dall’alto, con un movimento morbido. ${COMPLETA}`,
      `Aggiungi un suono breve quando raccolgo una moneta, generato con la Web Audio API, senza file esterni. ${COMPLETA}`],
    checks: ['Il timer scende e a zero la partita finisce', 'La camera segue il cubo senza scatti', 'Prendendo una moneta si sente un “bip”'],
    fix: 'Nessun suono? Il browser fa partire l’audio solo dopo un tasto o un clic: “Il suono non si sente: riattiva l’AudioContext alla prima pressione di un tasto.”' },
];

// ---------------- una tappa ----------------
export function tappaHTML(k) {
  const tp = TAPPE[k];
  return `<div class="tappa grow">
    <div class="col" style="gap:12px;flex:1.35">
      <p class="small">${tp.prompts.length > 1 ? 'Le richieste, una alla volta: incolla, esegui, prova, poi la successiva' : 'La richiesta da incollare in Gemini'}</p>
      ${tp.prompts.map((p, i) => `<div class="prompt pcopy${tp.prompts.length > 1 ? '' : ' grow'}" style="font-size:${k === 0 ? 17 : 20}px"><span class="num">${tp.prompts.length > 1 ? String(i + 1).padStart(2, '0') : ''}</span>${esc(p)}<button class="btn light" data-p="${i}">Copia</button></div>`).join('')}
    </div>
    <div class="col" style="gap:14px">
      <div class="card accent"><h3>Funziona se…</h3><ul>${tp.checks.map((c) => `<li>${c}</li>`).join('')}</ul></div>
      <div class="card"><h3>Se non va</h3><p>${tp.fix}</p></div>
      <div class="card warn"><h3>Rimasti indietro?</h3><p>Copia la cella già pronta di questa tappa e riparti da lì.</p><button class="btn" data-cell="1" style="align-self:flex-start">Copia la cella della tappa ${k + 1}</button></div>
    </div>
  </div>`;
}
export function tappaInit(k) {
  return (root) => {
    $$('[data-p]', root).forEach((b) => (b.onclick = () => copy(TAPPE[k].prompts[+b.dataset.p], b)));
    $('[data-cell]', root).onclick = (e) => copy(cell(k + 1), e.currentTarget);
  };
}

// ---------------- l'esercizio con l'errore ----------------
export function bugHTML() {
  return `<div class="row grow" style="gap:24px">
    <div class="col" style="flex:1.2;gap:12px">
      <div class="card accent"><h3>1. Copia ed esegui questa cella in un nuovo blocco</h3><p>È il gioco della tappa 3, con un errore nascosto. Gioca finché non lo trovi.</p><button class="btn" id="bugCopy" style="align-self:flex-start">Copia la cella con l’errore</button></div>
      <div class="card"><h3>2. Scrivi a Gemini cosa non va</h3><p>Senza guardare il codice. Tre parti: <b>cosa ho fatto</b>, <b>cosa è successo</b>, <b>cosa mi aspettavo</b>.</p></div>
      <div class="card"><h3>3. Controlla la correzione</h3><p>Esegui la cella corretta e verifica che l’errore non ci sia più.</p></div>
    </div>
    <div class="col" style="gap:14px">
      <div class="prompt frag" style="font-size:21px"><span class="num">Una buona segnalazione</span>
“Quando resto fermo sopra una moneta, il punteggio continua a salire e la moneta non sparisce. Mi aspetto che ogni moneta valga un punto e poi sparisca. Correggi il codice e spiegami qual era l’errore.”</div>
      <div class="card frag"><h3>L’errore</h3><p>Manca una riga: <code>m.visible = false;</code>. La moneta resta “raccoglibile” e a ogni fotogramma (circa 60 al secondo) vale un altro punto.</p></div>
    </div>
  </div>`;
}
export function bugInit(root) {
  $('#bugCopy', root).onclick = (e) => copy(cell(3, true), e.currentTarget);
}

// ---------------- la fase libera ----------------
const IDEE = [
  ['Aspetto', ['Trasforma il mondo in una spiaggia al tramonto: sabbia, mare, cielo arancione e palme.', 'Sostituisci il cubo con un piccolo robot fatto di forme semplici: corpo, testa, due occhi e un’antenna.', 'Aggiungi le ombre e una leggera nebbia in lontananza.']],
  ['Regole', ['Aggiungi il salto con la barra spaziatrice e alcune piattaforme sospese con delle monete sopra.', 'Aggiungi una gemma che vale 5 punti ma resta visibile solo per 5 secondi.', 'Aggiungi 3 vite, mostrate in alto: il nemico ne toglie una invece di far finire subito la partita.']],
  ['Difficoltà', ['Quando raccolgo tutte le monete, si passa a un livello nuovo con un nemico in più e più veloce.', 'Fai in modo che il nemico mi insegua invece di andare avanti e indietro.', 'Aggiungi degli ostacoli fissi (rocce) che il cubo non può attraversare.']],
  ['Interfaccia e suono', ['Aggiungi una schermata iniziale con il titolo del gioco e “Premi Invio per iniziare”.', 'Aggiungi una musica di sottofondo semplice, generata con la Web Audio API, che si spegne con il tasto M.', 'Mostra alla fine quanti secondi ci ho messo a raccogliere tutte le monete.']],
];
export function ideasHTML() {
  return `<div class="ideas grow">${IDEE.map(([t, list]) => `<div class="col" style="gap:10px"><p class="eyebrow" style="font-size:16px">${t}</p>${list.map((p) => `<div class="card idea"><p>${esc(p)}</p><button class="btn light" data-copy="${esc(p + ' ' + COMPLETA)}">Copia</button></div>`).join('')}</div>`).join('')}</div>`;
}
export function ideasInit(root) {
  $$('[data-copy]', root).forEach((b) => (b.onclick = () => copy(b.dataset.copy, b)));
}

// ---------------- capire il codice ----------------
export const SPIEGA = [
  'Spiegami questa cella riga per riga, in modo semplice, come a chi sta imparando a programmare.',
  'Quale parte di questa cella è Python e quale è JavaScript? Perché serve Python?',
  'Che cosa succede a ogni fotogramma dentro renderer.setAnimationLoop?',
  'Se volessi rendere il cubo più veloce, quale numero dovrei cambiare? Non cambiarlo tu: dimmi dove.',
];
export function spiegaHTML() {
  return `<div class="grow" style="display:grid;grid-template-columns:1fr 1fr;gap:18px;align-content:center">${SPIEGA.map((p, i) => `<div class="card idea"><span class="num">${String(i + 1).padStart(2, '0')}</span><p style="font-size:23px">“${esc(p)}”</p><button class="btn light" data-copy="${esc(p)}">Copia</button></div>`).join('')}</div>`;
}
export const spiegaInit = ideasInit;
