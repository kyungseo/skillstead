// to-pptx.test.mjs — what ends up on the slide, read back from the written file.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateRawSync } from "node:zlib";
import { fontFor, zip } from "./to-pptx.mjs";
import { resolveBrowser } from "./render.mjs";

const here = dirname(fileURLToPath(import.meta.url)), skip = resolveBrowser() ? false : "no browser", dir = mkdtempSync(join(tmpdir(), "svg-infographic-pptx-"));
const wrap = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" width="600" height="300" role="img" font-family="Pretendard, sans-serif"><title>Order &amp; pay</title><desc>How an order moves</desc><defs><marker id="m" viewBox="0 0 10 10" refX="0" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10Z"/></marker><symbol id="s" viewBox="0 0 10 10"><path d="M0 0H10V10H0Z"/></symbol></defs>${body}</svg>`;
function parts(file) { // name → text, from the central directory
  const b = readFileSync(file), out = {}; let at = b.readUInt32LE(b.length - 6);
  for (let n = b.readUInt16LE(b.length - 12); n; n--) {
    const len = b.readUInt32LE(at + 20), name = b.toString("utf8", at + 46, at + 46 + b.readUInt16LE(at + 28)), from = b.readUInt32LE(at + 42), data = from + 30 + b.readUInt16LE(from + 26);
    out[name] = inflateRawSync(b.subarray(data, data + len)).toString("utf8"); at += 46 + b.readUInt16LE(at + 28);
  }
  return out;
}
const convert = (name, body, ...args) => {
  const svg = join(dir, `${name}.svg`), out = join(dir, `${name}.pptx`); writeFileSync(svg, wrap(body));
  const r = spawnSync(process.execPath, [join(here, "to-pptx.mjs"), svg, "--out", out, ...args], { encoding: "utf8" });
  return { ...r, out, slide: existsSync(out) ? parts(out)["ppt/slides/slide1.xml"] : null };
};
const words = (x) => [...x.matchAll(/<a:t>([^<]*)<\/a:t>/g)].map((m) => m[1]);
const count = (x, re) => (x.match(re) ?? []).length;

test("boxes, arrows and text become shapes in one named group", { skip }, () => {
  const r = convert("basic", `<rect width="600" height="300" fill="#F7F7F5"/><rect x="40" y="100" width="180" height="80" rx="12" fill="#FFFFFF" stroke="#DEE0E2"/><text x="130" y="146" text-anchor="middle" font-size="20" font-weight="700" fill="#252B35">Order</text><path d="M230 140H360" fill="none" stroke="#5B7186" stroke-width="2.5" marker-end="url(#m)"/>`, "--width", "600");
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.slide, /name="Order &amp; pay" descr="How an order moves"/);
  assert.match(r.slide, /<p:bg><p:bgPr><a:solidFill><a:srgbClr val="F7F7F5">/); // the page color, not a shape in the way
  assert.equal(count(r.slide, /prst="roundRect"/g), 1);
  assert.match(r.slide, /name="Arrow".*<a:tailEnd type="triangle"/);
  assert.match(r.slide, /sz="2000" b="1"/);
  assert.match(r.slide, /<a:ext cx="1778000" cy="0"\/>/); // 230 to 370: the head reached 10 past the end of the line
  assert.deepEqual(words(r.slide), ["Order"]);
});
test("styles, transforms and reused symbols are resolved", { skip }, () => {
  const r = convert("resolved", `<style>.k{fill:#E7F5ED;stroke:none}</style><g transform="translate(100 50) scale(2)"><rect class="k" x="10" y="10" width="50" height="20"/></g><use href="#s" x="300" y="100" width="40" height="40" fill="#AD7227"/>`, "--width", "600");
  assert.equal(r.status, 0, r.stderr);
  const pt = (n) => n * 12700, top = 120; // the 300 high figure is centered on the 540 high slide
  assert.ok(r.slide.includes(`<a:off x="${pt(180 + 120)}" y="${pt(top + 70)}"/><a:ext cx="${pt(100)}" cy="${pt(40)}"/>`), r.slide);
  assert.ok(r.slide.includes(`<a:off x="${pt(180 + 300)}" y="${pt(top + 100)}"/><a:ext cx="${pt(40)}" cy="${pt(40)}"/>`));
  assert.equal(count(r.slide, /val="E7F5ED"/g), 1); assert.equal(count(r.slide, /val="AD7227"/g), 1);
});
test("lines of one text stay together and columns do not", { skip }, () => {
  const r = convert("lines", `<text x="40" y="60" font-size="18"><tspan x="40">first line</tspan><tspan x="40" dy="26">second <tspan font-weight="700">line</tspan></tspan></text><text y="200" font-size="18"><tspan x="40">left</tspan><tspan x="300">right</tspan></text>`);
  assert.equal(count(r.slide, /txBox="1"/g), 3); assert.equal(count(r.slide, /<a:p>/g), 4);
  assert.deepEqual(words(r.slide), ["first line", "second ", "line", "left", "right"]);
});
test("the width sets the text size too", { skip }, () => {
  const body = `<text x="40" y="60" font-size="20">text</text>`;
  assert.match(convert("full", body, "--width", "600").slide, /sz="2000"/);
  const half = convert("half", body, "--width", "300");
  assert.match(half.slide, /sz="1000"/); assert.match(convert("small", body, "--width", "150").stdout, /smallest text is 5\.0 pt/);
});
test("a width the slide has no room for is refused, with the largest that fits", { skip }, () => {
  const r = convert("wide", `<text x="40" y="60">a</text>`, "--width", "1000");
  assert.equal(r.status, 1); assert.equal(r.slide, null); assert.match(r.stderr, /500 pt high.*Use --width 960 or less/);
  assert.equal(convert("over", `<text x="40" y="60">a</text>`, "--width", "960.4").status, 1);
});
test("a light page is only the slide background, a dark one is also copied with the group", { skip }, () => {
  const page = (hex) => convert(`page${hex}`, `<rect width="600" height="300" fill="#${hex}"/><text x="40" y="60">a</text>`).slide;
  assert.equal(count(page("F7F7F5"), /val="F7F7F5"/g), 1); assert.equal(count(page("193C5A"), /val="193C5A"/g), 2);
});
test("an arrowhead keeps its proportions, and one that cannot be kept is named", { skip }, () => {
  const marker = `<marker id="l" refX="12" refY="3" markerWidth="12" markerHeight="6" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L12 3L0 6Z"/></marker>`;
  assert.match(convert("head", `${marker}<path d="M20 20H200" stroke="#000" stroke-width="2.5" marker-end="url(#l)"/>`).slide, /<a:tailEnd type="triangle" w="sm" len="lg"\/>/);
  assert.match(convert("closed", `<path id="ring" d="M20 20H200V90Z" fill="none" stroke="#000" marker-end="url(#m)"/>`).stdout, /left out <path> #ring: the arrowhead at its end/);
});
test("the strokes of an icon are one shape, separate lines are not", { skip }, () => {
  const r = convert("icon", `<g fill="none" stroke="#2E6DA4"><path d="M10 10h20"/><path d="M20 10v20"/></g><g stroke="#DEE0E2"><path d="M100 50h30"/><path d="M200 50h30"/></g>`);
  assert.equal(count(r.slide, /name="Icon"/g), 1); assert.equal(count(r.slide, /name="Line"/g), 2);
});
test("a font the browser here cannot measure is named", { skip }, () => {
  assert.match(convert("absent", `<text x="40" y="60">a</text>`, "--font", "No Such Font 7").stdout, /could not measure here: No Such Font 7/);
});
test("a long Korean figure keeps every character", { skip }, () => {
  const line = "\uac80\ud1a0\ud55c \ud310\ub9cc \uc6d0\ub798 \ud504\ub85c\uc81d\ud2b8\uc5d0 \ubc18\uc601\ud569\ub2c8\ub2e4", body = Array.from({ length: 700 }, (_, i) => `<text x="10" y="${10 + i * 0.4}" font-size="12">${line} ${i}</text>`).join("");
  const r = convert("long", body); assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(words(r.slide), Array.from({ length: 700 }, (_, i) => `${line} ${i}`));
});
test("what cannot stay editable is named, and no file is written", { skip }, () => {
  const r = convert("stop", `<linearGradient id="g"><stop stop-color="#000"/></linearGradient><rect x="10" y="10" width="50" height="50" fill="url(#g)"/><image href="data:," width="10" height="10"/><text x="10" y="90">still here</text>`);
  assert.equal(r.status, 4); assert.equal(r.slide, null);
  assert.match(r.stderr, /<rect> is painted with #g/); assert.match(r.stderr, /<image> has no editable counterpart/);
});
test("a font both systems have replaces a monospace font only one has", () => {
  assert.equal(fontFor("ui-monospace, Menlo, Consolas, monospace"), "Consolas");
  assert.equal(fontFor("D2Coding, monospace"), "D2Coding");
  assert.equal(fontFor("'Hand', Pretendard, sans-serif", { faces: ["Hand"] }), "Pretendard");
  assert.equal(fontFor("Pretendard, sans-serif", { font: "Malgun Gothic" }), "Malgun Gothic");
  assert.equal(fontFor("Consolas, monospace", { font: "Malgun Gothic" }), "Consolas");
});
test("usage errors and the archive itself", () => {
  const run = (...a) => spawnSync(process.execPath, [join(here, "to-pptx.mjs"), ...a], { encoding: "utf8" }).status;
  assert.equal(run(), 1); assert.equal(run("a.svg", "--width", "wide"), 1); assert.equal(run("a.svg", "--bad"), 1); assert.equal(run("no-such.svg"), 1);
  const f = join(dir, "z.zip"); writeFileSync(f, zip([["a.txt", "\uac00\ub098\ub2e4"], ["b/c.txt", "x"]]));
  assert.deepEqual(parts(f), { "a.txt": "\uac00\ub098\ub2e4", "b/c.txt": "x" });
});
