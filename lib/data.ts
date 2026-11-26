export const expertises = [
  {
    title: "Diritto Penale",
    textSection:
      "Consulenza e assistenza legale integrata in tutti i settori del diritto penale e responsabilità degli enti.",
    buttonName: "overview",
    url: "/servizi-per-i-clienti/diritto-penale",
    article: [
      "Lo Studio Legale Attardi fornisce consulenza ed assistenza legale qualificata in tutti i settori del diritto penale, affiancando il cliente con rigore e tempestività nell'affrontare ogni fase del processo penale.",
      "I servizi legali offerti coprono un ampio spettro di fattispecie: reati contro la persona, reati contro il patrimonio, delitti contro la Pubblica Amministrazione, reati tributari e societari, responsabilità penale medico-chirurgica, reati ambientali ed edilizi.",
      "Per garantire la massima specificità e competenza tecnica nelle vertenze più complesse, lo Studio si avvale della collaborazione dell'Avv. Carlo Pacileo, specializzato in diritto penale e componente di Organismi di Vigilanza ai sensi del D.Lgs. 231/2001.",
    ],
  },
  {
    title: "Diritto Civile & Contrattualistica",
    textSection:
      "Tutela dei diritti del cittadino e delle imprese, risarcimento danni, locazioni e contratti.",
    buttonName: "overview",
    url: "/servizi-per-i-clienti/diritto-civile",
    article: [
      "Lo Studio garantisce assistenza preparata e aggiornamenti costanti nel corso di causa in tutte le principali materie del diritto civile, con una gestione della pratica focalizzata sulle reali esigenze del cliente.",
      "L'attività copre il risarcimento del danno contrattuale ed extracontrattuale, i ricorsi d'urgenza ex art. 700 c.p.c., la tutela del consumatore (disservizi telefonici, danni da vacanza rovinata, disservizi nei trasporti), le vertenze condominiali e l'impugnazione di delibere.",
      "Forniamo inoltre assistenza completa per azioni di tutela del credito e fase esecutiva, procedure di sfratto per morosità o finita locazione, azioni a tutela del possesso, nonché l'esame e la redazione su misura di atti e contratti.",
      "Lo Studio Legale si avvale di una rete consolidata di domiciliatari su tutto il territorio nazionale, garantendo una tutela giudiziaria efficace su tutti i Fori d'Italia.",
    ],
  },
  {
    title: "Responsabilità Sanitaria e Colpa Medica",
    textSection:
      "Accertamento degli errori medici e tutela del diritto al risarcimento dei danni alla salute.",
    buttonName: "overview",
    url: "/servizi-per-i-clienti/responsabilita-sanitaria",
    article: [
      "Lo Studio tratta con la collaborazione di professionisti specializzati la materia della responsabilità sanitaria per colpa medica, affiancando chi ha subito danni alla salute a seguito di trattamenti sanitari o degenze ospedaliere.",
      "Ci avvaliamo della consulenza di medici legali e specialisti di settore per accertare con precisione la sussistenza del nesso causale e l'effettiva responsabilità medica prima di intraprendere qualsiasi azione legali.",
      "Qualora venga riscontrata la colpa medica, lo Studio predispone la richiesta risarcitoria ricercando prioritariamente un accordo bonario in sede di mediazione; in caso di esito negativo, agiamo in giudizio per il pieno risarcimento di tutti i danni patrimoniali e non patrimoniali patiti.",
    ],
  },
  {
    title: "Diritto del Lavoro",
    textSection:
      "Tutela del lavoratore in caso di licenziamenti, crediti retributivi, mobbing e dequalificazione.",
    buttonName: "overview",
    url: "/servizi-per-i-clienti/diritto-del-lavoro",
    article: [
      "Prestiamo consulenza e assistenza specializzata in favore dei lavoratori per far valere i propri diritti nelle controversie legate al rapporto di lavoro subordinato.",
      "Affrontiamo le problematiche connesse a licenziamenti individuali o collettivi, dimissioni per giusta causa, lavoro non regolarizzato (in nero), insoluti previdenziali, demansionamento, dequalificazione professionale e mobbing.",
      "Offriamo un supporto mirato per il recupero dei crediti retributivi non saldati dal datore di lavoro (mensilità aggiuntive, straordinari, T.F.R.), procedendo prima con contestazioni stragiudiziali e, ove necessario, avviando il ricorso dinanzi al Giudice del Lavoro.",
      "Fin dal primo incontro conoscitivo forniamo una valutazione precisa della vicenda e dei documenti necessari per garantire la più ampia salvaguardia della posizione lavorativa.",
    ],
  },
  {
    title: "Diritto Previdenziale & Invalidità",
    textSection:
      "Riconoscimento di indennità di accompagnamento, pensioni di inabilità e tutele ex Legge 104.",
    buttonName: "overview",
    url: "/servizi-per-i-clienti/diritto-previdenziale",
    article: [
      "Dopo un attento esame della documentazione medica ed amministrativa, lo Studio offre una tutela qualificata per ottenere il riconoscimento delle prestazioni previdenziali ed assistenziali spettanti per legge.",
      "Ci occupiamo dell'iter per il conseguimento dell'indennità di accompagnamento, indennità di frequenza, pensioni di inabilità, assegno ordinario di invalidità, pensioni per cecità e sordità, e indennità di comunicazione.",
      "Forniamo inoltre assistenza per la tutela legale dell'handicap ai sensi della Legge 104/1992. Poiché in materia previdenziale la tempestività è fondamentale, offriamo la prima consulenza valutativa gratuita.",
    ],
  },
  {
    title: "Diritto Tributario",
    textSection:
      "Opposizione a cartelle di pagamento, avvisi di accertamento e difesa dinanzi alle Corti di Giustizia Tributaria.",
    buttonName: "overview",
    url: "/servizi-per-i-clienti/diritto-tributario",
    article: [
      "Assistiamo i contribuenti nelle controversie fiscali dinanzi alle Commissioni/Corti di Giustizia Tributaria ed al Tribunale Ordinario contro l'Amministrazione Finanziaria e gli enti di riscossione.",
      "Curiamo la difesa e l'impugnazione in materia di opposizione a cartelle di pagamento, avvisi di accertamento, atti di intimazione di pagamento e iscrizioni ipotecarie.",
      "Forniamo altresì assistenza preventiva mediante pareri legali e l'attivazione di strumenti deflattivi del contenzioso quali autotutela, ravvedimento operoso e concordato.",
    ],
  },
];

