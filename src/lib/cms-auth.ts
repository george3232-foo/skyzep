import crypto from "crypto";

const COOKIE_NAME = "cms_session";
const SESSION_MAX_AGE_MS = 60 * 60 * 24 * 1000; // 24 hours

function getPassword(): string {
  const password = process.env.CMS_PASSWORD;
  if (!password) {
    throw new Error(
      "CMS_PASSWORD environment variable is not set. Refusing to start with insecure defaults."
    );
  }
  return password;
}

function getSecret(): string {
  const secret = process.env.CMS_SESSION_SECRET;
  if (!secret) {
    throw new Error(
      "CMS_SESSION_SECRET environment variable is not set. Generate one with: node -e \"console.log(require('crypto').randomBytes(32).toString('hex'))\""
    );
  }
  return secret;
}

export function createSessionToken(): string {
  const data = `${Date.now()}:${getPassword()}`;
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(data)
    .digest("hex");
  return Buffer.from(`${data}:${sig}`).toString("base64url");
}

export function validateSessionToken(token: string): boolean {
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf-8");
    const lastColon = decoded.lastIndexOf(":");
    if (lastColon === -1) return false;

    const payload = decoded.slice(0, lastColon);
    const sig = decoded.slice(lastColon + 1);

    const expectedSig = crypto
      .createHmac("sha256", getSecret())
      .update(payload)
      .digest("hex");

    if (sig !== expectedSig) return false;

    // Validate session age
    const colonIndex = payload.indexOf(":");
    if (colonIndex === -1) return false;

    const timestamp = parseInt(payload.slice(0, colonIndex), 10);
    if (isNaN(timestamp)) return false;

    const age = Date.now() - timestamp;
    if (age > SESSION_MAX_AGE_MS || age < 0) return false;

    return true;
  } catch {
    return false;
  }
}

export function verifyPassword(password: string): boolean {
  return password === getPassword();
}

export function getCookieName(): string {
  return COOKIE_NAME;
}
