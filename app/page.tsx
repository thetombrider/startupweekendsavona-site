import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/coming-soon-page";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/content";
import { NEXT_EDITION_YEAR } from "@/lib/leads";

export const metadata: Metadata = {
  title: {
    absolute: `Startup Weekend Savona ${NEXT_EDITION_YEAR} — Entra in lista`,
  },
  description: `Startup Weekend Savona torna nel ${NEXT_EDITION_YEAR}: 54 ore per trasformare un’idea in startup alla Fortezza del Priamar. Lascia la tua email e ricevi per primo date e apertura dei biglietti.`,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  email: site.email,
  logo: `${site.url}/images/brand/icon.png`,
  sameAs: [site.instagram, site.linkedin],
  parentOrganization: {
    "@type": "Organization",
    name: site.organizer,
    url: site.organizerUrl,
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader overlay />
      <ComingSoonPage />
      <SiteFooter />
      <div className="h-20 bg-ink sm:hidden" aria-hidden="true" />
    </>
  );
}
