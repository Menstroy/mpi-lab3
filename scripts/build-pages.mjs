import assert from "node:assert/strict";
import { copyFile, mkdir, writeFile } from "node:fs/promises";

const source = new URL("../web/", import.meta.url);
const dist = new URL("../dist/pages/", import.meta.url);

await mkdir(dist, { recursive: true });
for (const name of ["index.html", "style.css", "app.mjs", "duration.mjs"]) {
  await copyFile(new URL(name, source), new URL(name, dist));
}
await writeFile(new URL(".nojekyll", dist), "");

const { toSeconds } = await import(new URL("duration.mjs", dist).href);
assert.equal(toSeconds("02:15:30"), 8130);
console.log("Site assembled in dist/pages. Smoke test: 8130 s.");
