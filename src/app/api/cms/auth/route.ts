import { NextRequest, NextResponse } from "next/server";
import {
  verifyPassword,
  createSessionToken,
  getCookieName,
} from "@/lib/cms-auth";
import { generateCsrfToken } from "@/lib/csrf";

const MAX_ATTEMPTS = 5;
const LOCKOUT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

interface AttemptRecord {
  count: number;
  firstAttempt: number;
}

const loginAttempts = new Map<string, AttemptRecord>();

function getRateLimitKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "unknown";
  return ip;
}

function isRateLimited(key: string): boolean {
  const record = loginAttempts.get(key);
  if (!record) return false;

  if (Date.now() - record.firstAttempt > LOCKOUT_WINDOW_MS) {
    loginAttempts.delete(key);
    return false;
  }

  return record.count >= MAX_ATTEMPTS;
}

function recordAttempt(key: string, success: boolean): void {
  if (success) {
    loginAttempts.delete(key);
    return;
  }

  const record = loginAttempts.get(key);
  if (!record || Date.now() - record.firstAttempt > LOCKOUT_WINDOW_MS) {
    loginAttempts.set(key, { count: 1, firstAttempt: Date.now() });
  } else {
    record.count++;
  }
}

export async function POST(request: NextRequest) {
  const rateLimitKey = getRateLimitKey(request);

  if (isRateLimited(rateLimitKey)) {
    return NextResponse.json(
      { error: "Too many login attempts. Try again later." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const { password } = body;

    if (!password || !verifyPassword(password)) {
      recordAttempt(rateLimitKey, false);
      return NextResponse.json(
        { error: "Invalid password" },
        { status: 401 }
      );
    }

    recordAttempt(rateLimitKey, true);

    const token = createSessionToken();
    const cookieName = getCookieName();

    const response = NextResponse.json({ success: true, csrfToken: generateCsrfToken() });
    response.cookies.set(cookieName, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete(getCookieName());
  return response;
}
