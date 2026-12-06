import type {
  AgendaDay,
  Edition,
  Person,
  Sponsor,
  SponsorGroup,
  TicketTier,
} from "./types";
import { LEAD_CTA_LABEL } from "./leads";
import { formatPrice, formatTierDate, type TierView } from "./tickets";

export const site = {
  name: "Startup Weekend Savona",
  organizer: "Savona Startup",
  organizerUrl: "https://www.savonastartup.it",
  email: "info@startupweekendsavona.com",
  instagram: "https://www.instagram.com/startupweekendsavona/",
  linkedin: "https://www.linkedin.com/company/startupweekendsavona",
  organizerInstagram: "https://www.instagram.com/savonastartup",
  organizerLinkedin: "https://www.linkedin.com/company/savona-startup",
  description:
    "In un weekend a Savona di azione, incontrerai i migliori mentors, investitori, co-founder, per trasformare una idea in una startup!",
  url: "https://startupweekendsavona.com",
};

export const valueProps = [
  {
    index: "01",
    title: "Conosci altri aspiranti imprenditori",
    body: "Trova co-founder e lavora in squadra con altri innovatori.",
  },
  {
    index: "02",
    title: "Realizza la tua idea di startup",
    body: "Validala e prototipala con il metodo Lean Startup.",
  },
  {
    index: "03",
    title: "Impara dai migliori mentori",
    body: "Founder ed esperti ti seguono per tutto il weekend.",
  },
  {
    index: "04",
    title: "Incontra investitori",
    body: "Presenta il tuo progetto a una giuria di investitori.",
  },
];

export const stats = [
  { value: "3", label: "Edizioni a Savona" },
  { value: "80+", label: "Partecipanti nelle prime due edizioni" },
  { value: "54", label: "Ore dall’idea al pitch" },
  { value: "1", label: "Startup nata qui, oggi sul mercato" },
];

export const techstarsNetworkNote =
  "Parte di Techstars Startup Weekend: 7.000+ eventi in 150+ paesi, 428.000+ partecipanti nel mondo.";

export const howItWorks = [
  {
    when: "Venerdì sera",
    title: "Pitch da 60 secondi",
    body: "Chi vuole presenta la propria idea in un minuto. Si vota e le idee migliori formano i team.",
  },
  {
    when: "Sabato",
    title: "Dall’idea al prototipo",
    body: "Lavori in team con mentor, founder e investitori per validare il problema e costruire un MVP.",
  },
  {
    when: "Domenica",
    title: "Pitch finale e premi",
    body: "Presenti il progetto alla giuria sul palco della Fortezza. Premiazione e aperitivo per tutti.",
  },
];

export const ticketIncludes = [
  "Accesso a tutte le 54 ore: pitch, workshop, mentoring e pitch finale",
  "Mentor, founder e investitori al tuo tavolo per tutto il weekend",
  "Pitch davanti a una giuria di imprenditori e investitori",
  "In gara per i premi dei partner",
  "Vitto incluso: 7 pasti, snack e drink dal venerdì sera alla domenica",
];

export const meals = [
  { day: "Venerdì", items: ["Cena"] },
  { day: "Sabato", items: ["Colazione", "Pranzo", "Cena"] },
  { day: "Domenica", items: ["Colazione", "Pranzo", "Aperitivo finale"] },
];

export const alumni = [
  {
    name: "Velto",
    url: "https://velto.it",
    logo: "/images/velto-logo.svg",
    edition: 2024,
    description:
      "Nata alla prima edizione di Startup Weekend Savona: oggi è sul mercato con una piattaforma di WhatsApp marketing con AI per le PMI italiane e ha raccolto un round da business angel.",
  },
];

export const press = [
  {
    date: "2025-10-14",
    outlet: "Savonanews",
    title:
      "Startup Weekend Savona 2025: torna al Priamar l’evento che accende le idee e crea impresa",
    href: "https://www.savonanews.it/2025/10/14/leggi-notizia/argomenti/eventi-spettacoli/articolo/startup-weekend-savona-2025-torna-al-priamar-levento-che-accende-le-idee-e-crea-impresa.html",
  },
  {
    date: "2024-12-10",
    outlet: "IVG",
    title:
      "Startup Weekend Savona, ottimo riscontro per la prima edizione. Il sindaco Russo: «una grande boccata di ossigeno»",
    href: "https://www.ivg.it/2024/12/startup-weekend-savona-ottimo-riscontro-per-la-prima-edizione-dellevento-il-sindaco-russo-quello-che-e-avvenuto-qua-oggi-per-noi-e-davvero-una-grande-boccata-di-ossigeno/",
  },
  {
    date: "2024-11-20",
    outlet: "La Stampa",
    title: "A Savona nasce la prima associazione delle start up",
    href: "https://www.lastampa.it/savona/2024/11/20/news/savona_nasce_prima_associazione_start_up-14821029/",
  },
];

