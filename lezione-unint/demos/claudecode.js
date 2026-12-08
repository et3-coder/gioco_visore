// Ricostruzione interattiva (schema semplificato, non l'interfaccia vera) della scheda Code dell'app desktop di Claude,
// come l'abbiamo usata per creare i giochi e queste slide. Ogni zona numerata, cliccata, spiega a cosa serve
// e cosa abbiamo fatto noi con quella funzione.
import { $, $$ } from '../util.js';

const ZONES = [
  { ico: '📁', name: 'La cartella di lavoro',
    what: 'Claude Code lavora dentro una cartella del nostro PC: vede i file, li legge e li modifica lì, non in una chat separata.',
    ours: 'La cartella <code>Tirocinio</code>, con i due giochi (<code>robot-vr/</code>, <code>vibe-coding/</code>) e queste slide (<code>lezione-unint/</code>).' },
  { ico: '💬', name: 'La chat',
    what: 'Si scrive in italiano cosa si vuole. Claude risponde, ma soprattutto agisce: crea file, esegue comandi, prova il risultato.',
    ours: '“Devo fare una lezione alla UNINT… voglio slide interattive”, “togli la parte sugli LLM”, “il quiz è troppo facile”.' },
  { ico: '📋', name: 'La modalità piano',
    what: 'Prima di toccare i file, Claude esplora il progetto, fa domande e scrive un piano. Parte solo quando lo approviamo.',
    ours: 'Per queste slide ci ha chiesto durata, lingua, tipo di interattività e se parlare di Python; poi ha proposto la scaletta.' },
  { ico: '🛡️', name: 'I permessi',
    what: 'Per comandi e azioni delicate chiede il permesso. Le azioni verso l’esterno (commit, push, pubblicare) le fa solo se gliele chiediamo.',
    ours: 'Commit e push su GitHub li ha fatti solo dopo il nostro “ho finito, fai il commit” e “sì, fai il push”.' },
  { ico: '✅', name: 'L’elenco delle attività',
    what: 'Mentre lavora mostra i passi che sta facendo e quelli che mancano: si segue il lavoro senza leggere ogni riga.',
    ours: '“Scrivere le demo”, “Scrivere tutte le slide”, “Verificare nel browser”… spuntati uno alla volta.' },
  { ico: '🌐', name: 'L’anteprima nel browser',
    what: 'Avvia il sito in locale, lo apre in un browser dentro l’app, clicca, legge gli errori e fa screenshot per controllare il proprio lavoro.',
    ours: 'Un file <code>.claude/launch.json</code> dice come avviare il server (<code>serve.ps1</code>). Così ha trovato e corretto da solo la scena 3D che non partiva.' },
  { ico: '⎇', name: 'Git e la pubblicazione',
    what: 'Ogni versione buona diventa un commit: si può sempre tornare indietro. Con il push il sito si aggiorna su GitHub Pages, gratis.',
    ours: 'La storia dei commit della slide precedente è proprio questa. Il visore apre il gioco dall’indirizzo di GitHub Pages.' },
];

const num = (i) => `<span class="ccnum" data-z="${i}">${i + 1}</span>`;

export function html() {
  return `<div class="row grow" style="gap:22px">
    <div class="ccwin" style="flex:1.45">
      <div class="cctop">
        <span class="ccdots"><i></i><i></i><i></i></span><b>Claude · Code</b>
        <span class="ccchip zone" data-z="0">${num(0)}📁 Tirocinio</span>
        <span class="ccchip zone" data-z="6">${num(6)}⎇ main · commit</span>
      </div>
      <div class="ccbody">
        <div class="ccside zone" data-z="0">
          <p class="cclabel">File</p>
          <div>📂 robot-vr/</div><div>📂 vibe-coding/</div><div>📂 lezione-unint/</div><div style="padding-left:16px">📄 slide.js</div><div style="padding-left:16px">📂 demos/</div><div>⚙️ .claude/launch.json</div>
        </div>
        <div class="ccmain">
          <div class="ccchat zone" data-z="1">${num(1)}
            <div class="ccmsg u">Il quiz è troppo facile: la risposta giusta è sempre la più lunga</div>
            <div class="ccmsg a">Riscrivo le risposte: quella giusta non sarà mai la più lunga e cambierà posizione.</div>
            <div class="ccperm zone" data-z="3">${num(3)}<b>🛡️ Vuoi eseguire questo comando?</b><span>git push</span><span class="ccbtns"><i>Consenti</i><i>Nega</i></span></div>
          </div>
          <div class="cctasks zone" data-z="4">${num(4)}
            <div>✅ Riscrivere le domande</div><div>✅ Controllare le lunghezze</div><div>⏳ Verificare nel browser</div>
          </div>
          <div class="ccinput"><span class="ccmode zone" data-z="2">${num(2)}📋 Piano</span><span class="ccph">Scrivi una richiesta…</span><span class="ccsend">➤</span></div>
        </div>
        <div class="ccprev zone" data-z="5">${num(5)}
          <div class="ccurl">localhost:8070/lezione-unint/</div>
          <div class="ccmini"><b>Vediamo cosa è rimasto</b><i></i><i class="ok"></i><i></i></div>
        </div>
      </div>
    </div>
    <div class="col" style="gap:14px">
      <div class="card grow" id="ccInfo" style="justify-content:center"></div>
      <p class="small">Schema semplificato della scheda Code dell’app desktop di Claude, non l’interfaccia reale. Clicca i numeri.</p>
    </div>
  </div>`;
}

export function init(root) {
  const show = (i) => {
    const z = ZONES[i];
    $('#ccInfo', root).innerHTML = `<div class="row" style="align-items:center;gap:14px"><span class="ccbig">${i + 1}</span><h3 style="font-size:34px">${z.ico} ${z.name}</h3></div>
      <p>${z.what}</p><div class="card accent" style="box-shadow:none;background:var(--soft)"><p><b>Nel nostro progetto:</b> ${z.ours}</p></div>`;
    $$('.zone', root).forEach((el) => el.classList.toggle('sel', +el.dataset.z === i));
  };
  $$('.zone', root).forEach((el) => (el.onclick = (e) => { e.stopPropagation(); show(+el.dataset.z); }));
  $('#ccInfo', root).innerHTML = '<div class="ico">👆</div><h3>Clicca un numero sullo schema</h3><p class="muted">Sette cose che abbiamo impostato o usato per creare i giochi e queste slide.</p>';
}
