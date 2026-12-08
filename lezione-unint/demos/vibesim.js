// Demo "vibe coding simulato": si scrive una richiesta, l'"IA" (simulata, a regole) aggiorna il codice three.js
// e la scena 3D accanto si ricostruisce. Il codice mostrato è vero three.js e corrisponde a ciò che si vede.
// C'è un errore voluto: il cubo "che ruota" non ruota (= al posto di +=). La classe deve accorgersene.
import { $, $$, esc, wait, codeHTML, diff, loadThree, threeError } from '../util.js?v=20261208c';

const CHIPS = [
  'Crea un prato verde con il cielo azzurro',
  'Aggiungi un cubo rosso che ruota',
  'Metti 10 monete d’oro sparse sul prato',
  'Aggiungi un giocatore che si muove con le frecce',
  'Fallo saltare con la barra spaziatrice',
  'Rendilo più bello',
  'Atmosfera al tramonto con un po’ di nebbia',
  'Aggiungi qualche albero',
  'Fai il cubo blu',
  'Rendi il gioco giocabile nel visore VR',
  'Annulla l’ultima modifica',
];
const FIX = 'Il cubo non ruota! Controlla l’animazione';
const COLORS = { rosso: 'red', blu: 'royalblue', verde: 'limegreen', giallo: 'gold', viola: 'purple', arancione: 'orange', nero: 'black', bianco: 'white', rosa: 'hotpink' };

const empty = () => ({ floor: false, cube: false, bug: false, cubeColor: 'red', coins: 0, player: false, jump: false, sunset: false, trees: 0, vr: false });

// ---------------- dal "prompt" alle modifiche (regole semplici, come un'IA finta) ----------------
function interpret(text, s) {
  const t = text.toLowerCase().replace(/’/g, "'");
  if (/annulla|torna indietro|undo/.test(t)) return { undo: true };
  const n = { ...s }, said = [];
  let vague = false;
  if (/non ruota|non gira|fermo|è fermo|correggi|sistema|bug|errore|non funziona/.test(t)) {
    if (s.cube && s.bug) { n.bug = false; said.push('hai ragione, scusa! Nell’animazione scrivevo <code>cubo.rotation.y = 0.01</code>: così l’angolo resta sempre uguale. Ora è <code>+= 0.01</code> e aumenta a ogni fotogramma'); }
    else said.push('ho controllato, ma qui non vedo errori. Mi descrivi cosa succede e cosa ti aspettavi?');
  }
  if (/prato|pavimento|terreno|erba|cielo|mondo|scena/.test(t) && !s.floor) { n.floor = true; said.push('ho creato il prato e il cielo'); }
  const col = Object.keys(COLORS).find((c) => new RegExp('\\b' + c).test(t));
  if (/cubo/.test(t)) {
    if (!s.cube) { n.cube = true; n.bug = true; if (col) n.cubeColor = COLORS[col]; said.push(`ho aggiunto un cubo ${col || 'rosso'} che ruota su se stesso.`); }
    else if (col && COLORS[col] !== s.cubeColor) { n.cubeColor = COLORS[col]; said.push(`ho colorato il cubo di ${col}`); }
  }
  if (/monet/.test(t)) {
    const num = Math.min(40, parseInt((t.match(/\d+/) || [10])[0], 10) || 10);
    if (num !== s.coins) { n.coins = num; said.push(`ho sparso ${num} monete d’oro che girano`); }
  }
  if (/giocatore|personaggio|player|avatar/.test(t) && !s.player) { n.player = true; said.push('ho aggiunto il giocatore (capsula blu): si muove con le frecce e raccoglie le monete'); }
  if (/salt/.test(t)) {
    if (!n.player) { n.player = true; said.push('ho aggiunto un giocatore'); }
    if (!s.jump) { n.jump = true; said.push('ho aggiunto il salto con la barra spaziatrice e la gravità'); }
  }
  if (/tramonto|sera|nebbia|atmosfera/.test(t) && !s.sunset) { n.sunset = true; said.push('ho messo una luce arancione da tramonto e la nebbia in lontananza'); }
  if (/alber|bosco|foresta/.test(t)) { const k = Math.min(30, parseInt((t.match(/\d+/) || [8])[0], 10) || 8); if (k !== s.trees) { n.trees = k; said.push(`ho piantato ${k} alberi`); } }
  if (/\bvr\b|visore|realtà virtuale|quest/.test(t) && !s.vr) { n.vr = true; said.push('ho attivato WebXR: nel browser del visore comparirà il pulsante “ENTER VR”'); }
  if (!said.length && /bell|miglior|figo|carin|wow|stupendo/.test(t)) vague = true;
  return { next: n, said, vague };
}

