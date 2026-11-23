// Crawls the running site from "/" and checks every internal link, anchor target and external link.
// Usage: node scripts/check-links.mjs [baseUrl]
const base = (process.argv[2] ?? "http://localhost:3200").replace(/\/$/, "");
const seen = new Map(); // path -> { status, html }
const queue = ["/"];
const external = new Set();
const anchors = []; // { from, path, id }
const problems = [];

const hrefs = (html) => [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, "&"));
const ids = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  const res = await fetch(base + path, { redirect: "manual" });
  const html = res.headers.get("content-type")?.includes("text/html") ? await res.text() : "";
  seen.set(path, { status: res.status, html });
  if (res.status >= 400) continue;
  for (const href of hrefs(html)) {
    if (href.startsWith("mailto:") || href.startsWith("tel:")) continue;
    if (/^https?:\/\//.test(href)) {
      external.add(href);
      continue;
    }
    const url = new URL(href, base + path);
    if (url.hash) anchors.push({ from: path, path: url.pathname, id: decodeURIComponent(url.hash.slice(1)) });
    if (!seen.has(url.pathname) && !queue.includes(url.pathname)) queue.push(url.pathname);
  }
}

for (const [path, { status }] of seen) if (status !== 200) problems.push(`${status} internal ${path}`);
for (const a of anchors) {
  const target = seen.get(a.path);
  if (target && !ids(target.html).has(a.id)) problems.push(`missing anchor #${a.id} on ${a.path} (linked from ${a.from})`);
}

const externalResults = [];
for (const href of external) {
  try {
    const res = await fetch(href, { method: "GET", redirect: "follow", signal: AbortSignal.timeout(15000) });
    externalResults.push({ href, status: res.status, final: res.url });
    if (res.status >= 400) problems.push(`${res.status} external ${href}`);
  } catch (e) {
    externalResults.push({ href, status: "error", final: String(e.cause?.code ?? e.message) });
    problems.push(`unreachable external ${href}`);
  }
}

console.log(`Internal pages crawled: ${seen.size}`);
console.log(`Anchor links checked: ${anchors.length}`);
console.table(externalResults);
if (problems.length) {
  console.log("Problems:\n" + problems.join("\n"));
  process.exit(1);
}
console.log("No broken links found.");
