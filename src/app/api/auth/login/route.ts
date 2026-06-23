import { NextResponse } from "next/server";
import { checkCredentials, createSession } from "@/lib/auth";

// POST /api/auth/login — validate admin credentials and start a session.
export async function POST(req: Request) {
  const { email, password } = await req.json().catch(() => ({}));

  if (!email || !password) {
    return NextResponse.json(
      { error: "Please enter both email and password." },
      { status: 400 }
    );
  }

  if (!checkCredentials(String(email), String(password))) {
    return NextResponse.json(
      { error: "Invalid email or password." },
      { status: 401 }
    );
  }

  createSession();
  return NextResponse.json({ ok: true });
}