// ---------------- dallo stato al codice ----------------
function codeFor(s) {
  const L = [];
  L.push("import * as THREE from 'three';");
  if (s.vr) L.push("import { VRButton } from 'three/addons/webxr/VRButton.js';");
  L.push('', 'const renderer = new THREE.WebGLRenderer({ antialias: true });');
  L.push('document.body.appendChild(renderer.domElement);');
  L.push('const scena = new THREE.Scene();');
  if (s.floor || s.sunset) L.push(`scena.background = new THREE.Color('${s.sunset ? '#ff9a62' : 'skyblue'}');`);
  if (s.sunset) L.push("scena.fog = new THREE.Fog('#ff9a62', 12, 35);");
  L.push('const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);');
  L.push('camera.position.set(0, 7, 13);');
  L.push('camera.lookAt(0, 0, 0);');
  L.push(`const sole = new THREE.DirectionalLight('${s.sunset ? '#ffb070' : 'white'}', 2);`);
  L.push('sole.position.set(5, 10, 4);');
  L.push("scena.add(sole, new THREE.AmbientLight('white', 0.6));");
  L.push('const mat = (colore) => new THREE.MeshStandardMaterial({ color: colore });');
  if (s.floor) {
    L.push('', '// prato');
    L.push("const prato = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), mat('forestgreen'));");
    L.push('prato.rotation.x = -Math.PI / 2;');
    L.push('scena.add(prato);');
  }
  if (s.cube) {
    L.push('', '// cubo');
    L.push(`const cubo = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 1.5), mat('${s.cubeColor}'));`);
    L.push('cubo.position.set(0, 1, 0);');
    L.push('scena.add(cubo);');
  }
  if (s.coins) {
    L.push('', `// ${s.coins} monete d'oro`);
    L.push('const monete = [];');
    L.push(`for (let i = 0; i < ${s.coins}; i++) {`);
    L.push("  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.1, 24), mat('gold'));");
    L.push('  m.rotation.x = Math.PI / 2;');
    L.push('  m.position.set(Math.random() * 20 - 10, 0.8, Math.random() * 16 - 8);');
    L.push('  monete.push(m);');
    L.push('  scena.add(m);');
    L.push('}');
  }
  if (s.trees) {
    L.push('', '// alberi');
    L.push(`for (let i = 0; i < ${s.trees}; i++) {`);
    L.push("  const chioma = new THREE.Mesh(new THREE.ConeGeometry(1, 2.5, 8), mat('darkgreen'));");
    L.push('  chioma.position.set(Math.random() * 26 - 13, 1.6, -6 - Math.random() * 7);');
    L.push('  scena.add(chioma);');
    L.push('}');
  }
  if (s.player) {
    L.push('', '// giocatore e tastiera');
    L.push("const giocatore = new THREE.Mesh(new THREE.CapsuleGeometry(0.5, 1), mat('royalblue'));");
    L.push('giocatore.position.set(-4, 1, 4);');
    L.push('scena.add(giocatore);');
    L.push('const tasti = {};');
    L.push('addEventListener(\'keydown\', (e) => (tasti[e.key] = true));');
    L.push('addEventListener(\'keyup\', (e) => (tasti[e.key] = false));');
    if (s.coins) L.push('let punti = 0;');
    if (s.jump) L.push('let velY = 0;');
  }
  if (s.vr) {
    L.push('', '// realtà virtuale (WebXR)');
    L.push('renderer.xr.enabled = true;');
    L.push('document.body.appendChild(VRButton.createButton(renderer));');
  }
  L.push('', '// il game loop: si ripete a ogni fotogramma');
  L.push('renderer.setAnimationLoop(() => {');
  if (s.cube) L.push(s.bug ? '  cubo.rotation.y = 0.01;' : '  cubo.rotation.y += 0.01;');
  if (s.coins) L.push('  for (const m of monete) m.rotation.z += 0.05;');
  if (s.player) {
    L.push('  if (tasti.ArrowLeft) giocatore.position.x -= 0.1;');
    L.push('  if (tasti.ArrowRight) giocatore.position.x += 0.1;');
    L.push('  if (tasti.ArrowUp) giocatore.position.z -= 0.1;');
    L.push('  if (tasti.ArrowDown) giocatore.position.z += 0.1;');
    if (s.jump) {
      L.push("  if (tasti[' '] && giocatore.position.y <= 1) velY = 0.25;");
      L.push('  velY -= 0.012;');
      L.push('  giocatore.position.y = Math.max(1, giocatore.position.y + velY);');
    }
    if (s.coins) {
      L.push('  for (const m of monete) {');
      L.push('    if (m.visible && m.position.distanceTo(giocatore.position) < 1.1) {');
      L.push('      m.visible = false;');
      L.push('      punti++;');
      L.push('    }');
      L.push('  }');
    }
  }
  L.push('  renderer.render(scena, camera);');
  L.push('});');
  return L;
}

