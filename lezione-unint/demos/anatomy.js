// Demo "anatomia di un mondo 3D": una piccola scena three.js e degli interruttori per accendere e spegnere
// i suoi ingredienti (scena, camera, luci, oggetti, game loop, fisica, input, vista del visore).
// Per ogni ingrediente si vede il pezzo di codice che lo crea.
import { $, $$, codeHTML, loadThree, threeError } from '../util.js';

const PARTS = [
  { k: 'scene', ico: '🌍', name: 'Scena', on: true, label: 'cielo',
    what: 'Il contenitore di tutto: ogni cosa che si vede va aggiunta alla scena.',
    code: ['const scena = new THREE.Scene();', "scena.background = new THREE.Color('skyblue');", 'scena.add(robot, palla, pavimento);'] },
  { k: 'camera', ico: '🎥', name: 'Camera', on: false, label: 'vista dall’alto',
    what: 'L’occhio del giocatore: da dove guarda, con che angolo. In VR la camera è la testa di chi indossa il visore.',
    code: ['const camera = new THREE.PerspectiveCamera(60, larghezza / altezza, 0.1, 100);', 'camera.position.set(0, 4, 9);', 'camera.lookAt(robot.position);'] },
  { k: 'light', ico: '💡', name: 'Luci', on: true, label: 'accese',
    what: 'Senza luci gli oggetti sono neri. Luce del sole (direzionale) + luce ambiente.',
    code: ["const sole = new THREE.DirectionalLight('white', 2.5);", 'sole.position.set(5, 10, 4);', "scena.add(sole, new THREE.AmbientLight('white', 0.5));"] },
  { k: 'mesh', ico: '🧊', name: 'Oggetti', on: false, label: 'mostra la geometria',
    what: 'Ogni oggetto (mesh) = geometria (la forma, fatta di triangoli) + materiale (colore, lucentezza).',
    code: ['const forma = new THREE.SphereGeometry(0.5, 24, 16);', "const materiale = new THREE.MeshStandardMaterial({ color: 'orange' });", 'const palla = new THREE.Mesh(forma, materiale);'] },
  { k: 'loop', ico: '🔁', name: 'Game loop', on: true, label: 'in esecuzione',
    what: 'Il cuore del gioco: una funzione ripetuta ~60 volte al secondo (72-120 nel visore). Aggiorna e ridisegna.',
    code: ['renderer.setAnimationLoop(() => {', '  aggiorna();            // muovi, controlla, conta i punti', '  renderer.render(scena, camera);', '});'] },
  { k: 'physics', ico: '🏀', name: 'Fisica', on: true, label: 'gravità',
    what: 'Regole che imitano il mondo reale: gravità, rimbalzi, urti. Qui la scriviamo a mano in due righe.',
    code: ['velocita.y -= 9.8 * dt;                 // gravità', 'palla.position.y += velocita.y * dt;', 'if (palla.position.y < 0.5) velocita.y *= -0.8;  // rimbalzo'] },
  { k: 'input', ico: '🎮', name: 'Input', on: true, label: 'frecce attive',
    what: 'Come il giocatore agisce: tastiera e mouse sul PC; controller, mani e sguardo nel visore.',
    code: ["addEventListener('keydown', (e) => (tasti[e.key] = true));", 'if (tasti.ArrowLeft) robot.position.x -= 3 * dt;', '// nel visore: renderer.xr.getController(0)'] },
  { k: 'stereo', ico: '🥽', name: 'Vista del visore', on: false, label: 'due occhi',
    what: 'Il visore disegna la scena due volte, una per occhio, da punti leggermente diversi (~6,4 cm): così si vede la profondità.',
    code: ['renderer.xr.enabled = true;', "document.body.appendChild(VRButton.createButton(renderer));", '// three.js disegna da solo un’immagine per occhio'] },
];

export function html() {
  return `<div class="row grow" style="gap:22px">
    <div class="view3d" id="anView" tabindex="0" style="flex:1.35"><div class="hint">trascina per girare · clic qui e frecce per muovere il robot</div></div>
    <div class="col" style="gap:12px">
      <div class="toggles" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${PARTS.map((p, i) => `<button class="tog${p.on ? ' on' : ''}" data-i="${i}" title="${p.label}" style="font-size:20px;padding:10px 12px;gap:10px"><span class="sw"></span><span style="font-size:24px">${p.ico}</span><span style="flex:1">${p.name}</span></button>`).join('')}</div>
      <div class="card grow" style="padding:16px 20px;gap:8px"><p id="anWhat" style="font-size:21px"></p><div class="code" id="anCode" style="font-size:15px"></div></div>
    </div>
  </div>`;
}

export function init(root) {
  const flags = Object.fromEntries(PARTS.map((p) => [p.k, p.on]));
  const show = (i) => {
    const p = PARTS[i];
    $('#anWhat', root).innerHTML = `<b>${p.ico} ${p.name}</b> <span class="tag" style="display:inline-block;vertical-align:middle">${flags[p.k] ? 'acceso' : 'spento'}: ${p.label}</span><br>${p.what}`;
    $('#anCode', root).innerHTML = codeHTML(p.code);
    $$('.tog', root).forEach((t) => t.classList.toggle('sel', +t.dataset.i === i));
  };
  $$('.tog', root).forEach((t) => (t.onclick = () => {
    const p = PARTS[+t.dataset.i];
    flags[p.k] = !flags[p.k];
    t.classList.toggle('on', flags[p.k]);
    show(+t.dataset.i);
  }));
  show(0);

  let world = null;
  const view = $('#anView', root);
  loadThree().then(({ THREE, OrbitControls }) => { world = makeWorld(THREE, OrbitControls, view, flags); }).catch((e) => threeError(view, e));
  return { enter: () => world?.start(), leave: () => world?.stop() };
}

