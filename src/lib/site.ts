export const company = {
  name: "P.S.C. Edilizia Moderna",
  legalName: "P.S.C. Edilizia Moderna S.r.l.",
  shortName: "P.S.C.",
  tagline: "Edilizia su misura, a Lissone e in Brianza.",
  address: "Via Caravaggio, 26/D",
  city: "Lissone",
  zip: "20851",
  province: "MB",
  region: "Monza e Brianza",
  mobile: "350 0298060",
  mobileHref: "tel:+393500298060",
  whatsapp: "https://wa.me/393500298060",
  email: "commercialepscsrl@gmail.com",
  emailHref: "mailto:commercialepscsrl@gmail.com",
  pec: "pscediliziamodernasrl@legalmail.it",
  pecHref: "mailto:pscediliziamodernasrl@legalmail.it",
  vat: "12249270963",
  rea: "MB-2649346",
  instagram: "https://www.instagram.com/p.s.c.ediliziamoderna/",
  facebook: "https://www.facebook.com/people/PSC-edilizia-moderna-srl/61550327279068/",
  maps: "https://www.google.it/maps/place/Via+Caravaggio,+26D,+20851+Lissone+MB/@45.603771,9.2448603,17z",
  osmEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=9.23486%2C45.59977%2C9.25486%2C45.60777&layer=mapnik&marker=45.603771%2C9.2448603",
  lat: 45.603771,
  lng: 9.2448603,
} as const;


export const nav = [
  { href: "/", label: "Home" },
  { href: "/chi-siamo", label: "Chi siamo" },
  { href: "/servizi", label: "Servizi" },
  { href: "/certificazioni", label: "Certificazioni" },
  { href: "/lavori", label: "Lavori" },
  { href: "/contatti", label: "Contatti" },
];


export type Service = {
  slug: string;
  title: string;
  short: string;
  lead: string;
  image: string;
  points: string[];
  body: string[];
};

