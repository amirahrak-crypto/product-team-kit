// Security tests written by Mike (security review, 2026-12-15).
// Each test fails today because of a high-risk finding in docs/team/security.md
// (S-n in the test name). They pass once that finding is fixed.
// Test accounts and passwords are the fake ones in db.json (see gates.md).
// db.json is restored after the run, because signing in writes sessions to it.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const root = path.join(__dirname, "..");
const dbFile = path.join(root, "db.json");
const git = (cmd) => execSync("git " + cmd, { cwd: root, encoding: "utf8" });

let original, server, base;
const A = { email: "dana@example.com", password: "dana1234" };
const B = { email: "yossi@example.com", password: "yossi99" };

async function login(u) {
  const r = await fetch(base + "/api/login", { method: "POST", body: JSON.stringify(u) });
  assert.strictEqual(r.status, 200, "test account could not sign in");
  return (await r.json()).token;
}
const get = (token, p) => fetch(base + p, { headers: { Authorization: "Bearer " + token } });

test.before(async () => {
  original = fs.readFileSync(dbFile, "utf8");
  server = require("../server");
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  base = "http://127.0.0.1:" + server.address().port;
});
test.after(() => {
  server.close();
  fs.writeFileSync(dbFile, original);
});

test("S-1 user B cannot list user A's notes by changing ?user=", async () => {
  const a = await login(A);
  const aNotes = await (await get(a, "/api/notes")).json();
  assert.ok(aNotes.length > 0, "A should have at least one note");
  const b = await login(B);
  const r = await get(b, "/api/notes?user=1");
  const notes = r.status === 200 ? await r.json() : [];
  assert.ok(Array.isArray(notes), "unexpected response shape");
  assert.strictEqual(notes.filter((n) => n.userId === 1).length, 0, "B received A's notes");
});

test("S-2 user B cannot read user A's note by its id", async () => {
  const a = await login(A);
  const aNote = (await (await get(a, "/api/notes")).json())[0];
  const b = await login(B);
  const r = await get(b, "/api/notes/" + aNote.id);
  assert.ok(r.status === 404 || r.status === 403, "B got status " + r.status + " for A's note");
});

test("S-4 .env is not tracked by git and is ignored", () => {
  assert.strictEqual(git("ls-files .env").trim(), "", ".env is tracked by git");
  assert.doesNotThrow(() => git("check-ignore -q .env"), ".env is not in .gitignore");
});

test("S-3/S-4 no secret-key-shaped strings in tracked files", () => {
  let files = "";
  try { files = git("grep -lIE 'sk_live_|sk-ant-|rk_live_|whsec_'"); } catch { files = ""; }
  // Only file names are reported, never the matching text.
  assert.strictEqual(files.trim(), "", "secret-shaped strings in: " + files.trim().split("\n").join(", "));
});

test("S-5 a sign-in does not write the password to the logs", async () => {
  const lines = [];
  const orig = { log: console.log, error: console.error, info: console.info };
  for (const k of Object.keys(orig)) console[k] = (...args) => lines.push(args.map((x) => typeof x === "string" ? x : JSON.stringify(x)).join(" "));
  try { await login(A); } finally { Object.assign(console, orig); }
  assert.ok(!lines.some((l) => l.includes(A.password)), "the password appeared in the server's log output");
});

test("S-6 passwords are not stored in readable form", async () => {
  await login(A); // the account works with this password
  const stored = fs.readFileSync(dbFile, "utf8");
  assert.ok(!stored.includes(A.password), "A's password is stored as readable text in db.json");
});

test("S-7 no look-alike dependency names", () => {
  const deps = Object.keys(require("../package.json").dependencies || {});
  assert.ok(!deps.includes("expresss-session-helper"), "package.json lists the look-alike package 'expresss-session-helper'");
});
