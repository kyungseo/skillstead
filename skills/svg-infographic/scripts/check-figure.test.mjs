// check-figure.test.mjs — what a reader would see wrong, measured in the browser.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { checkFigure } from "./check-figure.mjs";
import { resolveBrowser } from "./render.mjs";

const here = dirname(fileURLToPath(import.meta.url)), browser = resolveBrowser(), skip = browser ? false : "no browser";
const dir = mkdtempSync(join(tmpdir(), "svg-infographic-figure-"));
const wrap = (body, root = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" width="600" height="300" role="img" font-family="sans-serif"${root}><title>t</title><desc>d</desc><defs><marker id="m" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="#333"/></marker></defs>${body}</svg>`;
const check = async (name, body, root) => { const file = join(dir, `${name}.svg`); writeFileSync(file, wrap(body, root)); return checkFigure(file, browser.path); };
const box = (x, y, w, h, t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#EEE" stroke="#333"/><text x="${x + w / 2}" y="${y + h / 2}" text-anchor="middle" dominant-baseline="central" font-size="18">${t}</text>`;
const arrow = (d) => `<path d="${d}" fill="none" stroke="#333" stroke-width="2" marker-end="url(#m)"/>`;
const codes = (r) => r.defects.map((d) => d.code);

test("a tidy figure has no defects", { skip }, async () => {
  const r = await check("clean", box(40, 100, 180, 80, "First") + box(380, 100, 180, 80, "Second") + arrow("M228 140H370"));
  assert.deepEqual(codes(r), []);
});
test("text past its box, past the canvas and over other text", { skip }, async () => {
  assert.ok(codes(await check("over", box(40, 100, 80, 60, "far too long for this box"))).includes("text-overflow"));
  assert.ok(codes(await check("left", `<rect x="60" y="100" width="200" height="60" fill="#EEE"/><text x="210" y="136" font-size="18">starts inside, ends far outside</text>`)).includes("text-overflow"));
  assert.ok(codes(await check("chip", box(40, 100, 32, 16, "long label"))).includes("text-overflow"));
  assert.ok(codes(await check("clip", `<text x="560" y="100" font-size="18">cut off here</text>`)).includes("text-clipped"));
  assert.ok(codes(await check("pile", `<text x="60" y="100" font-size="18">one line</text><text x="70" y="104" font-size="18">another</text>`)).includes("text-overlap"));
});
test("an arrow through a label or through a box it does not serve", { skip }, async () => {
  assert.ok(codes(await check("cross", `<text x="200" y="146" font-size="18">heading</text>` + arrow("M40 140H500"))).includes("arrow-over-text"));
  assert.ok(codes(await check("through", box(230, 100, 140, 80, "Middle") + box(20, 100, 120, 80, "A") + box(460, 100, 120, 80, "B") + arrow("M146 120H450"))).includes("arrow-through-box"));
});
test("the head of an arrow counts, not only its line", { skip }, async () => {
  const near = await check("head", `<text x="470" y="152" font-size="16">close</text>` + arrow("M40 140H500").replace('stroke-width="2"', 'stroke-width="2"').replace("url(#m)", "url(#big)") + `<defs><marker id="big" markerUnits="userSpaceOnUse" markerWidth="36" markerHeight="36" refX="30" refY="18" orient="auto"><path d="M4 4L30 18L4 32" fill="none" stroke="#333"/></marker></defs>`);
  assert.ok(codes(near).includes("arrow-over-text"), JSON.stringify(near));
});
test("nothing inside the SVG can run or load while it is measured", { skip }, async () => {
  const r = await check("script", box(40, 100, 180, 80, "First") + `<script>document.querySelector("text").textContent = "far too long for any box in this figure at all"</script><image href="https://example.invalid/a.png" width="10" height="10" onerror="document.body.remove()"/>`);
  assert.deepEqual(codes(r), []);
});
test("a small filled box on an arrow is pointed out, not judged", { skip }, async () => {
  const r = await check("maybe", box(20, 100, 120, 80, "A") + box(460, 100, 120, 80, "B") + arrow("M146 140H450") + `<rect x="250" y="122" width="100" height="36" fill="#FFF" stroke="#333"/><text x="300" y="140" text-anchor="middle" dominant-baseline="central" font-size="18">node</text>`);
  assert.deepEqual(codes(r), []);
  assert.ok(r.notes.some((n) => n.code === "box-on-arrow"));
});
test("a shape drawn later hides what ran behind it", { skip }, async () => {
  const r = await check("behind", arrow("M40 140H500") + `<rect x="180" y="122" width="160" height="36" fill="#FFF"/><text x="260" y="140" text-anchor="middle" dominant-baseline="central" font-size="18">pill</text>`);
  assert.deepEqual(codes(r), []);
  const step = await check("step", `<path d="M94 40V260" stroke="#999" stroke-width="2"/><circle cx="94" cy="150" r="16" fill="#263"/><text x="94" y="156" text-anchor="middle" font-size="16" fill="#FFF">2</text>`);
  assert.deepEqual(codes(step), []);
});
test("--review stops a figure with defects; a plain export only reports them", { skip }, () => {
  const file = join(dir, "hand.svg");
  writeFileSync(file, wrap(`<text x="200" y="146" font-size="18">heading</text>` + arrow("M40 140H500")));
  const r = spawnSync(process.execPath, [join(here, "render.mjs"), file], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /DEFECT arrow-over-text/);
  const held = spawnSync(process.execPath, [join(here, "render.mjs"), file, "--review"], { encoding: "utf8" });
  assert.equal(held.status, 7, held.stdout + held.stderr);
  assert.match(held.stdout, /NOT FINISHED/);
  assert.ok(existsSync(join(dir, "hand.png")));
});
test("--review leaves text width to the browser but still refuses an oversized arrowhead", { skip }, () => {
  const run = (name, body) => { const file = join(dir, name); writeFileSync(file, wrap(body)); return spawnSync(process.execPath, [join(here, "render.mjs"), file, "--review"], { encoding: "utf8" }); };
  // The source lint does not read text-anchor from a parent group, so it takes this centred label for an overflow.
  const centred = run("centred.svg", `<rect x="180" y="100" width="240" height="60" fill="#EEE"/><g text-anchor="middle"><text x="300" y="136" font-size="18">a label centred by its group</text></g>`);
  assert.equal(centred.status, 0, centred.stdout + centred.stderr);
  assert.doesNotMatch(centred.stderr, /-TEXT/);
  const head = run("head.svg", `<defs><marker id="big" viewBox="0 0 10 10" markerWidth="12" markerHeight="12" refX="9" refY="5" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs><path d="M60 150H400" fill="none" stroke="#333" stroke-width="4" marker-end="url(#big)"/>`);
  assert.equal(head.status, 5, head.stdout + head.stderr);
});
test("a figure that could not be measured is never reported as checked", { skip: skip || (process.platform === "win32" && "shell stub") }, () => {
  // A browser that takes the picture but answers the measurement with nothing.
  const stub = join(dir, "chrome-stub"), file = join(dir, "blind.svg");
  writeFileSync(stub, `#!/bin/sh\nfor a in "$@"; do [ "$a" = "--dump-dom" ] && exit 0; done\nexec "${browser.path}" "$@"\n`, { mode: 0o755 });
  writeFileSync(file, wrap(box(40, 100, 180, 80, "First")));
  const r = spawnSync(process.execPath, [join(here, "render.mjs"), file, "--review"], { encoding: "utf8", env: { ...process.env, SVG_INFOGRAPHIC_BROWSER: stub } });
  assert.equal(r.status, 8, r.stdout + r.stderr);
  assert.match(r.stdout, /NOT CHECKED/);
  assert.ok(existsSync(join(dir, "blind.png")));
});