export const services: Service[] = [
  {
    slug: "ristrutturazioni",
    title: "Ristrutturazioni chiavi in mano",
    short: "Dallo svuotamento alla consegna, un solo referente.",
    lead: "Ristrutturiamo appartamenti, ville e locali commerciali in Brianza con un cantiere organizzato e tempi dichiarati.",
    image: "/images/copertina-ristrutturazioni-chiavi-in-mano.jpg",
    points: [
      "Sopralluogo e computo metrico",
      "Coordinamento di tutte le maestranze",
      "Finiture interne complete",
      "Consegna pulita e collaudata",
    ],
    body: [
      "Il lavoro chiavi in mano è il modo in cui preferiamo operare: un unico contratto, un responsabile di cantiere, un calendario. Non vi lasciamo a coordinare idraulico, elettricista e imbianchino.",
      "Interveniamo su appartamenti, ville unifamiliari e spazi commerciali. Demolizioni, impianti, isolamento, cartongesso, pavimenti, tinteggiature e infissi rientrano nello stesso intervento.",
      "Prima di aprire il cantiere prepariamo le pratiche comunali con un tecnico abilitato, così i lavori partono in regola.",
    ],
  },
  {
    slug: "costruzioni",
    title: "Costruzioni e nuove edificazioni",
    short: "Opere edili nuove, dalla struttura alle finiture.",
    lead: "Costruiamo e completiamo edifici residenziali e piccoli interventi di nuova edificazione nel territorio di Lissone e hinterland.",
    image: "/images/hero.jpg",
    points: [
      "Opere strutturali e murature",
      "Completamento e finitura",
      "Lottizzazioni e interventi su terreni",
      "Direzione operativa di cantiere",
    ],
    body: [
      "Oltre alla ristrutturazione, eseguiamo costruzioni e completamenti di edifici. Dalla muratura alle finiture, teniamo il cantiere sotto un’unica direzione.",
      "Lavoriamo su ville, palazzine e interventi di completamento. Il cantiere è organizzato per ridurre i tempi morti tra le fasi: struttura, involucro, impianti, finiture.",
    ],
  },
  {
    slug: "isolamenti",
    title: "Isolamento termo-acustico",
    short: "Cappotto, coperture e comfort interno.",
    lead: "Riduciamo i consumi e il rumore con isolamenti a regola d’arte, interni ed esterni.",
    image: "/images/insulation.jpg",
    points: [
      "Cappotto termico esterno",
      "Isolamento di coperture e sottotetti",
      "Contropareti e massetti isolanti",
      "Comfort acustico tra unità",
    ],
    body: [
      "L’isolamento è spesso la voce che cambia di più la casa: bollette, comfort d’estate e d’inverno, rumore dal vicino. Lo eseguiamo come intervento dedicato o dentro una ristrutturazione più ampia.",
      "Posiamo cappotto esterno, isolamenti in copertura e soluzioni interne. I materiali e gli spessori li scegliamo insieme al progettista, in funzione dell’edificio e del risultato atteso.",
    ],
  },
  {
    slug: "finiture",
    title: "Finiture, cartongesso e imbiancatura",
    short: "Pareti, soffitti, pavimenti, tinte.",
    lead: "Finiture interne ed esterne: dal cartongesso al parquet, dall’intonaco alla tinteggiatura.",
    image: "/images/craft.jpg",
    points: [
      "Cartongesso e controsoffitti",
      "Intonaci e rasature",
      "Imbiancatura e verniciature",
      "Pavimenti e rivestimenti",
    ],
    body: [
      "Le finiture decidono come si vive lo spazio. Lavoriamo intonaci, rasature, cartongesso, tinteggiature, parquet, gres e rivestimenti con la stessa attenzione che mettiamo nella struttura.",
      "Per gli interni residenziali preferiamo superfici calme: tinte a calce o idropitture opache, pavimenti in legno o gres di grande formato, dettagli di battiscopa e soglie risolti prima della posa.",
    ],
  },
  {
    slug: "impianti-idraulici",
    title: "Impianti Idraulici e Termoidraulica",
    short: "Sistemi idrici, riscaldamento e sanitari.",
    lead: "Progettazione e posa di impianti idraulici moderni, rifacimento bagni e soluzioni di riscaldamento ad alta efficienza.",
    image: "/images/copertina-impianti-idraulici.jpg",
    points: [
      "Rifacimento totale impianti idrici e sanitari",
      "Riscaldamento a pavimento e radiatori",
      "Installazione caldaie e pompe di calore",
      "Certificazione di conformità impianti",
    ],
    body: [
      "Un impianto idraulico sicuro è il cuore del comfort domestico. Nel contesto delle nostre ristrutturazioni, progettiamo e posiamo reti idriche e di riscaldamento destinate a durare nel tempo.",
      "Dalla scelta dei collettori alla posa dei sanitari sospesi, gestiamo ogni fase per eliminare il rischio di perdite e massimizzare l'efficienza energetica della casa.",
    ],
  },
  {
    slug: "impianti-elettrici",
    title: "Impianti Elettrici e Domotica",
    short: "Impianti civili a norma, quadri e automazioni.",
    lead: "Realizzazione di impianti elettrici civili completi, quadri di distribuzione moderni e predisposizioni domotiche.",
    image: "/images/copertina-impianti-elettrici.jpg",
    points: [
      "Impianti elettrici completi sfilabili e a norma",
      "Quadri elettrici di ultima generazione",
      "Sistemi di illuminazione LED e domotica",
      "Rilascio Dichiarazione di Conformità (DiCo)",
    ],
    body: [
      "Mettiamo in sicurezza la tua casa realizzando impianti elettrici moderni secondo le direttive del D.M. 37/2008, integrando i passaggi dei cavi direttamente nelle opere murarie.",
      "Predisponiamo soluzioni intelligenti per il controllo dei carichi, illuminazione architetturale e automazioni, garantendo un'infrastruttura elettrica flessibile per esigenze future.",
    ],
  },
  {
    slug: "carpenteria-metallica",
    title: "Carpenteria Metallica",
    short: "Strutture in acciaio, rinforzi e opere in ferro.",
    lead: "Realizzazione di strutture metalliche portanti, cerchiature, consolidamenti strutturali e opere di carpenteria leggera in Brianza.",
    image: "/images/copertina-carpenteria-metallica.jpg",
    points: [
      "Cerchiature e telai di rinforzo per aperture",
      "Strutture portanti in acciaio e soppalchi",
      "Opere in ferro battuto, ringhiere e cancelli",
      "Consolidamenti strutturali e antisismici",
    ],
    body: [
      "La carpenteria metallica è fondamentale negli interventi di ristrutturazione complessi o nel recupero dei sottotetti. Realizziamo cerchiature e strutture in acciaio calcolate per ridistribuire i carichi in totale sicurezza.",
      "Oltre alle opere strutturali, ci occupiamo di carpenteria metallica leggera per interni ed esterni, integrando gli elementi in ferro con le finiture edili tradizionali della casa.",
    ],
  },
  {
    slug: "infissi",
    title: "Infissi e serramenti",
    short: "Finestre, porte, tapparelle, inferriate.",
    lead: "Fornitura e posa di infissi, porte interne ed esterne, tapparelle, zanzariere e tende.",
    image: "/images/windows.jpg",
    points: [
      "Infissi in alluminio, PVC e legno",
      "Porte interne e portoncini",
      "Tapparelle, persiane, zanzariere",
      "Inferriate e tende da esterno",
    ],
    body: [
      "Infissi e porte chiudono l’involucro: se sono posati male, disperdono e spifferano. Misuriamo, forniamo e posiamo serramenti in alluminio, PVC o legno, con attenzione ai nodi e alle soglie.",
      "Completiamo con tapparelle, persiane, zanzariere, inferriate, porte blindate e tende da esterno, così l’intervento non resta a metà.",
    ],
  },
  {
    slug: "facciate",
    title: "Facciate e involucro",
    short: "Restauro, tinteggiatura, cappotto.",
    lead: "Rifacimento facciate, cornici, intonaci esterni e tinteggiature condominiali.",
    image: "/images/facade.jpg",
    points: [
      "Intonaci e rasature esterne",
      "Tinteggiatura di facciata",
      "Cornici e elementi decorativi",
      "Cappotto e involucro energetico",
    ],
    body: [
      "Una facciata a Lissone e in Brianza vive pioggia, gelo e smog. Interveniamo su intonaci ammalorati, cornici, davanzali e tinte, fino al cappotto quando serve un salto di prestazione.",
      "Lavoriamo sia su palazzine condominiali sia su ville. Il ponteggio e la sequenza delle fasi li organizziamo per ridurre il disagio a chi abita l’immobile.",
    ],
  },
  {
    slug: "pratiche",
    title: "Pratiche edilizie",
    short: "Comune, catasto, titoli abilitativi.",
    lead: "Predisposizione delle pratiche comunali, regionali e ASL, con tecnico abilitato.",
    image: "/images/copertina-pratiche-edilizie.jpg",
    points: [
      "CILA, SCIA e permessi di costruire",
      "Pratiche catastali",
      "Coordinamento con il progettista",
      "Fine lavori e agibilità",
    ],
    body: [
      "Nessun cantiere parte senza titolo. Predisponiamo e presentiamo le pratiche per i lavori che eseguiamo, affidando gli aspetti tecnici a un professionista abilitato.",
      "Vi accompagniamo da CILA e SCIA fino alla chiusura lavori, così non dovete inseguire scadenze e moduli tra Comune e cantiere.",
    ],
  },
];