export function html() {
  return `<div class="row grow" style="gap:18px">
    <div class="col" style="flex:none;width:420px;gap:10px">
      <div class="chat grow card" id="vsChat" style="padding:14px;background:var(--soft)"></div>
      <div class="input"><input id="vsIn" placeholder="Scrivi una richiesta…" autocomplete="off"><button class="btn" id="vsSend">Invia</button></div>
      <div class="chips" id="vsChips" style="max-height:200px;overflow-y:auto"></div>
    </div>
    <div class="col" style="gap:10px">
      <div class="view3d grow" id="vsView" tabindex="0"><div class="hud" id="vsHud"></div><div class="hint">clic qui, poi frecce e spazio · trascina per ruotare</div></div>
      <div class="row" style="gap:10px;align-items:center"><button class="btn light" id="vsHint" style="font-size:18px;padding:8px 14px">Mostra l’errore</button><button class="btn light" id="vsReset" style="font-size:18px;padding:8px 14px">Ricomincia</button><span class="small" style="font-size:16px">Simulazione: risposte preparate, ma il codice è three.js vero.</span></div>
    </div>
    <div class="code" id="vsCode" style="flex:1.05;font-size:14.5px"></div>
  </div>`;
}

export function init(root) {
  let state = empty(), code = codeFor(state), hist = [], showBug = false, busy = false;
  const chat = $('#vsChat', root), codeBox = $('#vsCode', root), view = $('#vsView', root), hud = $('#vsHud', root);
  const used = new Set();

  const showCode = (isNew = []) => {
    const cls = code.map((l, i) => (showBug && state.bug && l.includes('rotation.y = 0.01') ? 'bug' : isNew[i] ? 'new' : ''));
    codeBox.innerHTML = codeHTML(code, cls);
    const first = $('.ln.new, .ln.bug', codeBox);
    if (first) codeBox.scrollTop = Math.max(0, first.offsetTop - 60);
  };
  const msg = (cls, html) => { chat.insertAdjacentHTML('beforeend', `<div class="msg ${cls}">${html}</div>`); chat.scrollTop = chat.scrollHeight; return chat.lastElementChild; };
  const renderChips = () => {
    const all = state.cube && state.bug ? [FIX, ...CHIPS] : CHIPS;
    $('#vsChips', root).innerHTML = all.map((c) => `<button class="chip${c === FIX ? ' fix' : ''}${used.has(c) ? ' used' : ''}">${esc(c)}</button>`).join('');
    $$('.chip', root).forEach((b) => (b.onclick = () => send(b.textContent)));
  };

  async function send(text) {
    text = text.trim();
    if (!text || busy) return;
    busy = true; used.add(text);
    msg('u', esc(text));
    const typing = msg('a', '<span class="muted">sta scrivendo il codice…</span>');
    await wait(700);
    const r = interpret(text, state);
    if (r.undo) {
      if (hist.length) { state = hist.pop(); typing.innerHTML = 'Ok, ho annullato l’ultima modifica.'; }
      else typing.innerHTML = 'Non c’è niente da annullare.';
    } else if (r.vague) {
      typing.classList.add('err');
      typing.innerHTML = 'Più bello come? Posso cambiare <b>luci</b>, <b>colori</b>, aggiungere <b>oggetti</b> o <b>effetti</b>… Dimmi cosa vuoi vedere.';
    } else if (!r.said.length) {
      typing.classList.add('err');
      typing.innerHTML = 'Non ho capito cosa cambiare (oppure è già così). Prova a dire <b>cosa</b> vuoi vedere, <b>dove</b> e <b>come</b> si comporta.';
    } else {
      hist.push(state); state = r.next;
      const t = r.said.join('; ');
      typing.innerHTML = t[0].toUpperCase() + t.slice(1) + '.';
    }
    const lines = codeFor(state);
    const isNew = diff(code, lines);
    code = lines;
    showCode(isNew);
    renderChips();
    world?.build(state);
    busy = false;
  }

  $('#vsSend', root).onclick = () => { send($('#vsIn', root).value); $('#vsIn', root).value = ''; };
  $('#vsIn', root).onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') $('#vsSend', root).onclick(); };
  $('#vsHint', root).onclick = () => { showBug = !showBug; showCode(); if (!state.bug) msg('a', 'Al momento non c’è nessun errore nascosto nel codice.'); };
  $('#vsReset', root).onclick = () => { state = empty(); hist = []; used.clear(); code = codeFor(state); chat.innerHTML = ''; greet(); showCode(); renderChips(); world?.build(state); };
  const greet = () => msg('a', 'Ciao! Descrivimi il mondo 3D che vuoi: scrivo io il codice. Comincia dal prato e dal cielo.');
  greet(); showCode(); renderChips();

  // ---------------- la scena 3D vera ----------------
  let world = null;
  loadThree().then(({ THREE, OrbitControls }) => {
    world = makeWorld(THREE, OrbitControls, view, hud);
    world.build(state);
  }).catch((e) => threeError(view, e));

  return {
    enter: () => world?.start(),
    leave: () => world?.stop(),
  };
}

