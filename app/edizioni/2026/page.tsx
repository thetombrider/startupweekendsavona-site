import type { Metadata } from "next";
import { EventPage } from "@/components/event-page";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { edition2026, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Edizione 2026",
  description:
    "Techstars Startup Weekend Savona 2026: giuria, mentors, premi e agenda della terza edizione alla Fortezza del Priamar.",
};

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: `Techstars Startup Weekend Savona ${edition2026.year}`,
  description: site.description,
  startDate: edition2026.startAt,
  endDate: "2026-12-06T21:00:00+01:00",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  inLanguage: "it",
  url: `${site.url}${edition2026.slug}`,
  image: [`${site.url}${edition2026.heroImage}`],
  isAccessibleForFree: false,
  location: {
    "@type": "Place",
    name: "Fortezza del Priamar",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Corso Giuseppe Mazzini, 1",
      postalCode: "17100",
      addressLocality: "Savona",
      addressRegion: "SV",
      addressCountry: "IT",
    },
  },
  organizer: {
    "@type": "Organization",
    name: site.organizer,
    url: site.organizerUrl,
    email: site.email,
  },
};

export default function Edition2026Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(eventJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader edition={edition2026} overlay />
      <EventPage edition={edition2026} />
      <SiteFooter edition={edition2026} />
    </>
  );
}
