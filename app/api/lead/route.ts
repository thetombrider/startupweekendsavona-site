import { isValidEmail } from "@/lib/email";
import { isLeadProfile, leadProfiles } from "@/lib/leads";

export async function POST(request: Request) {
  const mediaType = request.headers.get("content-type")?.split(";", 1)[0];
  if (mediaType !== "application/json") {
    return Response.json({ error: "invalid_request" }, { status: 415 });
  }

  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (!isValidEmail(email)) {
    return Response.json({ error: "invalid_email" }, { status: 400 });
  }
  const profile = isLeadProfile(body?.profile) ? body.profile : "partecipante";

  if (process.env.NODE_ENV === "development" && process.env.BREVO_PREVIEW === "1") {
    return Response.json({ preview: true });
  }

  const apiKey = process.env.BREVO_API_KEY?.trim();
  const listId = Number(process.env.BREVO_LEADS_LIST_ID);
  if (!apiKey || !Number.isInteger(listId) || listId <= 0) {
    console.error("Lead: BREVO_API_KEY or BREVO_LEADS_LIST_ID is missing");
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  const contact = {
    email,
    listIds: [listId],
    updateEnabled: true,
    emailBlacklisted: false,
  };
  const attributes = {
    PROFILO: leadProfiles.find((item) => item.id === profile)?.label,
  };

  try {
    let response = await createContact(apiKey, { ...contact, attributes });
    // Brevo rejects attributes that don't exist in the account: keep the lead anyway.
    if (response.status === 400) {
      console.error("Lead: Brevo rejected the PROFILO attribute, retrying without it");
      response = await createContact(apiKey, contact);
    }

    // Brevo returns 201 for a new contact and 204 for an existing contact.
    if (response.ok) return Response.json({ preview: false });

    console.error("Lead: Brevo rejected the request", response.status);
  } catch {
    console.error("Lead: Brevo request failed");
  }

  return Response.json({ error: "unavailable" }, { status: 502 });
}

function createContact(apiKey: string, body: object) {
  return fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: { "api-key": apiKey, "content-type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(8_000),
  });
}