export type Work = {
  slug: string;
  service: string;
  title: string;
  place: string;
  summary: string;
  images: string[];
};

export const works: Work[] = [
  {
    slug: "villa-monza-brianza",
    service: "ristrutturazioni",
    title: "Villa, prima e dopo",
    place: "Monza e Brianza",
    summary:
      "Rifacimento di una villa: dal cantiere aperto all’involucro finito, con facciata intonacata e serramenti.",
    images: ["/images/lavori/ristrutturazioni-monzabrianza-01.jpg"],
  },
  {
    slug: "facciata-lissone",
    service: "facciate",
    title: "Palazzina residenziale",
    place: "Lissone",
    summary:
      "Facciata di una palazzina a Lissone: intonaco, tinteggiatura, balconi e serramenti.",
    images: [
      "/images/lavori/facciate-lissone-01.jpg",
      "/images/lavori/facciate-lissone-02.jpg",
      "/images/lavori/facciate-lissone-03.jpg",
    ],
  },
  {
    slug: "soppalco-acciaio",
    service: "carpenteria-metallica",
    title: "Soppalco in acciaio",
    place: "",
    summary:
      "Soppalco metallico con piano in lamiera e parapetto in tubolare, montato in interno.",
    images: ["/images/lavori/carpenteria-metallica-01.jpg"],
  },
  {
    slug: "cantiere-pavia",
    service: "carpenteria-metallica",
    title: "Strutture in cantiere",
    place: "Pavia",
    summary:
      "Gabbie di armatura e strutture metalliche predisposte in un cantiere a Pavia.",
    images: ["/images/lavori/carpenteria-metallica-pavia-01.jpg"],
  },
  {
    slug: "isolamento-interno",
    service: "isolamenti",
    title: "Isolamento interno e pavimento radiante",
    place: "",
    summary:
      "Isolamento delle pareti, rasatura e posa del riscaldamento a pavimento nello stesso intervento.",
    images: [
      "/images/lavori/isolamenti-01.jpg",
      "/images/lavori/isolamenti-02.jpg",
      "/images/lavori/isolamenti-03.jpg",
      "/images/lavori/isolamenti-04.jpg",
    ],
  },
  {
    slug: "costruzione-tavazzano",
    service: "costruzioni",
    title: "Nuova costruzione",
    place: "Tavazzano",
    summary:
      "Edificio a Tavazzano: struttura in cemento armato, murature, cappotto e vista a lavori conclusi.",
    images: [
      "/images/lavori/costruzioni-tavazzano-01.jpg",
      "/images/lavori/costruzioni-tavazzano-02.jpg",
      "/images/lavori/costruzioni-tavazzano-03.jpg",
      "/images/lavori/costruzioni-tavazzano-04.jpg",
      "/images/lavori/costruzioni-tavazzano-05.jpg",
      "/images/lavori/costruzioni-tavazzano-06.jpg",
      "/images/lavori/costruzioni-tavazzano-07.jpg",
      "/images/lavori/costruzioni-tavazzano-08.jpg",
    ],
  },
  {
    slug: "armature-tavazzano",
    service: "carpenteria-metallica",
    title: "Armature di fondazione",
    place: "Tavazzano",
    summary:
      "Gabbie di armatura e platea predisposte per una nuova costruzione a Tavazzano.",
    images: [
      "/images/lavori/carpenteria-metallica-tavazzano-01.jpg",
      "/images/lavori/carpenteria-metallica-tavazzano-02.jpg",
      "/images/lavori/carpenteria-metallica-tavazzano-03.jpg",
      "/images/lavori/carpenteria-metallica-tavazzano-04.jpg",
      "/images/lavori/carpenteria-metallica-tavazzano-05.jpg",
      "/images/lavori/carpenteria-metallica-tavazzano-06.jpg",
      "/images/lavori/carpenteria-metallica-tavazzano-07.jpg",
      "/images/lavori/carpenteria-metallica-tavazzano-08.jpg",
      "/images/lavori/carpenteria-metallica-tavazzano-09.jpg",
      "/images/lavori/carpenteria-metallica-tavazzano-10.jpg",
      "/images/lavori/carpenteria-metallica-tavazzano-11.jpg",
      "/images/lavori/carpenteria-metallica-tavazzano-12.jpg",
      "/images/lavori/carpenteria-metallica-tavazzano-13.jpg",
    ],
  },
  {
    slug: "copertura-lissone",
    service: "infissi",
    title: "Copertura",
    place: "Lissone",
    summary:
      "Rifacimento della copertura a Lissone: listellatura, telo e posa delle tegole.",
    images: [
      "/images/lavori/infissi-lissone-01.webp",
      "/images/lavori/infissi-lissone-02.jpg",
      "/images/lavori/infissi-lissone-03.jpg",
      "/images/lavori/infissi-lissone-04.jpg",
      "/images/lavori/infissi-lissone-05.jpg",
      "/images/lavori/infissi-lissone-06.jpg",
    ],
  },
  {
    slug: "finiture-interne",
    service: "finiture",
    title: "Finiture interne",
    place: "",
    summary:
      "Sottotetto e ambienti interni in fase di finitura: travi a vista, mensole e rasature.",
    images: [
      "/images/lavori/finiture-01.webp",
      "/images/lavori/finiture-02.webp",
      "/images/lavori/finiture-03.webp",
    ],
  },
  {
    slug: "bagno",
    service: "ristrutturazioni",
    title: "Rifacimento bagno",
    place: "",
    summary:
      "Bagno rifatto: doccia in vetro, rivestimenti, termoarredo e pavimento.",
    images: [
      "/images/lavori/ristrutturazioni-bagno-01.webp",
      "/images/lavori/ristrutturazioni-bagno-02.webp",
      "/images/lavori/ristrutturazioni-bagno-03.webp",
    ],
  },
  {
    slug: "facciate",
    service: "facciate",
    title: "Facciate e ingresso",
    place: "",
    summary:
      "Intonaco e tinteggiatura di una facciata, e sistemazione dell’ingresso con pensilina e cassette postali.",
    images: [
      "/images/lavori/facciate-01.webp",
      "/images/lavori/facciate-02.webp",
    ],
  },
  {
    slug: "bagno-bianco",
    service: "ristrutturazioni",
    title: "Bagno bianco",
    place: "",
    summary:
      "Bagno con mobile sospeso, specchio tondo e doccia in marmo chiaro.",
    images: [
      "/images/lavori/ristrutturazioni-bagno-2-01.jpg",
      "/images/lavori/ristrutturazioni-bagno-2-02.jpg",
    ],
  },
  {
    slug: "bagno-marmo-scuro",
    service: "ristrutturazioni",
    title: "Bagno in marmo scuro",
    place: "",
    summary:
      "Rivestimento in gres effetto marmo scuro, con doccia e impianti a vista in fase di posa.",
    images: [
      "/images/lavori/ristrutturazioni-bagno-3-01.jpg",
      "/images/lavori/ristrutturazioni-bagno-3-02.jpg",
      "/images/lavori/ristrutturazioni-bagno-3-03.jpg",
      "/images/lavori/ristrutturazioni-bagno-3-04.jpg",
    ],
  },
  {
    slug: "bagno-grigio",
    service: "ristrutturazioni",
    title: "Bagno grigio",
    place: "",
    summary:
      "Bagno con rivestimento grigio, termoarredo, sanitari e piatto doccia.",
    images: [
      "/images/lavori/ristrutturazioni-bagno-4-01.jpg",
      "/images/lavori/ristrutturazioni-bagno-4-02.jpg",
      "/images/lavori/ristrutturazioni-bagno-4-04.jpg",
      "/images/lavori/ristrutturazioni-bagno-4-03.jpg",
    ],
  },
  {
    slug: "bagno-vasca",
    service: "ristrutturazioni",
    title: "Bagno con vasca",
    place: "",
    summary:
      "Bagno finito con vasca freestanding, doppio lavabo, doccia e sanitari.",
    images: [
      "/images/lavori/ristrutturazioni-bagno-5-03.jpg",
      "/images/lavori/ristrutturazioni-bagno-5-04.jpg",
      "/images/lavori/ristrutturazioni-bagno-5-02.jpg",
      "/images/lavori/ristrutturazioni-bagno-5-01.jpg",
    ],
  },
  {
    slug: "riscaldamento-pavimento",
    service: "impianti-idraulici",
    title: "Riscaldamento a pavimento",
    place: "",
    summary:
      "Posa dei circuiti radianti e del collettore, prima del massetto.",
    images: [
      "/images/lavori/impianti-idraulici-pavimento-01.jpg",
      "/images/lavori/impianti-idraulici-pavimento-02.jpg",
      "/images/lavori/impianti-idraulici-pavimento-03.jpg",
      "/images/lavori/impianti-idraulici-pavimento-04.jpg",
    ],
  },
  {
    slug: "centrale-tavazzano",
    service: "impianti-idraulici",
    title: "Centrale termica",
    place: "Tavazzano",
    summary:
      "Impianto con pompe di calore, accumuli e tubazioni, in centrale e in copertura.",
    images: [
      "/images/lavori/impianti-idraulici-tavazzano-07.jpg",
      "/images/lavori/impianti-idraulici-tavazzano-06.jpg",
      "/images/lavori/impianti-idraulici-tavazzano-03.jpg",
      "/images/lavori/impianti-idraulici-tavazzano-01.jpg",
      "/images/lavori/impianti-idraulici-tavazzano-05.jpg",
      "/images/lavori/impianti-idraulici-tavazzano-04.jpg",
      "/images/lavori/impianti-idraulici-tavazzano-02.jpg",
    ],
  },
];

export function worksFor(serviceSlug: string) {
  return works.filter((work) => work.service === serviceSlug);
}

export const processSteps = [
  {
    n: "01",
    title: "Sopralluogo",
    text: "Veniamo a vedere l’immobile, ascoltiamo cosa vi serve e rileviamo vincoli, impianti e finiture esistenti.",
  },
  {
    n: "02",
    title: "Preventivo",
    text: "Ricevete un computo chiaro, con voci, tempi e cosa è incluso. Niente voci ‘imprevisti’ lasciate in sospeso.",
  },
  {
    n: "03",
    title: "Cantiere",
    text: "Un responsabile segue le maestranze. Vi aggiorniamo sulle fasi: demolizioni, impianti, finiture, collaudi.",
  },
  {
    n: "04",
    title: "Consegna",
    text: "Pulizia, verifica e consegna delle chiavi. Restiamo disponibili per la manutenzione successiva.",
  },
] as const;

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
