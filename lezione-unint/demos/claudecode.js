// La scheda Code dell'app desktop di Claude: schermata vera della sessione in cui è nato "I tre amici robot"
// (img/claude-code.png, ritagliata senza la barra laterale). Sopra ci sono 7 zone cliccabili:
// le posizioni sono in percentuale dell'immagine [sinistra, alto, larghezza, altezza].
import { $, $$ } from '../util.js?v=20261208c';

const ZONES = [
  { name: 'La cartella di lavoro', box: [74.6, 1.5, 25, 10.5],
    what: 'Il pannello “Ambiente” dice dove lavora Claude: su questo computer, nella cartella del progetto. Vede i file, li legge e li modifica lì, non in una chat separata.',
    ours: 'La cartella <code>Tirocinio</code> del repository <code>gioco_visore</code>: dentro, <code>robot-vr/</code> con un file per ogni robot e i livelli in <code>js/levels.js</code>.' },
  { name: 'La chat', box: [18.4, 8.3, 49.2, 8.5],
    what: 'Si scrive in italiano cosa si vuole. Claude risponde, ma soprattutto agisce sui file del progetto.',
    ours: 'La prima delle circa 35 richieste della giornata: “Vorrei creare un gioco per dei bambini con i robot Loona, Emo e Aibi…”.' },
  { name: 'Cosa ha fatto l’agente', box: [6, 21, 55.5, 3.4],
    what: 'Ogni azione è riassunta in una riga che si apre con un clic: ricerche sul web, file creati o modificati, comandi eseguiti, prove nel browser.',
    ours: '“Cercato sul web 3 volte, creato …md”: prima di scrivere codice ha cercato le schede dei robot e ha salvato tutto nel file del piano.' },
  { name: 'Le domande del piano', box: [6, 33.6, 40.3, 25.2],
    what: 'In <b>modalità piano</b> Claude esplora, fa domande e propone un piano senza toccare i file. Parte solo quando lo approviamo.',
    ours: 'Ci ha chiesto tipo di gioco, età dei bambini, obiettivo. Le risposte sono nostre: “ho un visore Meta”, “facciamolo che la fascia d’età si possa scegliere all’inizio”, “Educativo”.' },
  { name: 'Modello e modalità', box: [52.5, 95.4, 13.5, 3.6],
    what: 'Sotto la casella di testo si scelgono il modello e la modalità. Con <b>Auto</b> esegue da solo i passi ordinari; le azioni delicate o verso l’esterno restano a noi.',
    ours: 'Piano per ogni funzione nuova (palco, coccole e lanci, guardaroba, laboratorio), automatica per le correzioni. Il push su GitHub l’abbiamo sempre fatto noi, dopo avergli chiesto di controllare che non ci fossero segreti.' },
  { name: 'Output', box: [74.6, 42.8, 25, 26.8],
    what: 'I file prodotti nella sessione, apribili con un clic. Le pagine web si aprono in un browser dentro l’app, dove Claude stesso clicca, legge gli errori e controlla il proprio lavoro.',
    ours: 'Il gioco (<code>index.html</code>), il <code>README.md</code> e una presentazione. Nel browser ha visto i robot “sciolti” guardandoli dall’alto; nel visore non può entrare: lì abbiamo provato noi.' },
  { name: 'Git', box: [74.6, 12.6, 13, 3.6],
    what: 'Il ramo Git su cui si lavora. Ogni versione buona diventa un commit: si può sempre tornare indietro. Con il push il sito si aggiorna su GitHub Pages, gratis.',
    ours: 'Il Meta Quest apre il gioco dall’indirizzo di GitHub Pages. Quando una modifica ha fatto sparire la voce dei robot, i commit hanno aiutato a capire cosa era cambiato.' },
];

export function html() {
  return `<div class="row grow" style="gap:24px">
    <div class="ccshot">
      <img src="img/claude-code.png" onerror="this.parentElement.classList.add('noimg')" alt="La scheda Code dell’app desktop di Claude durante la sessione del gioco dei robot">
      ${ZONES.map((z, i) => `<button class="zone" data-z="${i}" style="left:${z.box[0]}%;top:${z.box[1]}%;width:${z.box[2]}%;height:${z.box[3]}%"><span class="ccnum">${i + 1}</span></button>`).join('')}
    </div>
    <div class="col" style="gap:12px">
      <div class="card grow" id="ccInfo" style="justify-content:center"></div>
      <p class="small">Schermata vera della scheda Code dell’app desktop di Claude, nella sessione in cui è nato <i>I tre amici robot</i>.</p>
    </div>
  </div>`;
}

export function init(root) {
  const show = (i) => {
    const z = ZONES[i];
    $('#ccInfo', root).innerHTML = `<div class="row" style="align-items:center;gap:14px"><span class="ccbig">${i + 1}</span><h3 style="font-size:30px">${z.name}</h3></div>
      <p style="font-size:21px">${z.what}</p><div class="card accent" style="background:var(--soft);padding:16px 20px"><p style="font-size:20px"><b>Nel nostro gioco:</b> ${z.ours}</p></div>`;
    $$('.zone', root).forEach((el) => el.classList.toggle('sel', +el.dataset.z === i));
  };
  $$('.zone', root).forEach((el) => (el.onclick = (e) => { e.stopPropagation(); show(+el.dataset.z); }));
  $('#ccInfo', root).innerHTML = '<h3>Clicca un numero sulla schermata</h3><p class="muted">Sette parti della scheda Code che abbiamo usato per creare <i>I tre amici robot</i>.</p>';
}
