const N8N_BASE =
  process.env.N8N_WEBHOOK_BASE ??
  process.env.NEXT_PUBLIC_N8N_WEBHOOK_BASE ??
  "https://n8n.ritz-ai.solutions";

export type TerminGebuchtPayload = {
  leadUuid: string;
  slotId: string;
  name: string;
  email: string;
  telefon: string;
  inseratId: string;
  datum: string;
  uhrzeit: string;
};

export async function notifyTerminGebucht(
  payload: TerminGebuchtPayload,
): Promise<{ ok: boolean; status?: number }> {
  const url = `${N8N_BASE.replace(/\/$/, "")}/webhook/termin-gebucht`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return { ok: res.ok, status: res.status };
  } catch {
    return { ok: false };
  }
}
