import assert from "node:assert/strict";

const base = new URL(process.argv[2] ?? "http://127.0.0.1:8080/");
async function check(path, status, immutable = false) {
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  const headers = response.headers;
  assert.equal(response.status, status, path);
  assert.equal(headers.get("x-content-type-options"), "nosniff");
  assert.equal(headers.get("x-frame-options"), "DENY");
  assert.equal(headers.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.match(headers.get("permissions-policy") ?? "", /camera=\(\)/);
  assert.doesNotMatch(headers.get("server") ?? "", /nginx\//i);
  assert.match(headers.get("cache-control") ?? "", immutable ? /immutable/ : /no-cache/);
  const csp = headers.get("content-security-policy") ?? "";
  assert.match(csp, /frame-ancestors 'none'/);
  if (!immutable) {
    assert.match(csp, /script-src 'self' 'sha256-/);
    assert.match(headers.get("content-type") ?? "", /^text\/html/);
  } else {
    assert.match(headers.get("content-type") ?? "", /javascript/);
  }
  const body = await response.text();
  if (path.endsWith("contact/")) {
    assert.doesNotMatch(body.split("<main>")[1].split("</main>")[0], /<form\b/i);
    assert.match(body, /mailto:info@efarda\.ir/);
  }
  console.log(status, path, "OK");
  return body;
}

const home = await check("/", 200);
for (const path of ["/en/", "/contact/", "/en/contact/", "/company-group/bamdad-roshan/"]) {
  await check(path, 200);
}
await check("/missing-security-check/", 404);
const asset = home.match(/<script[^>]+src="(\/_next\/static\/[^"]+\.js)"/)?.[1];
assert.ok(asset);
await check(asset, 200, true);
