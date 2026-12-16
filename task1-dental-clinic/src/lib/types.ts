import type { FieldErrors } from "@/lib/validation";

/** Shape of every /api/appointment response, so the client can rely on `ok` and `message`. */
export type AppointmentResponse =
  | { ok: true; message: string; id: string }
  | { ok: false; message: string; errors?: FieldErrors };
