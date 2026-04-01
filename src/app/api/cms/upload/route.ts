import { NextRequest, NextResponse } from "next/server";
import { saveImage } from "@/lib/cms";
import { validateSessionToken, getCookieName } from "@/lib/cms-auth";
import { validateCsrfToken } from "@/lib/csrf";

function isAuthenticated(request: NextRequest): boolean {
  const token = request.cookies.get(getCookieName())?.value;
  if (!token) return false;
  return validateSessionToken(token);
}

export async function POST(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const csrfToken = request.headers.get("x-csrf-token");
  if (!csrfToken || !validateCsrfToken(csrfToken)) {
    return NextResponse.json({ error: "Invalid CSRF token" }, { status: 403 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const subdir = (formData.get("subdir") as string) || "general";

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "File must be an image" },
        { status: 400 }
      );
    }

    const filePath = await saveImage(subdir, file);
    return NextResponse.json({ path: filePath });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload failed" },
      { status: 500 }
    );
  }
}