function makeWorld(THREE, OrbitControls, view, hud) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  view.prepend(renderer.domElement);
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.set(0, 7, 13);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 0, 0);
  controls.enableKeys = false;
  controls.update();
  const scene = new THREE.Scene();
  const mat = (c) => new THREE.MeshStandardMaterial({ color: c });
  let o = { coins: [] }, s = {}, running = false, score = 0;
  const keys = {};
  view.addEventListener('keydown', (e) => {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) { e.preventDefault(); e.stopPropagation(); keys[e.key] = true; }
  });
  view.addEventListener('keyup', (e) => { keys[e.key] = false; });
  view.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

  function build(st) {
    s = st; score = 0;
    scene.clear(); o = {};
    scene.background = new THREE.Color(st.floor || st.sunset ? (st.sunset ? '#ff9a62' : 'skyblue') : '#0d1627');
    scene.fog = st.sunset ? new THREE.Fog('#ff9a62', 12, 35) : null;
    const sun = new THREE.DirectionalLight(st.sunset ? '#ffb070' : 'white', 2);
    sun.position.set(5, 10, 4);
    scene.add(sun, new THREE.AmbientLight('white', 0.6));
    if (st.floor) { const p = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), mat('forestgreen')); p.rotation.x = -Math.PI / 2; scene.add(p); }
    else scene.add(new THREE.GridHelper(30, 30, '#3a4a6a', '#22304a'));
    if (st.cube) { o.cube = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 1.5), mat(st.cubeColor)); o.cube.position.set(0, 1, 0); scene.add(o.cube); }
    o.coins = [];
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < st.coins; i++) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.1, 24), new THREE.MeshStandardMaterial({ color: 'gold', emissive: '#7a5200', roughness: 0.4 }));
      m.rotation.x = Math.PI / 2; m.position.set(rnd() * 20 - 10, 0.8, rnd() * 16 - 8);
      if (Math.hypot(m.position.x + 4, m.position.z - 4) < 2.5) m.position.x += 5; // non sotto il giocatore
      o.coins.push(m); scene.add(m);
    }
    for (let i = 0; i < st.trees; i++) {
      const c = new THREE.Mesh(new THREE.ConeGeometry(1, 2.5, 8), mat('darkgreen'));
      c.position.set(rnd() * 26 - 13, 1.6, -6 - rnd() * 7); scene.add(c);
    }
    if (st.player) { o.player = new THREE.Mesh(new THREE.CapsuleGeometry(0.5, 1, 4, 12), mat('royalblue')); o.player.position.set(-4, 1, 4); scene.add(o.player); o.vy = 0; }
    updateHud();
  }
  function updateHud() {
    const parts = [];
    if (s.player && s.coins) parts.push(`Monete ${score} / ${s.coins}`);
    if (s.vr) parts.push('VR attiva');
    hud.textContent = parts.join('   ');
  }
  function frame() {
    if (!running) return;
    if (!view.offsetParent) { running = false; return; } // la slide non è più visibile
    requestAnimationFrame(frame);
    const w = view.clientWidth, h = view.clientHeight;
    if (renderer.domElement.width !== Math.round(w * renderer.getPixelRatio()) || renderer.domElement.height !== Math.round(h * renderer.getPixelRatio())) {
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    }
    if (o.cube) { if (s.bug) o.cube.rotation.y = 0.01; else o.cube.rotation.y += 0.01; }
    for (const m of o.coins) m.rotation.z += 0.05;
    if (o.player) {
      const p = o.player.position;
      if (keys.ArrowLeft) p.x -= 0.1; if (keys.ArrowRight) p.x += 0.1;
      if (keys.ArrowUp) p.z -= 0.1; if (keys.ArrowDown) p.z += 0.1;
      if (s.jump) { if (keys[' '] && p.y <= 1) o.vy = 0.25; o.vy -= 0.012; p.y = Math.max(1, p.y + o.vy); }
      for (const m of o.coins) if (m.visible && m.position.distanceTo(p) < 1.1) { m.visible = false; score++; updateHud(); }
    }
    renderer.render(scene, camera);
  }
  const start = () => { if (!running) { running = true; frame(); } };
  const stop = () => { running = false; };
  start();
  return { build, start, stop };
}
