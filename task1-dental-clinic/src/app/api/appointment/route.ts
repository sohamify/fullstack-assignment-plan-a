import { saveAppointment } from "@/lib/storage";
import type { AppointmentResponse } from "@/lib/types";
import { validateAppointment } from "@/lib/validation";

const MAX_BODY_BYTES = 10_000;

function json(body: AppointmentResponse, status: number) {
  return Response.json(body, { status });
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ ok: false, message: "Request must be JSON." }, 415);
  }

  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return json({ ok: false, message: "Request is too large." }, 413);
    }
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, message: "Invalid JSON in request body." }, 400);
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return json({ ok: false, message: "Invalid request body." }, 400);
  }
  const fields = body as Record<string, unknown>;

  // Honeypot: the "website" field is hidden from people, so only bots fill it.
  // Pretend it worked so the bot doesn't learn to skip it.
  if (typeof fields.website === "string" && fields.website.trim() !== "") {
    return json({ ok: true, message: "Thank you! We'll call you shortly.", id: "ignored" }, 200);
  }

  const result = validateAppointment(fields);
  if (!result.success) {
    return json(
      { ok: false, message: "Please fix the highlighted fields.", errors: result.errors },
      422,
    );
  }

  try {
    const appointment = await saveAppointment(result.data);
    const firstName = appointment.name.split(" ")[0];
    return json(
      {
        ok: true,
        message: `Thank you, ${firstName}! Your request is in. We'll call you within 2 working hours to confirm your slot.`,
        id: appointment.id,
      },
      201,
    );
  } catch (err) {
    console.error("Failed to save appointment", err);
    return json(
      {
        ok: false,
        message: "Sorry, we couldn't save your request right now. Please call us or try again in a minute.",
      },
      500,
    );
  }
}
