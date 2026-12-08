// Laboratorio in Google Colab: costruttore di prompt, prompt per iterare e cella di partenza.
// Il trucco: Colab mostra l'HTML prodotto da una cella Python (IPython.display.HTML), quindi un gioco three.js
// gira direttamente nel notebook, senza installare niente.
import { $, $$, esc, copy, codeHTML } from '../util.js?v=20261208c';

const GROUPS = [
  { k: 'mondo', name: 'Mondo', opts: ['un’isola tropicale', 'una città futuristica di notte', 'lo spazio con i pianeti', 'una foresta incantata', 'un laboratorio di robot'] },
  { k: 'chi', name: 'Personaggio', opts: ['un piccolo robot', 'un astronauta', 'un drago', 'un gatto', 'un cubo che rimbalza'] },
  { k: 'scopo', name: 'Obiettivo', opts: ['raccogliere 10 monete', 'arrivare a una bandiera', 'trovare 3 chiavi nascoste', 'consegnare pacchi a 3 case', 'sopravvivere 60 secondi'] },
  { k: 'ostacolo', name: 'Ostacoli', opts: ['nessuno', 'meteoriti che cadono', 'nemici che pattugliano', 'piattaforme sospese da saltare', 'lava che fa ripartire'] },
  { k: 'stile', name: 'Stile', opts: ['low-poly colorato', 'pastello e morbido', 'neon su sfondo scuro', 'stile giocattolo'] },
];

export const STARTER = `from IPython.display import HTML

HTML("""
<div id="gioco" tabindex="0" style="position:relative;width:100%;height:480px;outline:none">
  <div id="punti" style="position:absolute;left:12px;top:8px;color:white;font:bold 20px sans-serif">
    Monete: 0 / 10 (clicca qui, poi usa le frecce)
  </div>
</div>
<script type="module">
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const box = document.getElementById('gioco');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(box.clientWidth, 480);
box.prepend(renderer.domElement);

const scena = new THREE.Scene();
scena.background = new THREE.Color('skyblue');
const camera = new THREE.PerspectiveCamera(60, box.clientWidth / 480, 0.1, 100);
scena.add(new THREE.AmbientLight('white', 0.6));
const sole = new THREE.DirectionalLight('white', 2);
sole.position.set(5, 10, 4);
scena.add(sole);
const mat = (c) => new THREE.MeshStandardMaterial({ color: c });

const prato = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), mat('forestgreen'));
prato.rotation.x = -Math.PI / 2;
scena.add(prato);

const giocatore = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat('royalblue'));
giocatore.position.y = 0.5;
scena.add(giocatore);

const monete = [];
for (let i = 0; i < 10; i++) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.1, 24), mat('gold'));
  m.rotation.x = Math.PI / 2;
  m.position.set(Math.random() * 20 - 10, 0.6, Math.random() * 20 - 10);
  monete.push(m);
  scena.add(m);
}

const tasti = {};
box.addEventListener('keydown', (e) => { tasti[e.key] = true; e.preventDefault(); });
box.addEventListener('keyup', (e) => { tasti[e.key] = false; });
let punti = 0;

renderer.setAnimationLoop(() => {
  if (tasti.ArrowLeft) giocatore.position.x -= 0.1;
  if (tasti.ArrowRight) giocatore.position.x += 0.1;
  if (tasti.ArrowUp) giocatore.position.z -= 0.1;
  if (tasti.ArrowDown) giocatore.position.z += 0.1;
  for (const m of monete) {
    m.rotation.z += 0.05;
    if (m.visible && m.position.distanceTo(giocatore.position) < 1) {
      m.visible = false;
      punti++;
      document.getElementById('punti').textContent = 'Monete: ' + punti + ' / 10';
    }
  }
  camera.position.set(giocatore.position.x, 6, giocatore.position.z + 9);
  camera.lookAt(giocatore.position);
  renderer.render(scena, camera);
});
</script>
""")`;

export const FOLLOWUPS = [
  ['01', 'Aggiungi un messaggio “Hai vinto!” quando ho raccolto tutto, e un pulsante per ricominciare.'],
  ['02', 'Aggiungi un timer di 60 secondi visibile in alto: se finisce il tempo, il gioco mostra “Tempo scaduto”.'],
  ['03', 'Fai in modo che la camera segua il personaggio da dietro, in modo morbido.'],
  ['04', 'Aggiungi un suono breve quando raccolgo un oggetto, generato con la Web Audio API (niente file esterni).'],
  ['05', 'Non succede niente quando premo le frecce. Spiegami perché e correggi il codice.'],
  ['06', 'Spiegami il codice riga per riga, in modo semplice, come a chi sta imparando a programmare.'],
];