export const pressAlsoIn = ["La Nuova Savona", "Trucioli"];
export const pressAllUrl = "https://www.savonastartup.it/dicono-di-noi";

const tickets2026: TicketTier[] = [
  {
    name: "Super Early Bird",
    price: 25,
    seats: 10,
    startAt: "2026-10-10T00:00:00+02:00",
    endAt: "2026-10-26T00:00:00+01:00",
  },
  {
    name: "Early Bird",
    price: 35,
    seats: 15,
    startAt: "2026-10-26T00:00:00+01:00",
    endAt: "2026-11-23T00:00:00+01:00",
  },
  {
    name: "Black Friday",
    price: 30,
    seats: 15,
    startAt: "2026-11-23T00:00:00+01:00",
    endAt: "2026-11-30T23:30:00+01:00",
    hiddenUntilStart: true,
  },
  {
    name: "Standard",
    price: 50,
    seats: 10,
    startAt: "2026-12-01T00:00:00+01:00",
    endAt: "2026-12-04T18:00:00+01:00",
  },
];

export const faqs = [
  {
    question: "Cosa include il biglietto?",
    answer:
      "Tutte le 54 ore di evento: pitch, workshop, mentoring, pitch finale davanti alla giuria e la gara per i premi. E tutti i pasti, dal venerdì sera alla domenica.",
  },
  {
    question: "Quanto costa?",
    answer:
      "Il prezzo cambia in base al lotto. Nella sezione Biglietti dell’edizione in corso trovi il calendario e puoi richiedere il codice sconto del 10%.",
    promoAnswer: (promo: TierView, next: TierView) =>
      `Il calendario prevede il ${promo.name} a ${formatPrice(promo.price)} fino al ${formatTierDate(promo.endAt)}, poi il ${next.name} a ${formatPrice(next.price)}. Richiedi il codice sconto del 10% nella sezione Biglietti.`,
  },
  {
    question: "Quali pasti sono inclusi?",
    answer:
      "Tutti: cena del venerdì, colazione, pranzo e cena del sabato, colazione, pranzo e aperitivo della domenica, più snack e drink. Allergie o diete particolari? Segnalale al momento dell’acquisto.",
  },
  {
    question: "Devo avere un’idea?",
    answer:
      "No. Puoi presentarne una il venerdì oppure unirti al team di qualcun altro.",
  },
  {
    question: "Posso venire da solo?",
    answer:
      "Sì, ci si iscrive singolarmente e i team si formano durante l’evento, il venerdì sera.",
  },
  {
    question: "Posso portare la mia startup già avviata?",
    answer:
      "No, la competizione è per idee nuove. Se ci stai già lavorando (sito, social, prodotto) non è ammessa, ma puoi proporne un’altra.",
  },
  {
    question: "Che esperienza serve?",
    answer:
      "Nessuna in particolare. Studenti, professionisti, sviluppatori, designer e curiosi: conta la voglia di mettersi in gioco.",
  },
  {
    question: "Posso partecipare solo ad alcune giornate?",
    answer:
      "No, il biglietto copre l’intero weekend ed è pensato per essere vissuto dall’inizio alla fine.",
  },
];

const sharedAbout =
  "Il più grande programma di imprenditorialità al mondo arriva a Savona: in un weekend passi da un’idea a una startup, con un team, mentori e investitori.";

const brochureUrl =
  "https://www.papermark.com/view/cmge6qk6n0001jv046ry9t1wh";
const mapUrl = "https://maps.app.goo.gl/LSpGisuwu3XicGLH9";

const globalSponsors: Sponsor[] = [
  { name: "Deel", image: "/images/sponsors/deel.png" },
  { name: "Mercury", image: "/images/sponsors/mercury.png" },
  { name: "HSBC Innovation Banking", image: "/images/sponsors/hsbc.png" },
  { name: "Brex", image: "/images/sponsors/brex.png" },
  { name: "Google for Startups", image: "/images/sponsors/google.png" },
];

const patrocinioBase: Sponsor[] = [
  { name: "Città di Savona", image: "/images/sponsors/citta-savona.png" },
  { name: "Orientaragazzi Savona", image: "/images/sponsors/orientaragazzi.png" },
  { name: "Giovani Savona", image: "/images/sponsors/giovani-savona.jpeg" },
];

function group(
  title: string,
  sponsors: Sponsor[],
  comingSoon = false,
): SponsorGroup {
  return { title, sponsors, comingSoon };
}

