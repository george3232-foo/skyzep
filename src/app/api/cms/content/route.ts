import { NextRequest, NextResponse } from "next/server";
import {
  getCollection,
  writeCollection,
  listCollections,
  getCollectionModified,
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
  const collection = searchParams.get("collection");

  if (collection) {
    const data = getCollection(collection);
    if (data === null) {
      return NextResponse.json(
        { error: "Collection not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({
      name: collection,
      data,
      modified: getCollectionModified(collection),
    });
  }

  const collections = listCollections();
  const result = collections.map((c) => ({
    ...c,
    data: getCollection(c.name),
    modified: getCollectionModified(c.name),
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
  const collection = searchParams.get("collection");

  if (!collection) {
    return NextResponse.json(
      { error: "Collection name required" },
      { status: 400 }
    );
  }

  try {
    const body = await request.json();
    writeCollection(collection, body);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Write failed" },
      { status: 400 }
    );
  }
}