function build(sel) {
  const ost = sel.ostacolo === 'nessuno' ? 'Per ora nessun ostacolo.' : `Ostacoli: ${sel.ostacolo}.`;
  return `Scrivi il codice per una sola cella di Google Colab che mostri un piccolo videogioco 3D giocabile.

Il gioco:
- Ambientazione: ${sel.mondo}, stile ${sel.stile}.
- Personaggio: ${sel.chi}, che si muove con le frecce della tastiera.
- Obiettivo: ${sel.scopo}. Mostra il punteggio in alto a sinistra.
- ${ost}

Vincoli tecnici:
- Usa Python solo per mostrare l'HTML: from IPython.display import HTML.
- Dentro l'HTML usa three.js 0.160 come modulo ES importato da https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js (niente importmap, niente file locali, niente immagini esterne).
- Crea le forme con le geometrie di three.js (scatole, sfere, coni, cilindri).
- Il riquadro di gioco deve essere alto 480 px e ricevere i tasti solo dopo un clic (tabindex="0").
- Deve funzionare con il Colab gratuito e il runtime standard: niente GPU, niente chiavi API, niente servizi a pagamento, niente librerie da installare con pip.
- Codice commentato in italiano, semplice da capire per chi sta imparando.`;
}

export function builderHTML() {
  return `<div class="row grow" style="gap:24px">
    <div class="col" style="gap:6px">
      ${GROUPS.map((g) => `<div class="pgroup"><b>${g.name}</b><div class="chips">${g.opts.map((o, i) => `<button class="chip${i === 0 ? ' on' : ''}" data-g="${g.k}">${esc(o)}</button>`).join('')}</div></div>`).join('')}
      <button class="btn light" id="pbRnd" style="align-self:flex-start;font-size:20px">Combinazione casuale</button>
    </div>
    <div class="col" style="flex:1.05;gap:10px">
      <div class="prompt grow" id="pbOut"></div>
      <div class="row" style="gap:12px;align-items:center"><button class="btn o" id="pbCopy">Copia il prompt</button><span class="small">Incollalo in Gemini: in Colab oppure su gemini.google.com (gratis)</span></div>
    </div>
  </div>`;
}
export function builderInit(root) {
  const sel = Object.fromEntries(GROUPS.map((g) => [g.k, g.opts[0]]));
  const out = $('#pbOut', root);
  const render = () => {
    $$('[data-g]', root).forEach((b) => b.classList.toggle('on', sel[b.dataset.g] === b.textContent));
    out.textContent = build(sel);
  };
  $$('[data-g]', root).forEach((b) => (b.onclick = () => { sel[b.dataset.g] = b.textContent; render(); }));
  $('#pbRnd', root).onclick = () => { GROUPS.forEach((g) => (sel[g.k] = g.opts[Math.floor(Math.random() * g.opts.length)])); render(); };
  $('#pbCopy', root).onclick = (e) => copy(out.textContent, e.currentTarget);
  render();
}

export function followHTML() {
  return `<div class="grow" style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;align-content:center">
    ${FOLLOWUPS.map(([i, t]) => `<div class="card"><span class="num">${i}</span><p style="flex:1;font-size:22px">“${esc(t)}”</p><button class="btn light" data-copy="${esc(t)}" style="align-self:flex-start;font-size:18px;padding:8px 14px">Copia</button></div>`).join('')}
  </div>`;
}
export function followInit(root) {
  $$('[data-copy]', root).forEach((b) => (b.onclick = () => copy(b.dataset.copy, b)));
}

export function starterHTML() {
  return `<div class="row grow" style="gap:24px">
    <div class="code" style="flex:1.6;font-size:13.5px">${codeHTML(STARTER.split('\n'))}</div>
    <div class="col" style="gap:16px">
      <div class="card accent"><h3>Come si usa</h3><ul style="padding-left:24px"><li style="font-size:21px">Copia, incolla in una cella di Colab, ▶ esegui.</li><li style="font-size:21px">Clicca sul gioco, poi usa le frecce.</li><li style="font-size:21px">Poi chiedi modifiche a Gemini (in Colab o su gemini.google.com): “aggiungi…”, “cambia…”.</li></ul></div>
      <button class="btn o big" id="stCopy">Copia la cella</button>
      <p class="small">Funziona da sola, senza nessuna IA e senza abbonamenti. È il gioco “minimo” da cui partire se il prompt non funziona al primo colpo.</p>
    </div>
  </div>`;
}
export function starterInit(root) {
  $('#stCopy', root).onclick = (e) => copy(STARTER, e.currentTarget);
}