const agenda2026: AgendaDay[] = [
  {
    id: "ven",
    label: "Venerdì",
    date: "4 dicembre",
    items: [
      { time: "18:00", title: "Welcome e registrazione dei partecipanti" },
      { time: "18:45", title: "Apertura lavori" },
      { time: "19:00", title: "Ice breaker" },
      { time: "19:30", title: "Pitch idee" },
      { time: "20:30", title: "Votazione idee e pitch" },
      { time: "21:00", title: "Cena / Definizione dei team" },
      { time: "21:30", title: "Annuncio team e inizio lavori" },
      { time: "22:00", title: "Teamwork" },
      { time: "23:00", title: "Chiusura lavori" },
    ],
  },
  {
    id: "sab",
    label: "Sabato",
    date: "5 dicembre",
    items: [
      { time: "09:00", title: "Welcome coffee" },
      { time: "09:20", title: "Presentazione mentori" },
      { time: "09:35", title: "Prenotazioni slot mentori" },
      { time: "09:45", title: "Presentazione idee ai mentori" },
      { time: "11:45", title: "Mentoring individuale" },
      { time: "13:00", title: "Pranzo" },
      { time: "14:00", title: "Workshop - Startup Legal" },
      {
        time: "14:30",
        title: "Presentazione idee ai mentori + attività di validazione",
      },
      { time: "16:45", title: "Mentoring individuale" },
      { time: "19:30", title: "Workshop - ABREMAR" },
      { time: "20:00", title: "Cena" },
      { time: "21:00", title: "Teamwork" },
      { time: "23:00", title: "Chiusura dei lavori" },
    ],
  },
  {
    id: "dom",
    label: "Domenica",
    date: "6 dicembre",
    items: [
      { time: "09:00", title: "Welcome coffee" },
      { time: "09:30", title: "Presentazione agenda della giornata" },
      { time: "09:45", title: "Teamwork + preparazione pitch" },
      { time: "11:00", title: "Pitch training" },
      { time: "13:00", title: "Pranzo" },
      { time: "14:00", title: "Teamwork" },
      { time: "14:30", title: "Consegna pitches" },
      { time: "15:15", title: "Presentazione giudici" },
      { time: "15:30", title: "Inizio pitch finali" },
      { time: "17:00", title: "Riunione giuria" },
      { time: "17:30", title: "Saluti istituzionali" },
      { time: "18:00", title: "Premiazione" },
      { time: "18:30", title: "Aperitivo" },
      { time: "21:00", title: "Chiusura e saluti" },
    ],
  },
];

const agenda2025: AgendaDay[] = agenda2026.map((day, i) => ({
  ...day,
  date: ["5 dicembre", "6 dicembre", "7 dicembre"][i],
  items:
    day.id === "ven"
      ? day.items.flatMap((item) =>
          item.time === "21:30"
            ? [
                item,
                { time: "21:40", title: "Kick-off speech by Pancrazio Auteri" },
              ]
            : [item],
        )
      : day.items.filter((item) => item.title !== "Workshop - ABREMAR"),
}));

const agenda2024: AgendaDay[] = [
  {
    id: "ven",
    label: "Venerdì",
    date: "6 dicembre",
    items: [
      { time: "18:00", title: "Welcome e registrazione dei partecipanti" },
      { time: "18:45", title: "Apertura lavori" },
      { time: "19:00", title: "Ice breaker" },
      { time: "19:30", title: "Pitch idee" },
      { time: "20:30", title: "Votazione idee e pitch" },
      { time: "21:00", title: "Cena / Definizione dei team" },
      { time: "21:30", title: "Kick-off speech" },
      { time: "21:45", title: "Teamwork" },
      { time: "23:00", title: "Chiusura lavori" },
    ],
  },
  {
    id: "sab",
    label: "Sabato",
    date: "7 dicembre",
    items: [
      { time: "09:00", title: "Welcome coffee" },
      { time: "09:30", title: "Presentazione mentori" },
      { time: "10:00", title: "Teamwork + mentoring" },
      { time: "11:30", title: "Mentoring individuale" },
      { time: "13:00", title: "Pranzo" },
      { time: "14:00", title: "Workshop [Fundraising]" },
      { time: "14:30", title: "Teamwork + mentoring" },
      { time: "16:30", title: "Mentoring individuale" },
      { time: "18:30", title: "Workshop [Pitch]" },
      { time: "20:00", title: "Cena" },
      { time: "21:00", title: "Teamwork" },
      { time: "23:00", title: "Chiusura dei lavori" },
    ],
  },
  {
    id: "dom",
    label: "Domenica",
    date: "8 dicembre",
    items: [
      { time: "09:00", title: "Welcome coffee" },
      { time: "09:30", title: "Programma giornata" },
      { time: "09:45", title: "Teamwork + improving pitch" },
      { time: "11:00", title: "Pitch training" },
      { time: "13:00", title: "Pranzo" },
      { time: "14:00", title: "Teamwork" },
      { time: "14:30", title: "Consegna pitches" },
      { time: "15:00", title: "Inspirational speech" },
      { time: "15:15", title: "Presentazione giudici" },
      { time: "15:30", title: "Inizio pitch finali" },
      { time: "17:30", title: "Saluti istituzionali" },
      { time: "18:00", title: "Premiazione" },
      { time: "18:30", title: "Aperitivo" },
      { time: "21:00", title: "Chiusura e saluti" },
    ],
  },
];

