import { NextRequest, NextResponse } from "next/server";
import { listImages, deleteImage } from "@/lib/cms";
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
  const dir = searchParams.get("dir") || undefined;
  const images = listImages(dir);
  return NextResponse.json(images);
}

export async function DELETE(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const csrfToken = request.headers.get("x-csrf-token");
  if (!csrfToken || !validateCsrfToken(csrfToken)) {
    return NextResponse.json({ error: "Invalid CSRF token" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const imagePath = searchParams.get("path");

  if (!imagePath) {
    return NextResponse.json(
      { error: "Image path required" },
      { status: 400 }
    );
  }

  try {
    deleteImage(imagePath);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Delete failed" },
      { status: 500 }
    );
  }
}
