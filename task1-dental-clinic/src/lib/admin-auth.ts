import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Minimal password protection for /admin.
 *
 * After a correct password the server sets an httpOnly cookie holding an HMAC
 * of a fixed label, keyed with ADMIN_PASSWORD. The cookie can't be forged
 * without knowing the password, can't be read by JavaScript, and every
 * session is invalidated automatically when the password is changed.
 */

export const ADMIN_COOKIE = "dc_admin";
export const SESSION_MAX_AGE = 60 * 60 * 8; // 8 hours

function adminPassword(): string | undefined {
  const pw = process.env.ADMIN_PASSWORD;
  return pw && pw.length > 0 ? pw : undefined;
}

export function isAdminConfigured(): boolean {
  return adminPassword() !== undefined;
}

export function sessionToken(): string {
  return createHmac("sha256", adminPassword()!).update("dc-admin-session-v1").digest("hex");
}

/** Constant-time string comparison, so response timing doesn't leak how much matched. */
export function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export function checkPassword(attempt: string): boolean {
  const pw = adminPassword();
  return pw !== undefined && safeEqual(attempt, pw);
}

export async function isAdminLoggedIn(): Promise<boolean> {
  if (!isAdminConfigured()) return false;
  const cookie = (await cookies()).get(ADMIN_COOKIE)?.value;
  return cookie !== undefined && safeEqual(cookie, sessionToken());
}