const facilitatorNox: Person = {
  name: "Francesco Salvatore Nox",
  role: "Innovation Strategy Advisor · Facilitatore",
  image: "/images/people/nox.jpg",
};

const facilitator2024: Person = {
  name: "Francesco Salvatore",
  role: "Open Innovation Expert · Content Creator · Facilitatore",
  image: "/images/people/nox-alt.jpg",
};

export const edition2026: Edition = {
  year: 2026,
  slug: "/edizioni/2026",
  isCurrent: false,
  kicker: "Edizione 2026",
  headline: "La terza edizione alla Fortezza del Priamar",
  datesLabel: "4–6 dicembre 2026",
  datesShort: "4-5-6 Dicembre 2026",
  venue: "Fortezza del Priamar, Savona",
  startAt: "2026-12-04T18:00:00+01:00",
  tickets: tickets2026,
  ticketLabel: LEAD_CTA_LABEL,
  brochureUrl,
  mapUrl,
  heroImage: "/images/gallery/hero-2026.jpg",
  aboutImage: "/images/gallery/g1.jpg",
  gallery: [
    "/images/gallery/g1.jpg",
    "/images/gallery/g2.jpg",
    "/images/gallery/g3.jpg",
    "/images/gallery/g4.jpg",
    "/images/gallery/g11.jpg",
    "/images/gallery/g12.jpg",
  ],
  moments: [
    {
      image: "/images/gallery/g2.jpg",
      when: "Venerdì",
      caption: "Pitch da 60 secondi",
    },
    {
      image: "/images/gallery/g13.jpg",
      when: "Sabato",
      caption: "Si lavora in team",
    },
    {
      image: "/images/gallery/g12.jpg",
      when: "Domenica",
      caption: "Il pitch finale",
    },
    {
      image: "/images/gallery/hero.jpg",
      when: "Domenica",
      caption: "Aperitivo finale",
    },
  ],
  reel: {
    youtubeId: "98QOWS6iXyI",
    poster: "/images/gallery/reel-poster.jpg",
  },
  jury: [
    {
      name: "Francesco Lato",
      role: "Talent Investor",
      image: "/images/people/lato.jpg",
    },
    {
      name: "Monica Nolo",
      role: "Direttrice Generale @ Ligurcapital",
      image: "/images/people/nolo.jpg",
    },
    {
      name: "Alberto Clavarino",
      role: "Presidente @ Fondazione Genova Startup ETS",
      image: "/images/people/clavarino.jpg",
    },
    {
      name: "Francesco Inguscio",
      role: "CEO @ Rainmakers",
      image: "/images/people/inguscio.jpg",
    },
    {
      name: "Arianna Attard",
      role: "Innovation Program Manager @ TEF Bridge Politecnico di Milano",
      image: "/images/people/attard.jpg",
    },
  ],
  mentors: [
    {
      name: "Simone Martinelli",
      role: "HiFounders",
      image: "/images/people/martinelli.webp",
    },
    {
      name: "Pietro Galimberti",
      role: "Account Executive @ Compri",
      image: "/images/people/galimberti.jpg",
    },
    {
      name: "Mattia Zarrelli",
      role: "Founder @ Gyver",
      image: "/images/people/zarrelli-2025.jpeg",
    },
    {
      name: "Davide Giacomini",
      role: "Venture Architect @ Kakashi Venture Accelerator",
      image: "/images/people/giacomini.jpg",
    },
    {
      name: "Miriam Molinari",
      role: "Senior Innovation Manager · Technology Transfer @ IIT",
      image: "/images/people/molinari.jpg",
    },
    {
      name: "Valentina Zamora",
      role: "Founder @ Stealth Startup · ex Vento",
      image: "/images/people/zamora.jpg",
    },
    {
      name: "Arianna Fossati",
      role: "Founder @ Stealth Startup · ex Vento",
      image: "/images/people/fossati.jpg",
    },
  ],
  facilitator: facilitatorNox,
  prizes: [
    {
      place: "Primo classificato",
      rank: 1,
      items: [
        "Supporto legale gratuito alla costituzione della startup by Startup Legal",
        "4h di consulenza AI by Francesco Gruner",
        "30 giorni di ingresso gratuito a Talent Garden Genova",
        "Un posto in una pitch night di BAC Savona nel 2027",
        "3 sessioni di brainstorming con gli esperti del network by Fondazione Genova Startup ETS",
        "Realizzazione della brand identity by QUI. Collettivo",
      ],
    },
    {
      place: "Secondo classificato",
      rank: 2,
      items: [
        "Una sessione di consulenza legale by Startup Legal",
        "2h di consulenza societaria by Bird & Bird",
        "3h di consulenza AI by Francesco Gruner",
        "Un posto in una pitch night di BAC Savona nel 2027",
        "3 sessioni di brainstorming con gli esperti del network by Fondazione Genova Startup ETS",
        "Realizzazione della brand identity by QUI. Collettivo",
      ],
    },
    {
      place: "Terzo classificato",
      rank: 3,
      items: [
        "Una sessione di consulenza legale by Startup Legal",
        "2h di consulenza AI by Francesco Gruner",
        "Un posto in una pitch night di BAC Savona nel 2027",
        "3 sessioni di brainstorming con gli esperti del network by Fondazione Genova Startup ETS",
        "Realizzazione della brand identity by QUI. Collettivo",
      ],
    },
  ],
  agenda: agenda2026,
  sponsorGroups: [
    group("Global Sponsors", globalSponsors),
    group("Main Sponsors", [
      { name: "ABREMAR", image: "/images/sponsors/abremar.png" },
      { name: "Azimut Capital Management", image: "/images/sponsors/azimut.png" },
      { name: "Fondazione De Mari", image: "/images/sponsors/fmd.png" },
    ]),
    group("Local Sponsors", [
      {
        name: "Unione Industriali",
        image: "/images/sponsors/unione-industriali.jpg",
      },
    ]),
    group("Partners", [
      { name: "Talent Garden", image: "/images/sponsors/tag.svg" },
      {
        name: "Fondazione Genova Startup ETS",
        image: "/images/sponsors/genova-startup.png",
      },
      {
        name: "Francesco Gruner",
        image: "/images/sponsors/francesco-gruner.png",
      },
    ]),
    group("Partners tecnici", [
      { name: "Startup Legal", image: "/images/sponsors/startup-legal.png" },
    ]),
    group("Patrocinio", patrocinioBase),
  ],
  peopleComingSoon: false,
  peopleMoreComing: false,
  recap:
    "La terza edizione a Savona: 4–6 dicembre 2026 alla Fortezza del Priamar, con premi da Startup Legal, Bird & Bird, Talent Garden, BAC Savona, Francesco Gruner e Fondazione Genova Startup ETS.",
};

