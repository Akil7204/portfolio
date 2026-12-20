// Runs after `next build`. The site renders fully on the server and every
// interaction lives in one small inline script (lib/enhance.ts), so the React
// runtime isn't needed in the browser. Hydrating on top of that script would
// make React throw the page away and rebuild it, which drops the script's
// click handlers and the live clock. This removes the runtime from the
// exported HTML so the page stays exactly as built.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = new URL("../out/", import.meta.url).pathname;
const keep = new Set(["js-flag", "enhance"]);

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return name === "_next" ? [] : htmlFiles(p);
    return name.endsWith(".html") ? [p] : [];
  });
}

let total = 0;
for (const file of htmlFiles(outDir)) {
  let html = readFileSync(file, "utf8");
  html = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/g, (tag, attrs) => {
    const id = /\bid="([^"]+)"/.exec(attrs)?.[1];
    if (id && keep.has(id)) return tag;
    total++;
    return "";
  });
  html = html.replace(/<link\b[^>]*\bas="script"[^>]*\/?>/g, "");
  writeFileSync(file, html);
}
console.log(`static-only: removed ${total} runtime scripts`);
