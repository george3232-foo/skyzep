import { NextRequest, NextResponse } from "next/server";
import {
  getPageContent,
  writePageContent,
  listPages,
  getPageModified,
} from "@/lib/cms";
import { validateSessionToken, getCookieName } from "@/lib/cms-auth";
import { validateCsrfToken } from "@/lib/csrf";

function isAuthenticated(request: NextRequest): boolean {
  const token = request.cookies.get(getCookieName())?.value;
  if (!token) return false;
  return validateSessionToken(token);
}

export async function GET(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const page = searchParams.get("page");

  if (page) {
    const data = getPageContent(page);
    if (data === null) {
      return NextResponse.json({ error: "Page not found" }, { status: 404 });
    }
    return NextResponse.json({
      name: page,
      data,
      modified: getPageModified(page),
    });
  }

  const pages = listPages();
  const result = pages.map((p) => ({
    name: p,
    data: getPageContent(p),
    modified: getPageModified(p),
  }));

  return NextResponse.json(result);
}

export async function PUT(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const csrfToken = request.headers.get("x-csrf-token");
  if (!csrfToken || !validateCsrfToken(csrfToken)) {
    return NextResponse.json({ error: "Invalid CSRF token" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const page = searchParams.get("page");

  if (!page) {
    return NextResponse.json(
      { error: "Page name required" },
      { status: 400 }
    );
  }

  try {
    const body = await request.json();
    writePageContent(page, body);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Write failed" },
      { status: 400 }
    );
  }
}