export const edition2025: Edition = {
  year: 2025,
  slug: "/edizioni/2025",
  isCurrent: false,
  kicker: "Edizione 2025",
  headline: "54 ore alla Fortezza del Priamar",
  datesLabel: "5–7 dicembre 2025",
  datesShort: "5-6-7 Dicembre 2025",
  venue: "Fortezza del Priamar, Savona",
  startAt: "2025-12-05T18:00:00+01:00",
  ticketLabel: LEAD_CTA_LABEL,
  brochureUrl,
  mapUrl,
  heroImage: "/images/gallery/g1.jpg",
  aboutImage: "/images/gallery/g2.jpg",
  recapVideo: {
    youtubeId: "ODC_vrYyYK0",
    poster: "/images/gallery/recap-2025.jpg",
  },
  gallery: [
    "/images/gallery/g1.jpg",
    "/images/gallery/g2.jpg",
    "/images/gallery/g3.jpg",
    "/images/gallery/g4.jpg",
    "/images/gallery/hero.jpg",
    "/images/gallery/g6.jpg",
  ],
  jury: [
    {
      name: "Francesco Lato",
      role: "Talent Investor",
      image: "/images/people/lato.jpg",
    },
    {
      name: "Carlotta Cattaneo",
      role: "CIO @ La Casa della Salute",
      image: "/images/people/cattaneo.jpg",
    },
    {
      name: "Luca Bucchianica",
      role: "PQE Group",
      image: "/images/people/bucchianica.jpg",
    },
    {
      name: "Virginia Pigato",
      role: "VC @ Techstars",
      image: "/images/people/pigato.jpg",
    },
    {
      name: "Alberto Giusti",
      role: "Business Angel",
      image: "/images/people/giusti.jpg",
    },
  ],
  mentors: [
    {
      name: "Leopoldo Angelini",
      role: "Founder @ Menumal",
      image: "/images/people/angelini.jpg",
    },
    {
      name: "Giovanni Ciferri",
      role: "Founder @ Buddyfit",
      image: "/images/people/ciferri.jpg",
    },
    {
      name: "Francesco Manicardi",
      role: "CTO @ JustSolve",
      image: "/images/people/manicardi.jpg",
    },
    {
      name: "Chiara Mugnai",
      role: "Co-Founder @ Eoliann",
      image: "/images/people/mugnai.jpg",
    },
    {
      name: "Simone Martinelli",
      role: "HiFounders",
      image: "/images/people/martinelli.webp",
    },
    {
      name: "Pietro Galimberti",
      role: "CEO @ Plino.ai",
      image: "/images/people/galimberti.jpg",
    },
    {
      name: "Lucia Gambuzzi",
      role: "Startup Ecosystem Manager @ SMAU · ex Techstars",
      image: "/images/people/gambuzzi.jpg",
    },
    {
      name: "Davide Giacomini",
      role: "Venture Architect @ Kakashi Venture Accelerator",
      image: "/images/people/giacomini.jpg",
    },
    {
      name: "Miriam Molinari",
      role: "Senior Innovation Manager · Technology Transfer @ IIT",
      image: "/images/people/molinari.jpg",
    },
    {
      name: "Mattia Zarrelli",
      role: "Founder @ Gyver",
      image: "/images/people/zarrelli-2025.jpeg",
    },
  ],
  facilitator: {
    name: "Francesco Salvatore",
    role: "Open Innovation Expert · Content Creator · Facilitatore",
    image: "/images/people/nox-alt.jpg",
  },
  prizes: [
    {
      place: "Primo classificato",
      rank: 1,
      items: [
        "Accesso alla piattaforma di e-learning Women Lead per un anno",
        "Fast-track application B4I Pre-Acceleration program",
        "4h di consulenza AI by Francesco Gruner",
        "30 giorni di ingresso gratuito a Talent Garden Genova",
        "Un posto in una pitch night di BAC Savona nel 2026",
        "2h intro meeting con Angels del network IAG",
      ],
    },
    {
      place: "Secondo classificato",
      rank: 2,
      items: [
        "2h di consulenza societaria by Bird & Bird",
        "3h di consulenza AI by Francesco Gruner",
        "Un posto in una pitch night di BAC Savona nel 2026",
        "2h intro meeting con Angels del network IAG",
      ],
    },
    {
      place: "Terzo classificato",
      rank: 3,
      items: [
        "2h di consulenza AI by Francesco Gruner",
        "Un posto in una pitch night di BAC Savona nel 2026",
        "2h intro meeting con Angels del network IAG",
      ],
    },
  ],
  agenda: agenda2025,
  sponsorGroups: [
    group("Global Sponsors", globalSponsors),
    group("Main Sponsors", [
      { name: "Azimut Capital Management", image: "/images/sponsors/azimut.png" },
      { name: "Fondazione De Mari", image: "/images/sponsors/fmd.png" },
    ]),
    group("Local Sponsors", [
      {
        name: "Unione Industriali",
        image: "/images/sponsors/unione-industriali.jpg",
      },
      { name: "CNA", image: "/images/sponsors/cna.jpg" },
      { name: "Mesa", image: "/images/sponsors/mesa.png" },
      { name: "Evergon", image: "/images/sponsors/evergon.png" },
      { name: "Besio", image: "/images/sponsors/besio.jpg" },
      { name: "Fideuram", image: "/images/sponsors/fideuram.jpg" },
    ]),
    group("Partners", [
      { name: "Talent Garden", image: "/images/sponsors/tag.svg" },
      { name: "Lovable", image: "/images/sponsors/lovable.png" },
      { name: "B4i", image: "/images/sponsors/b4i.svg" },
      { name: "HiFounders", image: "/images/sponsors/hifounders.png" },
      { name: "Women Lead", image: "/images/sponsors/women-lead.webp" },
      {
        name: "Starting Finance UniGe",
        image: "/images/sponsors/starting-finance.png",
      },
    ]),
    group("Partners tecnici", [
      { name: "Partner tecnico", image: "/images/sponsors/opera.jpg" },
      { name: "Drop Savona", image: "/images/sponsors/drop.jpg" },
      { name: "Partner tecnico", image: "/images/sponsors/2123.png" },
      { name: "Cellini", image: "/images/sponsors/cellini.png" },
    ]),
    group("Patrocinio", [
      ...patrocinioBase,
      {
        name: "Camera di Commercio",
        image: "/images/sponsors/camera-commercio.jpg",
      },
    ]),
  ],
  recap:
    "5–7 dicembre 2025 alla Fortezza del Priamar, con giuria Techstars, mentori dell’ecosistema ligure e premi da Women Lead, B4i, Talent Garden e IAG.",
};

