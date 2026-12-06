"use client";

import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { trackPixel, useConsent } from "@/lib/meta-pixel";
import {
  LEAD_CTA_LABEL,
  LEAD_HREF,
  LEAD_ID,
  LEAD_PROFILE_EVENT,
  NEXT_EDITION_YEAR,
  leadProfiles,
  type LeadProfile,
} from "@/lib/leads";
import { cn } from "@/lib/utils";
import { ArrowIcon } from "./ui";

const SUBMIT_ERROR = "Invio non riuscito. Riprova tra poco.";

export function LeadForm({
  position,
  tone = "light",
  className,
}: {
  position: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const [profile, setProfile] = useState<LeadProfile>("partecipante");
  const [pending, setPending] = useState(false);
  const [outcome, setOutcome] = useState<"saved" | "preview">();
  const [error, setError] = useState("");
  const emailId = useId();
  const detailId = useId();
  const consent = useConsent();
  const dark = tone === "dark";

  useEffect(() => {
    const onProfile = (event: Event) => {
      const next = (event as CustomEvent<LeadProfile>).detail;
      if (leadProfiles.some((item) => item.id === next)) setProfile(next);
    };
    window.addEventListener(LEAD_PROFILE_EVENT, onProfile);
    return () => window.removeEventListener(LEAD_PROFILE_EVENT, onProfile);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const email = new FormData(event.currentTarget).get("email");
    setPending(true);
    setError("");
    let preview: boolean;
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, profile }),
      });
      if (!response.ok) {
        setError(response.status === 400 ? "Inserisci un indirizzo email valido." : SUBMIT_ERROR);
        return;
      }
      const result = await response.json();
      if (typeof result?.preview !== "boolean") {
        setError(SUBMIT_ERROR);
        return;
      }
      preview = result.preview;
    } catch {
      setError(SUBMIT_ERROR);
      return;
    } finally {
      setPending(false);
    }

    setOutcome(preview ? "preview" : "saved");
    if (!preview) {
      if (consent === "granted") trackPixel("Lead");
      window.umami?.track("lead-2027", { position, profile });
    }
  }

  if (outcome) {
    return (
      <div role="status" className={cn("max-w-xl", className)}>
        <p
          className={cn(
            "flex items-start gap-3 rounded-2xl border px-5 py-4 text-base font-semibold",
            dark ? "border-blue/40 bg-blue/15 text-paper" : "border-blue/50 bg-blue/10 text-ink",
          )}
        >
          <span aria-hidden="true">✓</span>
          <span>
            Sei in lista! Ti scriviamo appena apriamo l’edizione {NEXT_EDITION_YEAR}:
            date, biglietti early bird e novità, prima di tutti.
          </span>
        </p>
        {outcome === "preview" ? (
          <p className="mt-2 text-xs opacity-70">Anteprima: nessuna email salvata.</p>
        ) : null}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={cn("w-full max-w-xl", className)}>
      <fieldset>
        <legend className={cn("text-xs font-semibold tracking-[0.2em] uppercase", dark ? "text-white/60" : "text-muted")}>
          Come vuoi esserci?
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {leadProfiles.map((item) => (
            <label
              key={item.id}
              className={cn(
                "cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-blue",
                profile === item.id
                  ? "border-blue bg-blue text-ink"
                  : dark
                    ? "border-white/20 text-white/80 hover:border-blue"
                    : "border-line text-ink hover:border-blue",
              )}
            >
              <input
                type="radio"
                name="profile"
                value={item.id}
                checked={profile === item.id}
                onChange={() => setProfile(item.id)}
                className="sr-only"
              />
              {item.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <label htmlFor={emailId} className="sr-only">
          Indirizzo email
        </label>
        <input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="La tua email"
          required
          maxLength={254}
          readOnly={pending}
          aria-describedby={detailId}
          onChange={() => error && setError("")}
          className={cn(
            "min-h-13 w-full min-w-0 flex-1 rounded-full border bg-white px-5 text-base text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-blue/50",
            dark ? "border-transparent" : "border-line",
          )}
        />
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-13 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-blue px-6 text-sm font-semibold text-ink transition-colors hover:bg-blue-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? "Invio…" : (
            <>
              {LEAD_CTA_LABEL} <ArrowIcon className="shrink-0" />
            </>
          )}
        </button>
      </div>
      <p id={detailId} className={cn("mt-3 text-xs leading-relaxed", dark ? "text-white/60" : "text-muted")}>
        Ti avvisiamo prima di tutti su date, apertura dei biglietti early bird e
        call per mentor e partner. Niente spam, ti cancelli quando vuoi.{" "}
        <a href="/cookie-policy#lista-2027" className="underline underline-offset-2">
          Privacy
        </a>
      </p>
      <div role="status" aria-live="polite" className="text-sm">
        {error ? <p className="mt-2 font-medium">{error}</p> : null}
      </div>
    </form>
  );
}

export function LeadProfileLink({
  profile,
  position,
  className,
  children,
}: {
  profile: LeadProfile;
  position: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={LEAD_HREF}
      className={className}
      data-umami-event="lead-link"
      data-umami-event-position={position}
      data-umami-event-profile={profile}
      onClick={() =>
        window.dispatchEvent(new CustomEvent(LEAD_PROFILE_EVENT, { detail: profile }))
      }
    >
      {children}
    </a>
  );
}

export function StickyLeadBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.8;
      const forms = document.querySelectorAll("[data-lead-section]");
      const formInView = Array.from(forms).some((form) => {
        const rect = form.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom > 0;
      });
      setVisible(pastHero && !formInView);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-paper backdrop-blur-lg transition-transform duration-300 sm:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
      inert={!visible}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">Edizione {NEXT_EDITION_YEAR}</p>
          <p className="truncate text-xs text-white/60">In preparazione · entra in lista</p>
        </div>
        <a
          href={LEAD_HREF}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-blue px-4 py-2.5 text-sm font-semibold text-ink hover:bg-blue-deep"
          data-umami-event="lead-link"
          data-umami-event-position="sticky-bar"
        >
          {LEAD_CTA_LABEL}
          <ArrowIcon className="shrink-0" />
        </a>
      </div>
    </div>
  );
}

const ARCHIVED_2026_SECTIONS = ["about", "agenda", "people", "premi"];

export function LegacyAnchorRedirect() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (ARCHIVED_2026_SECTIONS.includes(id)) {
      window.location.replace(`/edizioni/2026#${id}`);
    } else if (id === "biglietti") {
      window.history.replaceState(null, "", LEAD_HREF);
      document.getElementById(LEAD_ID)?.scrollIntoView();
    }
  }, []);
  return null;
}
