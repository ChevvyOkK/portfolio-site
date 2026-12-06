// Prints median Lighthouse category scores per URL from .lighthouseci/lhr-*.json.
import { readdirSync, readFileSync, appendFileSync } from "node:fs";

const label = process.argv[2] ?? "run";
const dir = ".lighthouseci";
const byUrl = new Map();
let version = "";
for (const f of readdirSync(dir).filter((n) => /^lhr-.*\.json$/.test(n))) {
  const lhr = JSON.parse(readFileSync(`${dir}/${f}`, "utf8"));
  version = lhr.lighthouseVersion;
  const url = new URL(lhr.requestedUrl);
  const key = url.pathname + url.search;
  const row = byUrl.get(key) ?? [];
  row.push(Object.fromEntries(Object.entries(lhr.categories).map(([k, v]) => [k, v.score])));
  byUrl.set(key, row);
}
const median = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
const cats = ["performance", "accessibility", "best-practices", "seo"];
let out = `### Lighthouse ${version} (${label}, median of runs)\n\n| URL | perf | a11y | best-practices | seo |\n|---|---|---|---|---|\n`;
for (const [url, rows] of byUrl) {
  out += `| ${url} | ${cats.map((c) => median(rows.map((r) => r[c]))).join(" | ")} |\n`;
}
console.log(out);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, out + "\n");
