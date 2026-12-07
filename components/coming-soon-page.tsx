import Image from "next/image";
import Link from "next/link";
import {
  aboutCopy,
  comingSoonFaqs,
  edition2025,
  edition2026,
  pastEditions,
  site,
} from "@/lib/content";
import { LEAD_HREF, LEAD_ID, NEXT_EDITION_YEAR } from "@/lib/leads";
import {
  Alumni,
  HowItWorks,
  Marquee,
  Press,
  Sponsors,
  StatsBand,
  ValueProps,
} from "./event-page";
import { Faq } from "./faq";
import { LeadForm, LegacyAnchorRedirect, StickyLeadBar } from "./lead-form";
import { ArrowIcon, Container, SectionHeading } from "./ui";
import { YouTubeFacade } from "./youtube-facade";

const mailto = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

const roles: {
  id: string;
  href: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
}[] = [
  {
    id: "partecipante",
    href: LEAD_HREF,
    eyebrow: "Partecipanti",
    title: "Vivi le 54 ore",
    body: "Studenti, sviluppatori, designer, professionisti: ricevi per primo le date e l’apertura dei biglietti.",
    cta: "Avvisami all’apertura",
  },
  {
    id: "mentor",
    href: mailto(`Mentor o giudice ${NEXT_EDITION_YEAR}`),
    eyebrow: "Mentor e giudici",
    title: "Metti a disposizione la tua esperienza",
    body: "Founder, investitori ed esperti: affianca i team durante il weekend o siedi in giuria al pitch finale.",
    cta: "Scrivici",
  },
  {
    id: "sponsor",
    href: mailto(`Sponsor o partner ${NEXT_EDITION_YEAR}`),
    eyebrow: "Sponsor e partner",
    title: "Sostieni l’ecosistema di Savona",
    body: "Aziende ed enti: dai visibilità al tuo brand, offri un premio e incontra i talenti del territorio.",
    cta: "Scrivici",
  },
];

export function ComingSoonPage() {
  return (
    <main>
      <Hero />
      <Marquee />
      <FormatIntro />
      <ValueProps />
      <StatsBand />
      <HowItWorks />
      <History />
      <Alumni />
      <Recap />
      <Press />
      <Roles />
      <Sponsors
        edition={edition2026}
        title={`Chi ha reso possibile l’edizione ${edition2026.year}`}
      />
      <section id="faq" className="scroll-mt-24 py-24 sm:py-32">
        <SectionHeading eyebrow="FAQ" title="Tutto quello che serve sapere" />
        <Container className="mt-12">
          <Faq items={comingSoonFaqs} />
        </Container>
      </section>
      <FinalCta />
      <StickyLeadBar />
      <LegacyAnchorRedirect />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-paper text-ink">
      <div className="pointer-events-none absolute -top-24 right-[-8%] font-display text-[38vw] leading-none font-bold text-ink/[0.03] select-none">
        {String(NEXT_EDITION_YEAR).slice(-2)}
      </div>

      <Container className="relative grid items-center gap-10 pt-28 pb-16 sm:pb-20 lg:min-h-[100svh] lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:pt-24 lg:pb-12">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-paper-2 px-3 py-1 text-xs tracking-[0.2em] text-blue-deep uppercase">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue" aria-hidden="true" />
            Edizione {NEXT_EDITION_YEAR} · in preparazione
          </p>
          <p className="text-xs font-semibold tracking-[0.32em] text-blue-deep uppercase">
            Learn. Network. Startup.
          </p>
          <h1 className="font-display mt-4 text-4xl leading-[0.95] font-semibold tracking-tight sm:text-6xl xl:text-7xl">
            Startup Weekend Savona torna nel {NEXT_EDITION_YEAR}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            54 ore per trasformare un’idea in startup alla Fortezza del Priamar.
            Stiamo preparando la quarta edizione: entra in lista e sarai il
            primo a sapere date e apertura dei biglietti.
          </p>
          <div
            id={LEAD_ID}
            data-lead-section
            className="mt-8 scroll-mt-28 rounded-[1.75rem] border border-line bg-white p-5 shadow-sm sm:p-6"
          >
            <LeadForm position="hero" />
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <Image
            src={edition2026.heroImage}
            alt="Partecipanti di Startup Weekend Savona 2026"
            fill
            priority
            quality={80}
            className="object-cover object-center"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
          <p className="absolute bottom-4 left-4 rounded-full bg-ink/80 px-4 py-2 text-xs font-semibold text-paper backdrop-blur-md sm:text-sm">
            Grazie a chi c’era nel {edition2026.year}!
          </p>
        </div>
      </Container>
    </section>
  );
}

function FormatIntro() {
  return (
    <section id="format" className="scroll-mt-24 pt-24 pb-12 sm:pt-32">
      <SectionHeading
        eyebrow="Il format"
        title="Tre giorni per pensare, lavorare e costruire come una startup"
        body={aboutCopy}
      />
    </section>
  );
}

