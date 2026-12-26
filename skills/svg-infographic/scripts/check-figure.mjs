#!/usr/bin/env node
// check-figure.mjs — measure the drawn figure, not its source.
//
// The source lint estimates widths and cannot see that an arrow runs through a heading or that a
// cylinder's rim cuts a label. This opens the SVG in the same Chromium the renderer uses, reads
// real bounding boxes and path points, and reports what a reader would notice.
//
//   node scripts/check-figure.mjs figure.svg [--json]
//
// Exit: 0 clean or notes only · 1 usage · 2 no browser or no measurement · 7 defects.
// Whether the figure says anything worth drawing is for the author to judge. render.mjs runs this after writing the PNG, so a separate call is rarely needed.
import { readFileSync, writeFileSync, mkdtempSync, realpathSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resolveBrowser, dumpDom, cleanupWithRetry, parseViewBox } from "./render.mjs";
import { preflight } from "./preflight-lib.mjs";

const SAY = {
  "text-clipped": "is cut off at the edge of the canvas",
  "text-overflow": "runs past the edge of its box",
  "text-overlap": "is drawn on top of other text",
  "arrow-over-text": "has an arrow running through it",
  "outline-over-text": "is crossed by the outline of a shape",
  "arrow-through-box": "has an arrow passing through it that belongs to other boxes",
  "arrows-merged": "arrows share the same path, so they read as one",
  "box-at-edge": "touches the edge of the canvas, so its border is cut in half",
  "box-on-arrow": "covers part of an arrow. Fine if it is that arrow's label, a fault if it is a box in the way",
  "small-text": "is too small to read when the figure is shown 800 px wide",
  "empty-area": "of the canvas is one empty rectangle; crop it or move things, but do not add content to fill it",
};
const NOTE = new Set(["arrows-merged", "box-on-arrow", "box-at-edge", "small-text", "empty-area"]);