export const edition2024: Edition = {
  year: 2024,
  slug: "/edizioni/2024",
  isCurrent: false,
  kicker: "Edizione 2024",
  headline: "La prima Startup Weekend a Savona",
  datesLabel: "6–8 dicembre 2024",
  datesShort: "6-7-8 Dicembre 2024",
  venue: "Fortezza del Priamar, Savona",
  startAt: "2024-12-06T18:00:00+01:00",
  ticketLabel: LEAD_CTA_LABEL,
  brochureUrl,
  mapUrl,
  heroImage: "/images/gallery/hero.jpg",
  aboutImage: "/images/gallery/g7.jpg",
  recapVideo: {
    youtubeId: "ZrKLskbTd1M",
    poster: "/images/gallery/recap-2024.jpg",
  },
  gallery: [
    "/images/gallery/hero.jpg",
    "/images/gallery/g5.jpg",
    "/images/gallery/g6.jpg",
    "/images/gallery/g7.jpg",
    "/images/gallery/g8.jpg",
    "/images/gallery/g9.jpg",
    "/images/gallery/g10.jpg",
  ],
  jury: [
    {
      name: "Martina Vinci",
      role: "Vento Ventures",
      image: "/images/people/vinci.jpg",
    },
    {
      name: "Vincenzo Cioffi",
      role: "Angel Investor",
      image: "/images/people/cioffi.jpg",
    },
    {
      name: "Francesco Lato",
      role: "Talent Investor",
      image: "/images/people/lato.jpg",
    },
    {
      name: "Paolo Marenco",
      role: "Silicon Valley Study Tour",
      image: "/images/people/marenco.jpg",
    },
    {
      name: "Luca Bucchianica",
      role: "PQE Group",
      image: "/images/people/bucchianica.jpg",
    },
  ],
  mentors: [
    {
      name: "Giovanni Ciferri",
      role: "Founder @ Buddyfit",
      image: "/images/people/ciferri.jpg",
    },
    {
      name: "Mattia Zarrelli",
      role: "Founder @ Parc",
      image: "/images/people/zarrelli.jpg",
    },
    {
      name: "Matteo Mosca",
      role: "Founder @ Leva.io",
      image: "/images/people/mosca.jpg",
    },
    {
      name: "Alberto Dietze",
      role: "Startup Mentor",
      image: "/images/people/dietze.jpg",
    },
    {
      name: "Francesco Manicardi",
      role: "CTO @ JustSolve",
      image: "/images/people/manicardi.jpg",
    },
    {
      name: "Luca Mossa",
      role: "Growth Hacker",
      image: "/images/people/mossa.jpg",
    },
    {
      name: "Leopoldo Angelini",
      role: "Founder @ Menumal",
      image: "/images/people/angelini.jpg",
    },
    {
      name: "Marco Maddiona",
      role: "CTO @ Crono",
      image: "/images/people/maddiona.jpg",
    },
    {
      name: "Alessandro Cricchio",
      role: "TAG Genova",
      image: "/images/people/cricchio.jpg",
    },
    {
      name: "Saverio Murgia",
      role: "Serial Entrepreneur",
      image: "/images/people/murgia.jpg",
    },
  ],
  facilitator: facilitator2024,
  prizes: [
    {
      place: "Primo classificato",
      rank: 1,
      items: [
        "Supporto legale gratuito alla costituzione della startup by Startup Legal",
        "Due sessioni di consulenza legale gratuita by Startup Legal",
        "25% di sconto su assistenza legale annuale by Startup Legal",
        "30 giorni di ingresso gratuito a Talent Garden Genova",
        "Accesso per un anno alla piattaforma Club di Startup Geeks",
        "Accesso gratuito al percorso di accelerazione Genoa Ventures",
        "Accesso scontato del 75% al master di Genoa Entrepreneurship School (valore borsa ~20k, previo selezione)",
        "10h di mentoring dal network di Genoa Entrepreneurship School (Apple, Tesla, Klarna)",
      ],
    },
    {
      place: "Secondo classificato",
      rank: 2,
      items: [
        "Una sessione di consulenza legale gratuita by Startup Legal",
        "10% di sconto su assistenza legale annuale by Startup Legal",
        "Manuale dello Startupper by Startup Geeks",
        "Accesso scontato del 75% al percorso di accelerazione Genoa Ventures",
        "Accesso scontato del 50% al master di Genoa Entrepreneurship School (valore borsa ~15k, previo selezione)",
        "5h di mentoring dal network di Genoa Entrepreneurship School",
      ],
    },
    {
      place: "Terzo classificato",
      rank: 3,
      items: [
        "Una sessione di consulenza legale gratuita by Startup Legal",
        "Manuale dello Startupper by Startup Geeks",
        "Accesso scontato del 50% al percorso di accelerazione Genoa Ventures",
        "Accesso scontato del 25% al master di Genoa Entrepreneurship School",
        "3h di mentoring dal network di Genoa Entrepreneurship School",
      ],
    },
  ],
  agenda: agenda2024,
  sponsorGroups: [
    group("Global Sponsors", globalSponsors),
    group("Main Sponsors", [
      { name: "Azimut Capital Management", image: "/images/sponsors/azimut.png" },
    ]),
    group("Local Sponsors", [
      {
        name: "Unione Industriali",
        image: "/images/sponsors/unione-industriali.jpg",
      },
      { name: "Studio Murialdo", image: "/images/sponsors/murialdo.jpg" },
      { name: "Besio", image: "/images/sponsors/besio.jpg" },
      { name: "Metakol", image: "/images/sponsors/metakol.jpg" },
    ]),
    group("Partners", [
      { name: "Talent Garden", image: "/images/sponsors/tag.svg" },
      { name: "Genoa Entrepreneurship School", image: "/images/sponsors/genoaes.png" },
      { name: "Vento Ventures", image: "/images/sponsors/vento.png" },
      { name: "Startup Geeks", image: "/images/sponsors/startup-geeks.png" },
      { name: "HiFounders", image: "/images/sponsors/hifounders.png" },
      {
        name: "Starting Finance UniGe",
        image: "/images/sponsors/starting-finance.png",
      },
      { name: "Genoa Ventures", image: "/images/sponsors/genoa-ventures.png" },
    ]),
    group("Partners tecnici", [
      { name: "Appbox", image: "/images/sponsors/appbox.png" },
      { name: "GDG Genova", image: "/images/sponsors/gdg.jpg" },
      { name: "Startup Legal", image: "/images/sponsors/startup-legal.png" },
      { name: "Partner tecnico", image: "/images/sponsors/opera.jpg" },
      { name: "Drop Savona", image: "/images/sponsors/drop.jpg" },
      { name: "Danielli", image: "/images/sponsors/danielli.png" },
      { name: "Partner tecnico", image: "/images/sponsors/2123.png" },
      { name: "Cellini", image: "/images/sponsors/cellini.png" },
      { name: "Calcagno", image: "/images/sponsors/calcagno.jpg" },
    ]),
    group("Patrocinio", [
      ...patrocinioBase,
      { name: "Camera di Commercio", image: "/images/sponsors/camcom.jpg" },
    ]),
  ],
  recap:
    "La prima Startup Weekend Savona: 6–8 dicembre 2024 al Priamar, con giuria, mentori e premi da Startup Legal, Talent Garden, Startup Geeks e Genoa Ventures.",
};

