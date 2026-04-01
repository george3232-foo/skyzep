import crypto from "crypto";

const CSRF_SECRET = process.env.CMS_SESSION_SECRET || "csrf-fallback";

export function generateCsrfToken(): string {
  const token = crypto.randomBytes(32).toString("hex");
  const sig = crypto
    .createHmac("sha256", CSRF_SECRET)
    .update(token)
    .digest("hex");
  return `${token}.${sig}`;
}

export function validateCsrfToken(token: string): boolean {
  try {
    const dotIndex = token.lastIndexOf(".");
    if (dotIndex === -1) return false;

    const rawToken = token.slice(0, dotIndex);
    const sig = token.slice(dotIndex + 1);

    const expectedSig = crypto
      .createHmac("sha256", CSRF_SECRET)
      .update(rawToken)
      .digest("hex");

    return sig === expectedSig;
  } catch {
    return false;
  }
}