function History() {
  return (
    <section id="storia" className="scroll-mt-24 bg-paper-2 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Savona, dal 2024"
        title="Tre edizioni alla Fortezza del Priamar"
        body="Dal 2024 Startup Weekend porta a Savona founder, mentor, investitori e aspiranti imprenditori da tutta la Liguria. Ogni dicembre, tre giorni per costruire qualcosa insieme."
      />
      <Container className="mt-14">
        <ol className="grid gap-6 md:grid-cols-3">
          {[...pastEditions].reverse().map((edition, i) => (
            <li key={edition.year}>
              <Link
                href={edition.slug}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={edition.heroImage}
                    alt={`Startup Weekend Savona ${edition.year}`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                  <p className="absolute bottom-4 left-5 font-display text-3xl font-semibold text-white">
                    {edition.year}
                  </p>
                  <p className="absolute top-4 left-5 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-ink uppercase">
                    {i + 1}ª edizione
                  </p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs tracking-[0.22em] text-blue uppercase">
                    {edition.datesLabel}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {edition.recap}
                  </p>
                  <p className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-blue">
                    Giuria, mentor e premi
                    <ArrowIcon />
                  </p>
                </div>
              </Link>
            </li>
          ))}
          <li className="flex flex-col justify-between rounded-[1.75rem] border border-dashed border-blue/60 bg-blue/5 p-6 md:col-span-3 md:flex-row md:items-center md:gap-8">
            <div>
              <p className="font-display text-3xl font-semibold">{NEXT_EDITION_YEAR}</p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                Startup Weekend torna nel {NEXT_EDITION_YEAR}: iscriviti alla wait
                list per essere il primo a saperlo e ottenere i biglietti a un
                prezzo speciale.
              </p>
            </div>
            <a
              href={`#${LEAD_ID}`}
              className="mt-5 inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-black md:mt-0"
              data-umami-event="lead-link"
              data-umami-event-position="history"
            >
              Entra in lista
              <ArrowIcon />
            </a>
          </li>
        </ol>
      </Container>
    </section>
  );
}

function Recap() {
  const video = edition2025.recapVideo;
  if (!video) return null;

  return (
    <section id="video" className="scroll-mt-24 bg-ink py-24 text-paper sm:py-32">
      <SectionHeading
        invert
        eyebrow="Video recap"
        title="Com’è un weekend a Savona"
        body="Pitch da 60 secondi, team al lavoro fino a tardi, mentor al tavolo e il palco della Fortezza."
      />
      <Container className="mt-12">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-black shadow-2xl">
          <div className="relative aspect-video">
            <YouTubeFacade
              id={video.youtubeId}
              poster={video.poster}
              title={`Video recap Startup Weekend Savona ${edition2025.year}`}
              sizes="(min-width: 1024px) 64rem, 100vw"
            />
          </div>
        </div>
        <p className="mt-5 text-center text-sm text-white/50">
          Video ufficiale dell’edizione {edition2025.year}
        </p>
      </Container>
    </section>
  );
}

function Roles() {
  return (
    <section id="partecipa" className="scroll-mt-24 bg-paper-2 py-24 sm:py-32">
      <SectionHeading
        eyebrow={`Edizione ${NEXT_EDITION_YEAR}`}
        title="Costruisci il prossimo weekend con noi"
        body="Entra in lista come partecipante, oppure scrivici se vuoi esserci come mentor, giudice o partner."
      />
      <Container className="mt-14 grid gap-5 md:grid-cols-3">
        {roles.map((role, i) => (
          <article
            key={role.id}
            className={
              i === 0
                ? "flex flex-col rounded-[1.75rem] bg-blue p-7 text-ink"
                : "flex flex-col rounded-[1.75rem] border border-line bg-white p-7"
            }
          >
            <p
              className={
                i === 0
                  ? "text-xs tracking-[0.24em] text-ink/70 uppercase"
                  : "text-xs tracking-[0.24em] text-blue uppercase"
              }
            >
              {role.eyebrow}
            </p>
            <h3 className="font-display mt-3 text-2xl font-semibold tracking-tight">
              {role.title}
            </h3>
            <p
              className={
                i === 0
                  ? "mt-3 text-sm leading-relaxed text-ink/80"
                  : "mt-3 text-sm leading-relaxed text-muted"
              }
            >
              {role.body}
            </p>
            <a
              href={role.href}
              data-umami-event={role.id === "partecipante" ? "lead-link" : "contact-email"}
              data-umami-event-position="roles"
              data-umami-event-role={role.id}
              className={
                i === 0
                  ? "mt-auto inline-flex items-center gap-2 self-start pt-6 text-sm font-semibold text-ink hover:underline"
                  : "mt-auto inline-flex items-center gap-2 self-start pt-6 text-sm font-semibold text-blue hover:text-blue-deep"
              }
            >
              {role.cta}
              <ArrowIcon />
            </a>
          </article>
        ))}
      </Container>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="pb-24">
      <Container>
        <div
          data-lead-section
          className="overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-paper sm:px-12"
        >
          <div className="mx-auto max-w-xl text-center">
            <p className="text-xs tracking-[0.28em] text-blue uppercase">
              Edizione {NEXT_EDITION_YEAR}
            </p>
            <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              Porta un’idea. Esci con una startup.
            </h2>
            <p className="mt-4 text-white/70">
              Lascia la tua email: ti avvisiamo appena apriamo le iscrizioni.
            </p>
          </div>
          <LeadForm position="final-cta" tone="dark" className="mx-auto mt-8" />
        </div>
      </Container>
    </section>
  );
}
