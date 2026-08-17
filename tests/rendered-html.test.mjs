import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the NŌRRA fashion project", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>NŌRRA — Red Study<\/title>/i);
  assert.match(html, /NŌRRA/);
  assert.match(html, /RED STUDY/);
  assert.match(html, /ПОЛУЧИТЬ ПОЛНУЮ ПОДБОРКУ/);
  assert.match(html, /\/media\/red-closeup\.jpg/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("shares through an absolute Open Graph image", async () => {
  const response = await render();
  const html = await response.text();
  assert.match(html, /property="og:image" content="http:\/\/localhost(?::4197)?\/og\.png"/i);
  assert.match(html, /name="twitter:card" content="summary_large_image"/i);
});