export interface NavItem {
  title: string;
  href: string;
  id: number;
}

export const nav: NavItem[] = [
  { title: "Home", href: "/", id: 1 },
  { title: "lo studio", href: "/lo-studio", id: 2 },
  { title: "Chi sono", href: "/chi-sono", id: 3 },
  { title: "Aree di attività", href: "/aree-di-attività", id: 4 },
  {
    title: "Tutela dei diritti delle donne",
    href: "/tutela-dei-diritti-delle-donne",
    id: 5,
  },
  { title: "Approfondimenti", href: "/approfondimenti", id: 6 },
  { title: "Contatti", href: "/contatti", id: 7 },
];

export interface Sentenza {
  id: string;
  slug: string;
  referendum: string;
  titolo: string;
  data: string;
  categoria: string;
  estratto: string;
  contenuto: string;
}

export const DATA_SENTENZE = [
  {
    id: "01",
    slug: "responsabilita-amministratori-partecipazione-pubblica",
    referendum: "Sent. 1245/2023",
    data: "14 OTT 2023",
    categoria: "Diritto Societario",
    titolo:
      "Responsabilità degli amministratori nelle società a partecipazione pubblica.",
    estratto:
      "La Suprema Corte chiarisce i confini della responsabilità erariale in relazione alle scelte gestionali degli amministratori.",
    contenuto: `
      <p>La questione sottoposta all'esame della Suprema Corte riguarda il perimetro della responsabilità erariale degli amministratori di società a partecipazione pubblica.</p>
      <p>Nella pronuncia in oggetto, i giudici hanno ribadito il principio secondo cui la natura pubblica della partecipazione non muta il regime di responsabilità civile ordinaria, salvo i casi in cui la società possa essere qualificata come un'articolazione della Pubblica Amministrazione.</p>
      <h3 className="font-serif italic text-2xl mt-8 mb-4">Il Principio di Diritto</h3>
      <p>La Corte ha evidenziato che le scelte gestionali, se ispirate a criteri di ragionevolezza e prudenza, restano insindacabili nel merito, tutelando così l'autonomia decisionale del management societario.</p>
    `,
  },
  {
    id: "02",
    slug: "tutela-design-industriale-intelligenza-artificiale",
    referendum: "Sent. 892/2023",
    data: "22 SET 2023",
    categoria: "Proprietà Intellettuale",
    titolo:
      "Tutela del design industriale e diritto d'autore nell'era dell'IA.",
    estratto:
      "Un'analisi dettagliata sulla proteggibilità delle opere generate tramite algoritmi di intelligenza artificiale.",
    contenuto: `
      <p>Il rapido sviluppo dei sistemi di intelligenza artificiale generativa pone sfide inedite al diritto della proprietà intellettuale.</p>
      <p>La sentenza analizza se un'opera creata con l'ausilio di prompt testuali possa godere della tutela del diritto d'autore. La conclusione dei giudici verte sulla necessità di un apporto umano creativo minimo e identificabile.</p>
      <h3 className="font-serif italic text-2xl mt-8 mb-4">Evoluzione Giurisprudenziale</h3>
      <p>Senza l'impronta della personalità dell'autore, l'opera rimane di pubblico dominio, nonostante l'originalità del risultato estetico prodotto dall'algoritmo.</p>
    `,
  },
  {
    id: "03",
    slug: "validita-clausole-non-concorrenza-executive",
    referendum: "Sent. 210/2023",
    data: "05 LUG 2023",
    categoria: "Diritto del Lavoro",
    titolo:
      "Validità delle clausole di non concorrenza nei contratti executive.",
    estratto:
      "Orientamenti giurisprudenziali recenti sulla congruità del corrispettivo e limiti geografici della non concorrenza.",
    contenuto: `
      <p>Il patto di non concorrenza è nullo se il corrispettivo previsto non è congruo rispetto al sacrificio richiesto al lavoratore e all'ampiezza del vincolo.</p>
      <p>Nel caso di specie, la Corte ha annullato una clausola che limitava l'attività del dirigente sull'intero territorio europeo senza un compenso proporzionato alla qualifica di executive.</p>
    `,
  },
  {
    id: "04",
    slug: "modelli-231-reati-tributari-efficacia-esimente",
    referendum: "Sent. 55/2023",
    data: "12 MAG 2023",
    categoria: "Compliance",
    titolo:
      "Modelli 231 e reati tributari: l'efficacia esimente del sistema di controllo.",
    estratto:
      "La verifica dell'adeguatezza del modello organizzativo a fronte delle nuove fattispecie di reato presupposto.",
    contenuto: `
      <p>L'estensione della responsabilità amministrativa degli enti ai reati tributari impone un aggiornamento rigoroso dei Modelli 231.</p>
      <p>La sentenza chiarisce che il semplice possesso di un modello cartolare non basta: è necessaria l'attuazione di controlli specifici sui flussi finanziari per ottenere l'efficacia esimente.</p>
    `,
  },
];
