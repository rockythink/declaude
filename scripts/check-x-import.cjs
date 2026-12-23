// Standalone contract test: in-memory database and synthetic oEmbed responses only.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const { PGlite } = require("@electric-sql/pglite");

function load(filename, modules, fetch) {
  const compiled = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const exports = {};
  const localRequire = (name) => {
    assert.ok(Object.hasOwn(modules, name), name);
    return modules[name];
  };
  new Function("exports", "require", "fetch", "process", compiled.outputText)(
    exports, localRequire, fetch, { env: { X_IMPORT_TOKEN: "test-only" } });
  return exports;
}

async function main() {
  const pg = new PGlite();
  const sql = async (s, args) => (await pg.query(s, args)).rows;
  const db = { sql, sqlOne: async (...args) => (await sql(...args))[0] };
  try {
    await pg.exec(fs.readFileSync("migrations/009_x_index.sql", "utf8"));
    await pg.exec(fs.readFileSync("migrations/010_x_retry.sql","utf8"));
    let body = 'Refund <a href="https://x.com/hashtag/DeClaude">#DeClaude</a>';
    let code = 200;
    const mock = async (input) => {
      const url = new URL(input);
      assert.equal(url.origin, "https://publish.x.com");
      const id = url.searchParams.get("url").split("/").pop();
      return Response.json({ url: "https://x.com/example/status/" + id, html: '<blockquote><p lang="en">' + body + '</p> #DeClaude</blockquote>' }, {status:code});
    };
    const index = load("src/lib/x-index.ts", { "server-only": {}, "./db": db }, mock);
    const http = load("src/lib/http.ts", {});
    const route = load("src/app/api/x/import/route.ts", {
      "@/lib/x-index": index, "@/lib/http": http, "node:crypto": require("node:crypto"),
      "@/lib/rate-limit": {clientIp: () => "local", consumeRateLimit: async () => ({ok:true})},
    });
    const get = load("src/app/api/x/posts/route.ts", {"@/lib/db":db});
    const read = async () => (await (await get.GET(new Request("https://example.org/api/x/posts?topic=refund"))).json()).posts;
    const post = (data, auth) => route.POST(new Request("https://example.org/api/x/import", {
      method: "POST", headers: {"content-type":"application/json", ...(auth ? {authorization:"Bearer " + auth} : {})},
      body: JSON.stringify(data),
    }));
    const link = "https://x.com/test/status/2134328152948084901?s=20";
    const batch = {urls: [link, link.replace("x.com","twitter.com"), "https://example.org/bad"]};
    assert.equal((await post(batch)).status, 400);
    assert.equal((await post(batch, "bad")).status, 401);
    const result = await (await post(batch,"test-only")).json();
    assert.deepEqual(result.results.map(i=>i.status), ["indexed","duplicate","invalid_url"]);
    const submit = async () => (await (await post({urls:[link]})).json()).results[0].status;
    assert.equal(await submit(), "indexed");
    assert.equal((await read()).length, 1);
    assert.equal((await read())[0].handle, "example");
    await sql("update x_index set checked_at=now()-interval '25 hours'");
    assert.equal((await read()).length, 0);
    assert.equal((await (await post({refresh:true})).json()).results[0].status, "indexed");
    code = 429;
    assert.equal(await submit(), "retry");
    assert.equal((await read()).length, 1);
    code = 404;
    assert.equal(await submit(), "unavailable");
    assert.equal((await read()).length, 0);
    code = 200;
    body = '<a href="#DeClaude">#DeClaudeExtra</a>';
    assert.equal(await submit(), "missing_tag");
    body = "退款 #deCLAUDE";
    assert.equal(await submit(), "indexed");
    await sql("update x_index set hidden=true");
    assert.equal(await submit(), "skipped");
    assert.equal((await read()).length, 0);
    console.log("X import contract passed");
  } finally { await pg.close(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