export const editions = [edition2026, edition2025, edition2024];
export const pastEditions = [edition2026, edition2025, edition2024];

export const comingSoonFaqs = [
  {
    question: "Quando si terrà l’edizione 2027?",
    answer:
      "Stiamo definendo date e programma. Chi è in lista le riceve per primo, insieme all’apertura dei biglietti early bird, i più convenienti.",
  },
  {
    question: "Cos’è Startup Weekend?",
    answer:
      "Un evento di 54 ore, dal venerdì sera alla domenica, in cui si passa da un’idea a una startup: si forma un team, si valida il problema con il metodo Lean Startup, si costruisce un prototipo e si presenta il progetto a una giuria. È il format di Techstars, presente in oltre 150 paesi.",
  },
  {
    question: "Devo avere un’idea o un team?",
    answer:
      "No. Puoi presentare un’idea il venerdì sera oppure unirti al team di qualcun altro. Ci si iscrive singolarmente e i team si formano durante l’evento.",
  },
  {
    question: "Chi può partecipare?",
    answer:
      "Studenti, sviluppatori, designer, professionisti e curiosi. Non serve esperienza da imprenditore: conta la voglia di mettersi in gioco per un weekend.",
  },
  {
    question: "Posso fare il mentor, il giudice o lo sponsor?",
    answer:
      "Sì. Lascia la tua email scegliendo “Mentor o giudice” o “Sponsor o partner” e ti ricontattiamo mentre costruiamo l’edizione 2027. Oppure scrivici a info@startupweekendsavona.com.",
  },
];
export const aboutCopy = sharedAbout;
