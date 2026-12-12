// Fetches the 駭了沒 (it-threats.sryze.cc) data file once at the start of
// `npm run build` and writes its counts to .cache/it-threats-stats.json.
// vite.config.ts reads that file into the __IT_THREATS_STATS__ constant, so
// the client build and the SSR build see the same numbers (no hydration
// mismatch), and the card on finrod.xyz stays as current as the last deploy
// (main deploys every morning with the recommends refresh).
//
// It never fails the build: if the site is down, slow, or the data looks
// wrong, it writes null and the card falls back to wording without numbers.
//
// IT_THREATS_DATA_URL overrides the source, for testing.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, ".cache", "it-threats-stats.json");
const url = process.env.IT_THREATS_DATA_URL || "https://it-threats.sryze.cc/data.json";

async function load() {
  const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const rows = data?.rows;
  if (!Array.isArray(rows) || rows.length === 0) throw new Error("no rows");
  const names = rows.map((r) => (typeof r?.n === "string" ? r.n.trim() : "")).filter(Boolean);
  if (names.length !== rows.length) throw new Error("a row has no company name");
  const updated = typeof data.updated === "string" && /^\d{4}-\d{2}-\d{2}$/.test(data.updated) ? data.updated : null;
  return { incidents: rows.length, companies: new Set(names).size, updated };
}

let stats = null;
try {
  stats = await load();
  console.log(`it-threats: ${stats.incidents} incidents, ${stats.companies} companies (updated ${stats.updated ?? "unknown"})`);
} catch (err) {
  // ::warning:: shows up on the GitHub Actions run summary.
  console.warn(`::warning::it-threats stats unavailable (${err.message}); the card falls back to wording without numbers`);
}

await mkdir(path.dirname(out), { recursive: true });
await writeFile(out, JSON.stringify(stats) + "\n");