function makeWorld(THREE, OrbitControls, view, flags) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  view.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.set(0, 4, 9);
  const top = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  top.position.set(0, 16, 0.01); top.lookAt(0, 0, 0);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 1, 0); controls.update();
  const stereo = new THREE.StereoCamera();
  stereo.eyeSep = 0.5; // esagerato apposta, così la differenza tra i due occhi si nota

  const sun = new THREE.DirectionalLight('white', 2.5); sun.position.set(5, 10, 4);
  const amb = new THREE.AmbientLight('white', 0.5);
  const dim = new THREE.AmbientLight('white', 0.04);
  scene.add(sun, amb, dim);
  const mats = [];
  const mat = (c, extra = {}) => { const m = new THREE.MeshStandardMaterial({ color: c, ...extra }); mats.push(m); return m; };

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20, 10, 10), mat('#5aa469')); floor.rotation.x = -Math.PI / 2; scene.add(floor);
  // un robot "a televisore" fatto di scatole (come AIBI dei nostri giochi)
  const robot = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.6, 0.9, 20), mat('#f3f4f6')); body.position.y = 0.45;
  const head = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1, 0.8), mat('#f3f4f6')); head.position.y = 1.45;
  const screen = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.75, 0.05), mat('#1a1c20')); screen.position.set(0, 1.45, 0.41);
  const eyeM = mat('#7dff6a', { emissive: '#3bd12a', emissiveIntensity: 1 });
  const eyes = [-0.22, 0.22].map((x) => { const e = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.32, 0.03), eyeM); e.position.set(x, 1.45, 0.45); return e; });
  robot.add(body, head, screen, ...eyes); scene.add(robot);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 16), mat('orange')); ball.position.set(2.5, 4, 0); scene.add(ball);
  const trees = [];
  for (let i = 0; i < 7; i++) {
    const t = new THREE.Mesh(new THREE.ConeGeometry(0.8, 2.2, 8), mat('#2e6b3a'));
    t.position.set(-8 + i * 2.7, 1.1, -5 - (i % 3)); scene.add(t); trees.push(t);
  }
  const cubes = [[-3, '#e5484d'], [-1.6, '#4d8dff'], [4.5, '#9b5cff']].map(([x, c]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.8), mat(c)); b.position.set(x, 0.4, 1.5); scene.add(b); return b; });

  const keys = {};
  view.addEventListener('keydown', (e) => { if (e.key.startsWith('Arrow')) { e.preventDefault(); e.stopPropagation(); keys[e.key] = true; } });
  view.addEventListener('keyup', (e) => { keys[e.key] = false; });
  view.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

  let running = false, last = 0, vy = 0, t = 0;
  function frame(now) {
    if (!running) return;
    if (!view.offsetParent) { running = false; return; }
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    const w = view.clientWidth, h = view.clientHeight;
    const pr = renderer.getPixelRatio();
    if (renderer.domElement.width !== Math.round(w * pr) || renderer.domElement.height !== Math.round(h * pr)) renderer.setSize(w, h, false);

    scene.background = new THREE.Color(flags.scene ? 'skyblue' : '#05070d');
    sun.visible = amb.visible = flags.light;
    for (const m of mats) m.wireframe = flags.mesh;

    if (flags.loop) {
      t += dt;
      eyes.forEach((e) => (e.scale.y = Math.sin(t * 1.3) > 0.97 ? 0.15 : 1));
      cubes.forEach((c, i) => (c.rotation.y += dt * (0.6 + i * 0.3)));
      if (flags.physics) {
        vy -= 9.8 * dt; ball.position.y += vy * dt;
        if (ball.position.y < 0.5) { ball.position.y = 0.5; vy = Math.abs(vy) * 0.8; if (vy < 1) vy = 7.5; }
      }
      if (flags.input) {
        const p = robot.position, sp = 3 * dt;
        if (keys.ArrowLeft) { p.x -= sp; robot.rotation.y = -Math.PI / 2; }
        if (keys.ArrowRight) { p.x += sp; robot.rotation.y = Math.PI / 2; }
        if (keys.ArrowUp) { p.z -= sp; robot.rotation.y = Math.PI; }
        if (keys.ArrowDown) { p.z += sp; robot.rotation.y = 0; }
        p.x = Math.max(-9, Math.min(9, p.x)); p.z = Math.max(-9, Math.min(9, p.z));
      }
    }

    const cam = flags.camera ? top : camera;
    if (flags.stereo) {
      cam.aspect = (w / 2) / h; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      stereo.aspect = 1; stereo.update(cam);
      renderer.setScissorTest(true);
      renderer.setScissor(0, 0, w / 2, h); renderer.setViewport(0, 0, w / 2, h); renderer.render(scene, stereo.cameraL);
      renderer.setScissor(w / 2, 0, w / 2, h); renderer.setViewport(w / 2, 0, w / 2, h); renderer.render(scene, stereo.cameraR);
      renderer.setScissorTest(false);
    } else {
      cam.aspect = w / h; cam.updateProjectionMatrix();
      renderer.setViewport(0, 0, w, h);
      renderer.render(scene, cam);
    }
  }
  const start = () => { if (!running) { running = true; last = 0; requestAnimationFrame(frame); } };
  const stop = () => { running = false; };
  start();
  return { start, stop };
}
