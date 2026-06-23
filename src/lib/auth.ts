// Simple admin authentication.
// One hardcoded admin account is configured via environment variables
// (ADMIN_EMAIL / ADMIN_PASSWORD). On successful login we set a signed,
// httpOnly session cookie; we verify that signature on protected pages/routes.
import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "admin_session";

function secret(): string {
  return process.env.SESSION_SECRET || "insecure-default-secret";
}

// The cookie value is an HMAC of the admin email — it can't be forged without
// SESSION_SECRET, and contains no password.
function makeToken(email: string): string {
  return crypto.createHmac("sha256", secret()).update(email).digest("hex");
}

/** Validate email + password against the configured admin credentials. */
export function checkCredentials(email: string, password: string): boolean {
  const adminEmail = process.env.ADMIN_EMAIL || "";
  const adminPassword = process.env.ADMIN_PASSWORD || "";
  return email === adminEmail && password === adminPassword;
}

/** Set the admin session cookie after a successful login. */
export function createSession() {
  const email = process.env.ADMIN_EMAIL || "";
  cookies().set(COOKIE_NAME, makeToken(email), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 1 week
  });
}

/** Clear the admin session cookie (logout). */
export function destroySession() {
  cookies().delete(COOKIE_NAME);
}

/** True if the current request carries a valid admin session cookie. */
export function isAuthenticated(): boolean {
  const token = cookies().get(COOKIE_NAME)?.value;
  if (!token) return false;
  const expected = makeToken(process.env.ADMIN_EMAIL || "");
  // Constant-time compare to avoid timing leaks.
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