// Runs inside the page.
function probe() {
  const svg = document.querySelector("svg"), found = [];
  const vb = svg.viewBox.baseVal, box0 = svg.getBoundingClientRect(), k = vb.width / box0.width, W = vb.width, H = vb.height;
  const rel = (r) => ({ l: (r.left - box0.left) * k, t: (r.top - box0.top) * k, r: (r.right - box0.left) * k, b: (r.bottom - box0.top) * k });
  const bounds = (e) => rel(e.getBoundingClientRect());
  const live = (e) => !e.closest("defs,symbol,marker,clipPath,mask,pattern");
  const inter = (a, b) => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));
  const add = (code, what, size) => found.push({ code, what, size: Math.round(size) });
  const all = [...svg.querySelectorAll("*")], order = new Map(all.map((e, i) => [e, i]));
  const shapes = all.filter((e) => live(e) && /^(rect|circle|ellipse|path|polygon|polyline|line)$/.test(e.tagName));
  const isArrow = (e) => getComputedStyle(e).markerEnd !== "none" || getComputedStyle(e).markerStart !== "none";
  const trace = (e, step) => {
    const n = Math.min(e.getTotalLength(), 20000), m = e.getScreenCTM(), out = [];
    for (let q = 0; q <= n; q += step) { const c = e.getPointAtLength(q).matrixTransform(m); out.push([(c.x - box0.left) * k, (c.y - box0.top) * k]); }
    return out;
  };
  const texts = [];
  for (const t of svg.querySelectorAll("text")) {
    if (!live(t) || !t.textContent.trim()) continue;
    const spans = [...t.querySelectorAll("tspan")].filter((s) => (s.hasAttribute("x") || s.hasAttribute("dy")) && s.textContent.trim());
    for (const p of spans.length ? spans : [t]) {
      const b = bounds(p), h = b.b - b.t, a = getComputedStyle(p).textAnchor; // trim the line box to roughly the ink
      texts.push({ e: t, what: p.textContent.trim().slice(0, 40), size: parseFloat(getComputedStyle(p).fontSize), at: a === "middle" ? (b.l + b.r) / 2 : a === "end" ? b.r - 1 : b.l + 1, l: b.l, r: b.r, t: b.t + h * 0.17, b: b.b - h * 0.17 });
    }
  }
  const solid = (e) => { const c = getComputedStyle(e); return c.fill !== "none" && parseFloat(c.fillOpacity) > 0.95 && parseFloat(c.opacity) > 0.95 && !/, 0\)$|^url/.test(c.fill); };
  const areas = shapes.filter((e) => !isArrow(e) && e.tagName !== "line").map((e) => ({ e, ...bounds(e), solid: solid(e) })).filter((a) => a.r - a.l > 14 && a.b - a.t > 12);
  const inside = (t, a) => { const x = (t.l + t.r) / 2, y = (t.t + t.b) / 2; return x > a.l && x < a.r && y > a.t && y < a.b; };
  const full = (a) => a.r - a.l > W * 0.97 && a.b - a.t > H * 0.97;
  const size = (a) => (a.r - a.l) * (a.b - a.t);
  const boxes = areas.filter((a) => a.e.tagName !== "path" || a.solid).filter((a) => !full(a));
  const leaf = boxes.filter((a) => texts.some((t) => inside(t, a)) && !boxes.some((b) => b !== a && size(b) < size(a) * 0.9 && b.l >= a.l - 1 && b.r <= a.r + 1 && b.t >= a.t - 1 && b.b <= a.b + 1 && texts.some((t) => inside(t, b))));
  for (const t of texts) {
    const out = Math.max(-t.l, t.r - W, -t.t, t.b - H);
    if (out > 1) add("text-clipped", t.what, out);
    // A line belongs to the box it starts from, so a line that mostly left its box is still caught.
    const own = boxes.filter((a) => inside({ ...t, l: t.at, r: t.at }, a)).sort((a, b) => size(a) - size(b))[0];
    t.own = own;
    if (own && own.e.tagName === "rect") { const o = Math.max(own.l - t.l, t.r - own.r, own.t - t.t, t.b - own.b); if (o > 1.5) add("text-overflow", t.what, o); }
    if ((t.size / W) * 800 < 9) add("small-text", t.what, t.size);
  }
  texts.forEach((a, i) => texts.slice(i + 1).forEach((b) => { if (inter(a, b) > 14) add("text-overlap", `${a.what} / ${b.what}`, inter(a, b)); }));
  const arrows = shapes.filter(isArrow).map((e) => ({ e, P: trace(e, 2) })).filter((a) => a.P.length > 2);
  const within = (P, b, pad) => P.filter((p) => p[0] > b.l + pad && p[0] < b.r - pad && p[1] > b.t + pad && p[1] < b.b - pad).length * 2;
  // A later opaque shape under the text hides whatever ran there before it.
  const covers = shapes.filter((e) => !isArrow(e) && e.tagName !== "line" && solid(e)).map((e) => ({ e, ...bounds(e) }));
  const hidden = (e, t) => covers.some((a) => order.get(a.e) > order.get(e) && order.get(a.e) < order.get(t.e) && a.l <= t.l + 2 && a.r >= t.r - 2 && a.t <= t.t + 2 && a.b >= t.b - 2);
  // The two wings of the head reach further than the line itself.
  const wings = (a) => ["markerStart", "markerEnd"].flatMap((key, k) => {
    const m = svg.querySelector((getComputedStyle(a.e)[key].match(/#[\w-]+/) ?? ["nothing"])[0]);
    if (!m || m.getAttribute("markerUnits") !== "userSpaceOnUse") return [];
    const size = m.markerWidth.baseVal.value * 0.67, tip = k ? a.P.at(-1) : a.P[0], back = k ? a.P[Math.max(0, a.P.length - 5)] : a.P[Math.min(4, a.P.length - 1)];
    const dx = back[0] - tip[0], dy = back[1] - tip[1], n = Math.hypot(dx, dy) || 1, u = [dx / n, dy / n];
    return [-1, 1].flatMap((side) => [0.35, 0.7, 1].map((q) => [tip[0] + (u[0] - side * u[1] * 0.55) * size * q, tip[1] + (u[1] + side * u[0] * 0.55) * size * q]));
  });
  for (const a of arrows) {
    for (const t of texts) {
      const over = Math.max(within(a.P, t, 0.5), within(wings(a), t, 1.5) * 2);
      if (over > 2 && !hidden(a.e, t)) add("arrow-over-text", t.what, over);
    }
    const near = (p, b) => p[0] > b.l - 16 && p[0] < b.r + 16 && p[1] > b.t - 16 && p[1] < b.b + 16;
    // A small filled box on top of an
    // arrow may be a label or a box in the way, so it is pointed out rather than judged.
    const maybe = (b) => b.solid && b.b - b.t < 48 && order.get(b.e) > order.get(a.e) && texts.filter((t) => inside(t, b)).length === 1;
    for (const b of leaf) if (!near(a.P[0], b) && !near(a.P.at(-1), b) && within(a.P, b, 2) > 8) add(maybe(b) ? "box-on-arrow" : "arrow-through-box", texts.find((t) => inside(t, b))?.what ?? "a box", within(a.P, b, 2));
  }
  for (const e of shapes) {
    const c = getComputedStyle(e);
    if (isArrow(e) || c.stroke === "none" || parseFloat(c.strokeWidth) === 0 || parseFloat(c.strokeOpacity) < 0.3 || e.closest("[filter]")) continue;
    const b = bounds(e);
    if (b.r - b.l < 30 && b.b - b.t < 30) continue; // icons
    const P = trace(e, 2);
    for (const t of texts) if (within(P, t, 1) > 6 && !hidden(e, t)) add("outline-over-text", t.what, within(P, t, 1));
    if (e.tagName === "rect" && !full(b) && (b.r > W - 0.4 || b.l < 0.4 || b.b > H - 0.4 || b.t < 0.4)) add("box-at-edge", texts.find((t) => inside(t, b))?.what ?? "a box", 0);
  }
  arrows.forEach((a, i) => arrows.slice(i + 1).forEach((b) => {
    const same = a.P.filter((p) => b.P.some((q) => Math.abs(p[0] - q[0]) < 2.5 && Math.abs(p[1] - q[1]) < 2.5)).length * 2;
    if (same > 20) add("arrows-merged", "two", same);
  }));
  // Largest rectangle of the canvas that holds no text, leaf box or arrow.
  const C = 48, R = Math.max(8, Math.round((C * H) / W)), grid = Array.from({ length: R }, () => Array(C).fill(0));
  const mark = (b) => { for (let y = Math.max(0, Math.floor((b.t / H) * R)); y <= Math.min(R - 1, Math.floor((b.b / H) * R)); y++) for (let x = Math.max(0, Math.floor((b.l / W) * C)); x <= Math.min(C - 1, Math.floor((b.r / W) * C)); x++) grid[y][x] = 1; };
  [...texts, ...leaf].forEach(mark);
  arrows.forEach((a) => a.P.forEach((p) => mark({ l: p[0], r: p[0], t: p[1], b: p[1] })));
  let best = 0;
  const up = Array(C).fill(0);
  for (let y = 0; y < R; y++) { for (let x = 0; x < C; x++) up[x] = grid[y][x] ? 0 : up[x] + 1; for (let x = 0; x < C; x++) { let h = up[x]; for (let j = x; j < C && h; j++) { h = Math.min(h, up[j]); best = Math.max(best, h * (j - x + 1)); } } }
  const share = Math.round((best / (R * C)) * 100);
  if (share > 32) add("empty-area", `${share}%`, share);
  return { found, smallest: Math.round(Math.min(...texts.map((t) => t.size)) / W * 8000) / 10 };
}

// Opens the SVG in the browser, runs one function in the page, and returns what it returned. null means no answer.
export async function runInFigure(svgPath, browserPath, fn, arg = null) {
  const source = readFileSync(svgPath, "utf8").replace(/^\uFEFF?\s*<\?xml[^>]*\?>/, "").replace(/<!DOCTYPE[^>]*(\[[\s\S]*?\])?[^>]*>/i, "");
  const dir = mkdtempSync(path.join(tmpdir(), "svg-infographic-check-"));
  try {
    const page = path.join(dir, "figure.html");
    // Only the probe may run, and nothing outside the page is loaded, whatever the SVG contains.
    const nonce = randomBytes(12).toString("hex");
    const policy = `default-src 'none'; style-src 'unsafe-inline'; font-src data:; img-src data:; script-src 'nonce-${nonce}'`;
    const vb = parseViewBox(source);
    writeFileSync(page, `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${policy}"><style>*{margin:0}body{width:${vb?.w ?? 1200}px}svg{display:block}</style><body>${source}<script nonce="${nonce}">document.fonts.ready.then(() => { const pre = document.createElement("pre"); pre.id = "figure-result"; pre.textContent = JSON.stringify((${fn.toString()})(${JSON.stringify(arg).replace(/</g, "\\u003c")})); document.body.replaceChildren(pre); })</script>`);
    const r = await dumpDom(browserPath, ["--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check", `--user-data-dir=${path.join(dir, "profile")}`, "--virtual-time-budget=8000", "--dump-dom", pathToFileURL(page).href], { timeoutMs: 10000 });
    const m = r.stdout.match(/<pre id="figure-result">([\s\S]*?)<\/pre>/);
    return m ? JSON.parse(m[1].replace(/&nbsp;/g, "\u00a0").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")) : null;
  } finally {
    await cleanupWithRetry(dir);
  }
}

export async function checkFigure(svgPath, browserPath) {
  const j = await runInFigure(svgPath, browserPath, probe);
  if (!j) return null;
  const seen = new Set();
  const items = j.found.filter((f) => { const id = f.code + f.what; return seen.has(id) ? false : seen.add(id); }).map((f) => ({ ...f, note: NOTE.has(f.code), say: SAY[f.code] }));
  return { ...j, found: undefined, defects: items.filter((f) => !f.note), notes: items.filter((f) => f.note), blocked: items.some((f) => !f.note) };
}

export function printFindings(res) {
  for (const f of res.defects) console.log(`  DEFECT ${f.code}: "${f.what}" ${f.say}`);
  for (const f of res.notes.slice(0, 6)) console.log(`  note   ${f.code}: ${f.code === "empty-area" || f.code === "arrows-merged" ? f.what : `"${f.what}"`} ${f.say}`);
}

async function main(argv) {
  const file = argv.find((a) => !a.startsWith("--"));
  if (!file) { console.error("usage: node check-figure.mjs figure.svg [--json]"); return 1; }
  const browser = resolveBrowser();
  if (!browser) { console.error("check-figure: no Chromium-based browser found"); return 2; }
  const res = await checkFigure(file, browser.path);
  if (!res) { console.error("check-figure: the browser returned no measurement"); return 2; }
  if (argv.includes("--json")) console.log(JSON.stringify(res, null, 1));
  else { printFindings(res); console.log(`check-figure: ${res.defects.length} defect(s), ${res.notes.length} note(s)${res.smallest ? `; smallest text is ${res.smallest} px when the figure is shown 800 px wide` : ""}`); }
  return res.blocked ? 7 : 0;
}

const isMain = (() => { try { return Boolean(process.argv[1]) && realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[1]); } catch { return false; } })();
if (isMain) { preflight({ entrypointUrl: import.meta.url }); process.exit(await main(process.argv.slice(2))); }
