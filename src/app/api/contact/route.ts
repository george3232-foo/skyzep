import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().max(30).optional(),
  service: z.string().min(1).max(100),
  message: z.string().min(10).max(5000),
});

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone?: string;
  service: string;
  message: string;
  createdAt: string;
  ip: string;
}

const submissions: ContactSubmission[] = [];

const rateLimitMap = new Map<string, { count: number; firstAttempt: number }>();
const MAX_SUBMISSIONS = 3;
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const record = rateLimitMap.get(ip);
  if (!record) return false;

  if (Date.now() - record.firstAttempt > RATE_WINDOW_MS) {
    rateLimitMap.delete(ip);
    return false;
  }

  return record.count >= MAX_SUBMISSIONS;
}

function recordSubmission(ip: string): void {
  const record = rateLimitMap.get(ip);
  if (!record || Date.now() - record.firstAttempt > RATE_WINDOW_MS) {
    rateLimitMap.set(ip, { count: 1, firstAttempt: Date.now() });
  } else {
    record.count++;
  }
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const submission: ContactSubmission = {
      id: crypto.randomUUID(),
      ...parsed.data,
      createdAt: new Date().toISOString(),
      ip,
    };

    submissions.push(submission);
    recordSubmission(ip);

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been received. Our team will be in touch within 24 hours.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}

export async function GET(request: NextRequest) {
  const { validateSessionToken, getCookieName } = await import("@/lib/cms-auth");
  const token = request.cookies.get(getCookieName())?.value;
  if (!token || !validateSessionToken(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json(submissions);
}
