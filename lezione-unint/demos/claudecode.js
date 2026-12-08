// Ricostruzione interattiva (schema semplificato, non l'interfaccia vera) della scheda Code dell'app desktop di Claude,
// come l'abbiamo usata per creare "I tre amici robot". Ogni zona numerata, cliccata, spiega a cosa serve
// e cosa è successo davvero nella sessione in cui è nato il gioco.
import { $, $$ } from '../util.js?v=20261208';

const ZONES = [
  { name: 'La cartella di lavoro',
    what: 'Claude Code lavora dentro una cartella del nostro PC: vede i file, li legge e li modifica lì, non in una chat separata.',
    ours: 'La cartella <code>robot-vr/</code>: un robot per file (<code>js/robots/emo.js</code>, <code>loona.js</code>, <code>aibi.js</code>), i livelli in <code>js/levels.js</code>, le foto dei robot da cui partire.' },
  { name: 'La chat',
    what: 'Si scrive in italiano cosa si vuole. Claude risponde, ma soprattutto agisce: crea file, esegue comandi, prova il risultato.',
    ours: 'Circa 35 richieste in un giorno, da “cercali online per capire come sono fatti” a “nella modalità coccole metti la possibilità di vestirli”.' },
  { name: 'Le modalità: piano e automatica',
    what: 'In <b>modalità piano</b> Claude esplora il progetto e propone un piano senza toccare i file; parte solo quando lo approviamo. In <b>modalità automatica</b> esegue da solo i passi ordinari.',
    ours: 'Per ogni modalità nuova (palco, coccole e lanci, guardaroba, laboratorio) prima il piano, poi il codice. Le correzioni piccole in automatica.' },
  { name: 'I permessi',
    what: 'Le azioni delicate o verso l’esterno (cancellare, pubblicare) richiedono il nostro consenso. Il push su GitHub lo abbiamo sempre fatto noi.',
    ours: '“Sto per pushare: mi fai un check per vedere se ci sono segreti?” Ha controllato i file e, su nostra richiesta, ha tolto dal repository le foto e la cartella <code>.claude</code>.' },
  { name: 'L’elenco delle attività',
    what: 'Mentre lavora mostra i passi che sta facendo e quelli che mancano: si segue il lavoro senza leggere ogni riga.',
    ours: 'Per i vestiti: punti di aggancio sulla testa, vassoio con cappelli e occhiali, prova nel browser. Spuntati uno alla volta.' },
  { name: 'L’anteprima nel browser',
    what: 'Avvia il gioco in locale, lo apre in un browser dentro l’app, clicca, legge gli errori e fa screenshot per controllare il proprio lavoro.',
    ours: 'Il file <code>.claude/launch.json</code> avvia <code>serve.ps1</code> su <code>localhost:8080</code>. Così ha visto i robot “sciolti” guardandoli dall’alto, come un bambino. Nel visore non può entrare: lì abbiamo provato noi.' },
  { name: 'Git e la pubblicazione',
    what: 'Ogni versione buona diventa un commit: si può sempre tornare indietro. Con il push il sito si aggiorna su GitHub Pages, gratis.',
    ours: 'Il Meta Quest apre il gioco dall’indirizzo di GitHub Pages. Quando una modifica ha fatto sparire la voce dei robot, i commit hanno aiutato a capire cosa era cambiato.' },
];

const num = (i) => `<span class="ccnum" data-z="${i}">${i + 1}</span>`;

export function html() {
  return `<div class="row grow" style="gap:22px">
    <div class="ccwin" style="flex:1.45">
      <div class="cctop">
        <span class="ccdots"><i></i><i></i><i></i></span><b>Claude · Code</b>
        <span class="ccchip zone" data-z="0">${num(0)}robot-vr</span>
        <span class="ccchip zone" data-z="6">${num(6)}main · commit</span>
      </div>
      <div class="ccbody">
        <div class="ccside zone" data-z="0">
          <p class="cclabel">File</p>
          <div>index.html</div><div>js/</div><div style="padding-left:14px">levels.js</div><div style="padding-left:14px">robots/</div><div style="padding-left:28px">emo.js</div><div style="padding-left:28px">loona.js</div><div style="padding-left:14px">game/wardrobe.js</div><div>serve.ps1</div><div>.claude/launch.json</div>
        </div>
        <div class="ccmain">
          <div class="ccchat zone" data-z="1">${num(1)}
            <div class="ccmsg u">Nella modalità coccole metti la possibilità di vestirli</div>
            <div class="ccmsg a">Aggiungo un vassoio con cappelli, occhiali e papillon: si prendono con il controller e si agganciano sulla testa del robot.</div>
            <div class="ccperm zone" data-z="3">${num(3)}<b>Vuoi consentire questa azione?</b><span>Togliere dal repository le foto dei robot</span><span class="ccbtns"><i>Consenti</i><i>Nega</i></span></div>
          </div>
          <div class="cctasks zone" data-z="4">${num(4)}
            <div>[x] Punti di aggancio sulla testa</div><div>[x] Vassoio dei vestiti</div><div>[ ] Prova nel browser</div>
          </div>
          <div class="ccinput"><span class="ccmode zone" data-z="2">${num(2)}Piano</span><span class="ccph">Scrivi una richiesta…</span><span class="ccsend">Invia</span></div>
        </div>
        <div class="ccprev zone" data-z="5">${num(5)}
          <div class="ccurl">localhost:8080/</div>
          <div class="ccmini"><b>I tre amici robot</b><i></i><i class="ok"></i><i></i></div>
        </div>
      </div>
    </div>
    <div class="col" style="gap:14px">
      <div class="card grow" id="ccInfo" style="justify-content:center"></div>
      <p class="small">Schema semplificato della scheda Code dell’app desktop di Claude, non l’interfaccia reale. Gli esempi vengono dalla sessione in cui è nato <i>I tre amici robot</i>.</p>
    </div>
  </div>`;
}

export function init(root) {
  const show = (i) => {
    const z = ZONES[i];
    $('#ccInfo', root).innerHTML = `<div class="row" style="align-items:center;gap:14px"><span class="ccbig">${i + 1}</span><h3 style="font-size:32px">${z.name}</h3></div>
      <p>${z.what}</p><div class="card accent" style="background:var(--soft)"><p><b>Nel nostro gioco:</b> ${z.ours}</p></div>`;
    $$('.zone', root).forEach((el) => el.classList.toggle('sel', +el.dataset.z === i));
  };
  $$('.zone', root).forEach((el) => (el.onclick = (e) => { e.stopPropagation(); show(+el.dataset.z); }));
  $('#ccInfo', root).innerHTML = '<h3>Clicca un numero sullo schema</h3><p class="muted">Sette funzioni che abbiamo impostato o usato per creare <i>I tre amici robot</i>.</p>';
}
