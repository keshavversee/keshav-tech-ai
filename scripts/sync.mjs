// Copy freebie resources into content/ and write public/keywords.json for the DM tool.
//   node scripts/sync.mjs        (run from site-next/, before git push)
// Sources: ../freebies/resources/*.json and "freebie" blocks inside Channels/keshav-tech-ai/reels/*.json
import fs from "node:fs";
import path from "node:path";

const here = path.resolve(".");
const SITE = process.env.SITE_URL || "https://keshav-tech-ai.vercel.app";
const srcDir = path.resolve(here, "../freebies/resources");
const reelsDir = path.resolve(here, "../../Channels/keshav-tech-ai/reels");
const out = path.join(here, "content");
fs.mkdirSync(out, { recursive: true });
const all = {};
for (const f of fs.existsSync(reelsDir) ? fs.readdirSync(reelsDir) : []) {
  if (!f.endsWith(".json")) continue;
  const r = JSON.parse(fs.readFileSync(path.join(reelsDir, f), "utf8"));
  if (!r.freebie) continue;
  const fb = { reel_id: r.id || f.replace(/\.json$/, ""), title: r.title, date: (r.id || f).slice(0, 10), ...r.freebie };
  all[fb.keyword] = fb;
}
for (const f of fs.existsSync(srcDir) ? fs.readdirSync(srcDir) : []) {
  if (!f.endsWith(".json")) continue;
  const fb = JSON.parse(fs.readFileSync(path.join(srcDir, f), "utf8"));
  all[fb.keyword] = fb; // a standalone file wins over the reel block
}
const kw = {};
for (const fb of Object.values(all)) {
  if (!/^[A-Z0-9]{3,15}$/.test(fb.keyword)) throw new Error("bad keyword " + fb.keyword);
  fb.slug = fb.slug || fb.keyword.toLowerCase();
  fs.writeFileSync(path.join(out, fb.slug + ".json"), JSON.stringify(fb, null, 2));
  kw[fb.keyword] = { url: `${SITE}/r/${fb.slug}`, title: fb.title };
}
fs.writeFileSync(path.join(here, "public", "keywords.json"), JSON.stringify({ site: SITE, hub: `${SITE}/resources`, keywords: kw }, null, 2));
console.log(Object.keys(kw).length, "resources:", Object.keys(kw).join(", "));
