import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";

// Nginx resolves directory indexes and the custom 404 before sending headers.
const pages = readdirSync("out", { recursive: true }).filter(path => path.endsWith(".html"));
if (!pages.includes("index.html")) throw new Error("Missing static export");

console.log('map $uri $script_hashes {\n    default "";');
for (const path of pages.sort()) {
  if (!/^[\w./-]+$/.test(path)) throw new Error("Unsupported route: " + path);
  const html = readFileSync("out/" + path, "utf8");
  const hashes = new Set();
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (!body || /\ssrc\s*=/i.test(attrs)) continue;
    const digest = createHash("sha256").update(body.replace(/\r\n?/g, "\n")).digest("base64");
    hashes.add("'sha256-" + digest + "'");
  }
  console.log('    "/' + path + '" "' + [...hashes].join(" ") + '";');
}
console.log("}");
