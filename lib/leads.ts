export const NEXT_EDITION_YEAR = 2027;
export const LEAD_ID = "lista-2027";
export const LEAD_HREF = "/#" + LEAD_ID;
export const LEAD_CTA_LABEL = `Avvisami per il ${NEXT_EDITION_YEAR}`;
export const LEAD_PROFILE_EVENT = "sws:lead-profile";

export const leadProfiles = [
  { id: "partecipante", label: "Voglio partecipare" },
  { id: "mentor", label: "Mentor o giudice" },
  { id: "sponsor", label: "Sponsor o partner" },
] as const;

export type LeadProfile = (typeof leadProfiles)[number]["id"];

export function isLeadProfile(value: unknown): value is LeadProfile {
  return leadProfiles.some((profile) => profile.id === value);
}
