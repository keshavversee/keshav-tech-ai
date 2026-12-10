import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "content");

export function allResources() {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")))
    .map((r) => ({ ...r, slug: r.slug || r.keyword.toLowerCase() }))
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
}

export function getResource(slug) {
  return allResources().find((r) => r.slug === slug) || null;
}
