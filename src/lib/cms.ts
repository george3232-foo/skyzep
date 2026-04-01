import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const UPLOADS_DIR = path.join(process.cwd(), "public", "images", "uploads");

const ALLOWED_COLLECTIONS = [
  "site-settings",
  "nav",
  "footer",
  "services",
  "additional-services",
  "testimonials",
  "destinations",
  "values",
  "stats",
  "trust-bar",
  "process-steps",
  "contact-form",
  "404",
];

const ALLOWED_PAGES = ["home", "services", "about", "contact"];

export function getCollection<T = unknown>(name: string): T | null {
  const filePath = path.join(DATA_DIR, `${name}.json`);
  try {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data) as T;
  } catch {
    return null;
  }
}

export function writeCollection(name: string, data: unknown): void {
  if (!ALLOWED_COLLECTIONS.includes(name)) {
    throw new Error(`Invalid collection name: ${name}`);
  }
  const filePath = path.join(DATA_DIR, `${name}.json`);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export function getPageContent<T = unknown>(page: string): T | null {
  const filePath = path.join(DATA_DIR, "pages", `${page}.json`);
  try {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data) as T;
  } catch {
    return null;
  }
}

export function writePageContent(page: string, data: unknown): void {
  if (!ALLOWED_PAGES.includes(page)) {
    throw new Error(`Invalid page name: ${page}`);
  }
  const filePath = path.join(DATA_DIR, "pages", `${page}.json`);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export function listCollections(): { name: string; type: "list" | "singleton" }[] {
  return [
    { name: "site-settings", type: "singleton" },
    { name: "nav", type: "list" },
    { name: "footer", type: "singleton" },
    { name: "services", type: "list" },
    { name: "additional-services", type: "list" },
    { name: "testimonials", type: "list" },
    { name: "destinations", type: "list" },
    { name: "values", type: "list" },
    { name: "stats", type: "list" },
    { name: "trust-bar", type: "list" },
    { name: "process-steps", type: "list" },
    { name: "contact-form", type: "singleton" },
    { name: "404", type: "singleton" },
  ];
}

export function listPages(): string[] {
  return ALLOWED_PAGES;
}

export function listImages(subdir?: string): string[] {
  const baseDir = subdir
    ? path.join(UPLOADS_DIR, subdir)
    : UPLOADS_DIR;

  if (!fs.existsSync(baseDir)) {
    return [];
  }

  function scan(dir: string, prefix: string): string[] {
    const results: string[] = [];
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      const relPath = prefix ? `${prefix}/${entry.name}` : entry.name;
      if (entry.isDirectory()) {
        results.push(...scan(fullPath, relPath));
      } else if (/\.(jpg|jpeg|png|gif|webp|svg)$/i.test(entry.name)) {
        results.push(`/images/uploads/${relPath}`);
      }
    }
    return results;
  }

  return scan(baseDir, subdir || "");
}

export async function saveImage(subdir: string, file: File): Promise<string> {
  const targetDir = path.join(UPLOADS_DIR, subdir);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const ext = path.extname(file.name) || ".jpg";
  const baseName = path
    .basename(file.name, ext)
    .replace(/[^a-zA-Z0-9-_]/g, "-")
    .toLowerCase();
  const timestamp = Date.now();
  const fileName = `${baseName}-${timestamp}${ext}`;
  const filePath = path.join(targetDir, fileName);

  const buffer = Buffer.from(await file.arrayBuffer());
  fs.writeFileSync(filePath, buffer);

  return `/images/uploads/${subdir}/${fileName}`;
}

export function deleteImage(imagePath: string): void {
  const relativePath = imagePath.replace(/^\//, "");
  const fullPath = path.join(process.cwd(), "public", relativePath);

  if (fullPath.startsWith(UPLOADS_DIR) && fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }
}

export function getCollectionModified(name: string): string | null {
  const filePath = path.join(DATA_DIR, `${name}.json`);
  try {
    const stat = fs.statSync(filePath);
    return stat.mtime.toISOString();
  } catch {
    return null;
  }
}

export function getPageModified(page: string): string | null {
  const filePath = path.join(DATA_DIR, "pages", `${page}.json`);
  try {
    const stat = fs.statSync(filePath);
    return stat.mtime.toISOString();
  } catch {
    return null;
  }
}
