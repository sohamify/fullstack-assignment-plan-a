import "server-only";

import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

import type { AppointmentData } from "@/lib/validation";

/**
 * Appointment storage.
 *
 * - If Upstash Redis credentials are present (free tier; Vercel's Upstash
 *   integration sets KV_REST_API_URL / KV_REST_API_TOKEN), appointments are
 *   stored in a Redis list. This is what the live Vercel deployment uses,
 *   because Vercel's file system is read-only and not shared between
 *   serverless instances.
 * - Otherwise they are appended to a local JSON file (data/appointments.json),
 *   which is what `npm run dev` uses. No setup required.
 */

export type Appointment = AppointmentData & {
  id: string;
  createdAt: string;
};

const LIST_KEY = "appointments";
const MAX_LIST = 1000;

const redisUrl = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;

/** Runs one Redis command over Upstash's REST API (no SDK needed). */
async function redis<T>(command: (string | number)[]): Promise<T> {
  const res = await fetch(redisUrl!, {
    method: "POST",
    headers: { Authorization: `Bearer ${redisToken}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Redis responded ${res.status}`);
  const json = (await res.json()) as { result?: T; error?: string };
  if (json.error) throw new Error(json.error);
  return json.result as T;
}

const redisStore = {
  async save(a: Appointment) {
    await redis(["LPUSH", LIST_KEY, JSON.stringify(a)]);
    await redis(["LTRIM", LIST_KEY, 0, MAX_LIST - 1]);
  },
  async list(): Promise<Appointment[]> {
    const rows = await redis<string[]>(["LRANGE", LIST_KEY, 0, MAX_LIST - 1]);
    return rows.map((r) => JSON.parse(r) as Appointment);
  },
};

// On Vercel without Redis only /tmp is writable (and it isn't persistent), so
// fall back to it rather than crash. The README explains why Redis is used.
const filePath = process.env.VERCEL
  ? path.join("/tmp", "appointments.json")
  : path.join(process.cwd(), "data", "appointments.json");

async function readFile(): Promise<Appointment[]> {
  try {
    return JSON.parse(await fs.readFile(filePath, "utf8")) as Appointment[];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw err;
  }
}

// Serialise writes so two requests at the same moment can't both read the old
// file and overwrite each other's appointment.
let writeQueue: Promise<unknown> = Promise.resolve();

const fileStore = {
  save(a: Appointment) {
    const job = writeQueue.then(async () => {
      const all = await readFile();
      all.unshift(a);
      await fs.mkdir(path.dirname(filePath), { recursive: true });
      await fs.writeFile(filePath, JSON.stringify(all, null, 2));
    });
    writeQueue = job.catch(() => undefined);
    return job;
  },
  list: readFile,
};

const store = redisUrl && redisToken ? redisStore : fileStore;

export async function saveAppointment(data: AppointmentData): Promise<Appointment> {
  const appointment: Appointment = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    ...data,
  };
  await store.save(appointment);
  return appointment;
}

/** Newest first. */
export function listAppointments(): Promise<Appointment[]> {
  return store.list();
}
