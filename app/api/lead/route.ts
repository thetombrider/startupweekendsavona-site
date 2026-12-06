import { isValidEmail } from "@/lib/email";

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

  if (process.env.NODE_ENV === "development" && process.env.BREVO_PREVIEW === "1") {
    return Response.json({ preview: true });
  }

  const apiKey = process.env.BREVO_API_KEY?.trim();
  const listId = Number(process.env.BREVO_LEADS_LIST_ID);
  if (!apiKey || !Number.isInteger(listId) || listId <= 0) {
    console.error("Lead: BREVO_API_KEY or BREVO_LEADS_LIST_ID is missing");
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  try {
    const response = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: { "api-key": apiKey, "content-type": "application/json" },
      body: JSON.stringify({
        email,
        listIds: [listId],
        updateEnabled: true,
        emailBlacklisted: false,
      }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(8_000),
    });

    // Brevo returns 201 for a new contact and 204 for an existing contact.
    if (response.ok) return Response.json({ preview: false });

    console.error("Lead: Brevo rejected the request", response.status);
  } catch {
    console.error("Lead: Brevo request failed");
  }

  return Response.json({ error: "unavailable" }, { status: 502 });
}
