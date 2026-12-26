#!/usr/bin/env node
// to-pptx.mjs — turn figures into PowerPoint shapes that can still be edited.
//
// A picture pasted into a deck cannot be corrected there. This opens each SVG in the same Chromium
// the renderer uses, reads the final position, size and paint of everything it draws, and writes one
// slide per figure: boxes stay boxes, arrows stay lines with heads, and each <text> is a text box.
//
//   node scripts/to-pptx.mjs figure.svg [more.svg ...] [--out figures.pptx] [--width 640] [--font "Malgun Gothic"]
//
// --width is the drawn width in points (a 16:9 slide is 960 wide). PowerPoint does not scale text when a
// group is resized, so set the final width here. Without it the figure fills the slide.
//
// Exit: 0 written · 1 usage, or a width the slide has no room for · 2 no browser or nothing measured ·
// 4 a figure uses something that has no editable counterpart. Only 0 writes a file; 4 names every such element.
import { existsSync, writeFileSync, realpathSync } from "node:fs";
import { deflateRawSync } from "node:zlib";
import { fileURLToPath } from "node:url";
import { resolveBrowser } from "./render.mjs";
import { runInFigure } from "./check-figure.mjs";
import { preflight } from "./preflight-lib.mjs";

const SLIDE = { w: 960, h: 540, margin: 24 };
const GENERIC = /^(sans-serif|serif|system-ui|ui-\S+|-apple-system|blinkmacsystemfont|cursive|fantasy|inherit|)$/i;
const isMono = (stack) => /mono|consolas|menlo|courier/i.test(stack);

// The font a run gets on the slide.
export function fontFor(stack, { font, faces = [] } = {}) {
  const names = stack.split(",").map((s) => s.replace(/["']/g, "").trim());
  // The monospace fonts of one system are missing on the other. Consolas comes with Office on both.
  if (isMono(stack)) return names.find((s) => !GENERIC.test(s) && !/^(monospace|menlo|monaco|sf ?mono.*|courier)$/i.test(s) && !faces.includes(s)) ?? "Consolas";
  return font ?? names.find((s) => !GENERIC.test(s) && !faces.includes(s)) ?? "Pretendard";
}

// Runs inside the page. Everything it returns is in viewBox units.
function read(font) {
  const svg = document.querySelector("svg"), stop = [], lost = [], absent = new Set(), items = [];
  const faces = [...document.styleSheets].flatMap((s) => [...s.cssRules]).filter((r) => r instanceof CSSFontFaceRule).map((r) => r.style.getPropertyValue("font-family").replace(/["']/g, "").trim());
  const say = (e) => `<${e.tagName}>${e.id ? ` #${e.id}` : ""}${e.textContent.trim() ? ` "${e.textContent.trim().replace(/\s+/g, " ").slice(0, 30)}"` : ""}`;
  const byRef = (s) => { const m = /#([^"')]+)/.exec(s ?? ""); return m && document.getElementById(decodeURIComponent(m[1])); };
  // <use> has no elements of its own to read, so it is replaced by what it shows.
  for (let n = 0, u; n < 3000 && (u = [...svg.querySelectorAll("use")].find((e) => !e.closest("defs,symbol,marker,pattern"))); n++) {
    const src = byRef(u.getAttribute("href") ?? u.getAttribute("xlink:href")), g = document.createElementNS(svg.namespaceURI, "g");
    if (!src) { stop.push(`${say(u)} points to nothing`); u.remove(); continue; }
    for (const a of u.attributes) if (!/^(id|x|y|width|height|href|xlink:href)$/.test(a.name)) g.setAttribute(a.name, a.value);
    const v = (k) => u[k].baseVal.value;
    g.setAttribute("transform", `${u.getAttribute("transform") ?? ""} translate(${v("x")} ${v("y")})`);
    let copy = src.cloneNode(true);
    if (src.tagName === "symbol") {
      const s = document.createElementNS(svg.namespaceURI, "svg");
      for (const a of src.attributes) s.setAttribute(a.name, a.value);
      for (const k of ["width", "height"]) s.setAttribute(k, u.getAttribute(k) ?? src.getAttribute(k) ?? "100%");
      s.setAttribute("overflow", "visible"); s.append(...copy.childNodes); copy = s;
    }
    copy.removeAttribute("id"); g.append(copy); u.replaceWith(g);
  }
  const back = svg.getScreenCTM().inverse();
  const pen = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  const color = (s, alpha) => {
    let m = /^rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)$/.exec(s);
    if (!m) { pen.clearRect(0, 0, 1, 1); pen.fillStyle = s; pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; m = [0, d[0], d[1], d[2], d[3] / 255]; }
    const a = (m[4] === undefined ? 1 : +m[4]) * alpha;
    return a < 0.004 ? null : { hex: [m[1], m[2], m[3]].map((x) => Math.round(+x).toString(16).padStart(2, "0")).join("").toUpperCase(), a: Math.round(a * 1000) / 1000 };
  };
  const paint = (e, s, alpha) => {
    if (s === "none") return null;
    if (/^url/.test(s)) { stop.push(`${say(e)} is painted with ${s.replace(/^url\("?|"?\).*$/g, "")}, a gradient or pattern. Use a flat color`); return null; }
    return color(s, alpha);
  };
  // Path data to absolute M, L, C, Z.
  const parse = (d) => {
    const out = [], num = /[\s,]*([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)/iy, flag = /[\s,]*([01])/y, cmd = /[\s,]*([a-z])/iy;
    let at = 0, x = 0, y = 0, sx = 0, sy = 0, c = "", px = 0, py = 0, was = "";
    const take = (re) => { re.lastIndex = at; const m = re.exec(d); if (m) at = re.lastIndex; return m && m[1]; };
    const n = () => { const v = take(num); if (v === null) throw new Error("path data"); return +v; };
    const curve = (a, b, e, f, g, h) => { out.push(["C", a, b, e, f, g, h]); px = e; py = f; x = g; y = h; };
    while (/\S/.test(d.slice(at))) {
      const next = take(cmd); if (next) c = next; else if (!c || /z/i.test(c)) throw new Error("path data");
      const C = c.toUpperCase(), X = c === C ? 0 : x, Y = c === C ? 0 : y;
      if (C === "Z") { out.push(["Z"]); x = sx; y = sy; }
      else if (C === "M") { x = X + n(); y = Y + n(); sx = x; sy = y; out.push(["M", x, y]); c = c === "M" ? "L" : "l"; }
      else if (C === "L") { x = X + n(); y = Y + n(); out.push(["L", x, y]); }
      else if (C === "H") { x = X + n(); out.push(["L", x, y]); }
      else if (C === "V") { y = Y + n(); out.push(["L", x, y]); }
      else if (C === "C") curve(X + n(), Y + n(), X + n(), Y + n(), X + n(), Y + n());
      else if (C === "S") { const [a, b] = /[CS]/.test(was) ? [2 * x - px, 2 * y - py] : [x, y]; curve(a, b, X + n(), Y + n(), X + n(), Y + n()); }
      else if (C === "Q" || C === "T") {
        const [a, b] = C === "Q" ? [X + n(), Y + n()] : /[QT]/.test(was) ? [2 * x - px, 2 * y - py] : [x, y], e = X + n(), f = Y + n();
        curve(x + (a - x) * 2 / 3, y + (b - y) * 2 / 3, e + (a - e) * 2 / 3, f + (b - f) * 2 / 3, e, f); px = a; py = b;
      } else if (C === "A") {
        let rx = Math.abs(n()), ry = Math.abs(n()); const phi = n() * Math.PI / 180, big = +take(flag), sweep = +take(flag), e = X + n(), f = Y + n();
        const cs = Math.cos(phi), sn = Math.sin(phi), dx = (x - e) / 2, dy = (y - f) / 2, u = cs * dx + sn * dy, v = cs * dy - sn * dx;
        if (!rx || !ry || (!dx && !dy)) { out.push(["L", e, f]); x = e; y = f; }
        else {
          const k = Math.sqrt(Math.max(1, (u / rx) ** 2 + (v / ry) ** 2)); rx *= k; ry *= k;
          const q = Math.sqrt(Math.max(0, (rx * ry) ** 2 / ((rx * v) ** 2 + (ry * u) ** 2) - 1)) * (big === sweep ? -1 : 1);
          const mx = q * rx * v / ry, my = -q * ry * u / rx, cx = cs * mx - sn * my + (x + e) / 2, cy = sn * mx + cs * my + (y + f) / 2;
          const t0 = Math.atan2((v - my) / ry, (u - mx) / rx); let turn = Math.atan2((-v - my) / ry, (-u - mx) / rx) - t0;
          if (sweep && turn < 0) turn += 2 * Math.PI; if (!sweep && turn > 0) turn -= 2 * Math.PI;
          const parts = Math.ceil(Math.abs(turn) / (Math.PI / 2) - 1e-6) || 1, h = turn / parts, w = 4 / 3 * Math.tan(h / 4);
          const p = (a, b) => [cs * rx * a - sn * ry * b + cx, sn * rx * a + cs * ry * b + cy];
          for (let i = 0; i < parts; i++) { const a = t0 + i * h, b = a + h; curve(...p(Math.cos(a) - w * Math.sin(a), Math.sin(a) + w * Math.cos(a)), ...p(Math.cos(b) + w * Math.sin(b), Math.sin(b) - w * Math.cos(b)), ...p(Math.cos(b), Math.sin(b))); }
          x = e; y = f;
        }
      } else throw new Error("path data");
      was = C;
    }
    return out;
  };
  // What an arrow head looks like, how long and wide it is, and how far it reaches past the end of its line.
  const head = (e, ref, sw, start) => {
    const m = byRef(ref); if (!m) return null;
    const g = document.createElementNS(svg.namespaceURI, "g"); g.append(...m.cloneNode(true).childNodes); svg.append(g);
    const b = g.getBBox(), first = g.querySelector("path,polygon,polyline,circle,ellipse,rect,line"), open = first && getComputedStyle(first).fill === "none", round = first && /circle|ellipse/.test(first.tagName);
    g.remove(); if (!first || !b.width || !b.height) return null;
    const vb = m.viewBox.baseVal, k = (m.markerUnits.baseVal === 2 ? sw : 1) * (vb && vb.width ? Math.min(m.markerWidth.baseVal.value / vb.width, m.markerHeight.baseVal.value / vb.height) : 1);
    const at = m.refX.baseVal.value, flip = start && m.getAttribute("orient") !== "auto-start-reverse";
    return { type: round ? "oval" : open ? "arrow" : "triangle", long: b.width * k, wide: b.height * k, past: round ? 0 : (flip ? at - b.x : b.x + b.width - at) * k };
  };
  const shadowOf = (c) => {
    const f = /^url/.test(c.filter) ? byRef(c.filter) : null, num = (e, k, v = 0) => { const x = parseFloat(e?.getAttribute(k)); return Number.isFinite(x) ? x : v; };
    if (f && !f.querySelector("feTurbulence,feDisplacementMap,feImage")) {
      const s = f.querySelector("feDropShadow"), flood = s ?? f.querySelector("feFlood"), move = s ?? f.querySelector("feOffset"), blur = s ?? f.querySelector("feGaussianBlur");
      if (move && blur) {
        const fs = flood && getComputedStyle(flood), fade = parseFloat(f.querySelector("feFuncA")?.getAttribute("slope") ?? f.querySelector("feColorMatrix")?.getAttribute("values")?.trim().split(/[\s,]+/)[18] ?? "1");
        return { dx: num(move, "dx"), dy: num(move, "dy"), blur: num(blur, "stdDeviation"), color: color(fs ? fs.floodColor : "rgb(0, 0, 0)", (fs ? +fs.floodOpacity : 1) * (fade || 1)), under: [] };
      }
    }
    const m = /^drop-shadow\((.+\)) ([-\d.]+)px ([-\d.]+)px ([-\d.]+)px\)$/.exec(c.filter);
    return m ? { dx: +m[2], dy: +m[3], blur: +m[4], color: color(m[1], 1), under: [] } : null;
  };
  // Ascent and descent of the font the slide will use. Office on a Mac keeps these two fonts to itself, so a browser there cannot measure them.
  const OFFICE = { "malgun gothic": [1.0884, 0.2417], consolas: [0.9199, 0.251] };
  const metrics = (family, c) => {
    pen.font = `${c.fontStyle} ${c.fontWeight} 100px ${family}`; const f = pen.measureText("H"); return [f.fontBoundingBoxAscent / 100, f.fontBoundingBoxDescent / 100];
  };
  const faceBox = (face, c) => {
    const name = `"${face.replace(/["\\]/g, "")}"`, width = (spare) => { pen.font = `100px ${name}, ${spare}`; return pen.measureText("mil10W").width; };
    if (width("monospace") === width("serif")) return metrics(name, c);
    absent.add(face); return OFFICE[face.toLowerCase()] ?? metrics(c.fontFamily, c);
  };
  let group = 0;
  const shape = (e, c, alpha, shadow, parent) => {
    const k = e.tagName, px = (p) => parseFloat(c[p]) || 0, a = (p) => e[p].baseVal.value;
    let d;
    if (k === "rect") {
      const x = px("x"), y = px("y"), w = px("width"), h = px("height"); if (!w || !h) return;
      let rx = parseFloat(c.rx), ry = parseFloat(c.ry); if (Number.isNaN(rx)) rx = Number.isNaN(ry) ? 0 : ry; if (Number.isNaN(ry)) ry = rx;
      rx = Math.min(rx, w / 2); ry = Math.min(ry, h / 2);
      d = rx && ry ? `M${x + rx} ${y}H${x + w - rx}A${rx} ${ry} 0 0 1 ${x + w} ${y + ry}V${y + h - ry}A${rx} ${ry} 0 0 1 ${x + w - rx} ${y + h}H${x + rx}A${rx} ${ry} 0 0 1 ${x} ${y + h - ry}V${y + ry}A${rx} ${ry} 0 0 1 ${x + rx} ${y}Z` : `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
      e.corner = Math.abs(rx - ry) < 0.1 ? rx : -1;
    } else if (k === "circle" || k === "ellipse") {
      const x = px("cx"), y = px("cy"), rx = k === "circle" ? px("r") : px("rx"), ry = k === "circle" ? rx : px("ry"); if (!rx || !ry) return;
      d = `M${x - rx} ${y}A${rx} ${ry} 0 1 1 ${x + rx} ${y}A${rx} ${ry} 0 1 1 ${x - rx} ${y}Z`;
    } else if (k === "line") d = `M${a("x1")} ${a("y1")}L${a("x2")} ${a("y2")}`;
    else if (k === "path") d = e.getAttribute("d") ?? "";
    else d = `M${[...e.points].map((p) => `${p.x} ${p.y}`).join("L")}${k === "polygon" ? "Z" : ""}`;
    let P; try { P = parse(d); } catch { stop.push(`${say(e)} has path data that cannot be read`); return; }
    if (P.length < 2) return;
    const m = back.multiply(e.getScreenCTM()), scale = Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)), flat = Math.abs(m.b) < 1e-4 && Math.abs(m.c) < 1e-4 && m.a > 0 && m.d > 0;
    const sw = parseFloat(c.strokeWidth), still = c.vectorEffect === "non-scaling-stroke" ? 1 : scale;
    const fill = k === "line" ? null : paint(e, c.fill, alpha * c.fillOpacity), stroke = sw ? paint(e, c.stroke, alpha * c.strokeOpacity) : null;
    if (!fill && !stroke) return;
    if (c.markerMid !== "none") lost.push(`${say(e)}: marks along the middle of the line`);
    P = P.map(([o, ...v]) => [o, ...v.flatMap((_, i) => (i % 2 ? [] : [m.a * v[i] + m.c * v[i + 1] + m.e, m.b * v[i] + m.d * v[i + 1] + m.f]))]);
    const closed = P.some((p) => p[0] === "Z"), ends = [c.markerStart, c.markerEnd].map((r, i) => {
      if (r === "none") return null;
      const h = stroke && !closed ? head(e, r, sw, !i) : null; if (!h) lost.push(`${say(e)}: the arrowhead at its ${i ? "end" : "start"}`); return h;
    });
    ends.forEach((h, i) => { // the tip of a PowerPoint head sits on the end of the line, so the line is moved to where the tip was
      if (!h) return;
      h.long *= scale; h.wide *= scale; const p = i ? P.at(-1) : P[0], q = i ? (p.length > 3 ? p.slice(3, 5) : P.at(-2).slice(-2)) : P[1].slice(1, 3), t = p.slice(-2), len = Math.hypot(t[0] - q[0], t[1] - q[1]), go = Math.max(h.past * scale, 1 - len);
      if (len > 0.01) { p[p.length - 2] += (t[0] - q[0]) / len * go; p[p.length - 1] += (t[1] - q[1]) / len * go; }
    });
    const xs = P.flatMap((p) => p.slice(1).filter((_, i) => !(i % 2))), ys = P.flatMap((p) => p.slice(1).filter((_, i) => i % 2)), b = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    const it = { kind: "shape", form: flat && k === "rect" && e.corner >= 0 ? "rect" : flat && /circle|ellipse/.test(k) ? "ellipse" : "path", corner: (e.corner ?? 0) * scale, P, b, fill, stroke, sw: sw * still, round: c.strokeLinecap === "round", join: c.strokeLinejoin, ends, group: parent };
    if (c.strokeDasharray !== "none") it.dash = c.strokeDasharray.split(/[\s,]+/).map((v) => parseFloat(v) * still);
    if (shadow?.color && fill && !shadow.under.some((u) => b[0] >= u[0] - 1 && b[1] >= u[1] - 1 && b[2] <= u[2] + 1 && b[3] <= u[3] + 1)) { shadow.under.push(b); it.shadow = { ...shadow, under: undefined, dx: shadow.dx * scale, dy: shadow.dy * scale, blur: shadow.blur * scale }; }
    items.push(it);
  };
  const text = (t, alpha) => {
    if (t.querySelector("textPath")) { stop.push(`${say(t)} runs along a path`); return; }
    if (getComputedStyle(t).writingMode !== "horizontal-tb") { stop.push(`${say(t)} is set vertically`); return; }
    const total = t.getNumberOfChars(), nodes = [], walk = document.createTreeWalker(t, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) if (!walk.currentNode.parentElement.closest("title,desc")) nodes.push(walk.currentNode);
    let space = true; // white space collapses across the whole element
    const parts = nodes.map((n) => {
      const keep = getComputedStyle(n.parentElement).whiteSpaceCollapse !== "collapse"; let s = "";
      for (const ch of n.data.replace(/[\n\r\t]/g, " ")) { if (ch === " " && space && !keep) continue; s += ch; space = ch === " "; }
      return { n, s };
    });
    if (space) for (let i = parts.length - 1; i >= 0; i--) if (parts[i].s) { if (getComputedStyle(parts[i].n.parentElement).whiteSpaceCollapse === "collapse") parts[i].s = parts[i].s.replace(/ $/, ""); break; }
    if (parts.reduce((n, p) => n + p.s.length, 0) !== total) { stop.push(`${say(t)} could not be read letter by letter`); return; }
    const pieces = []; let i = 0, cur = null, right = 0;
    for (const { n, s } of parts) {
      const e = n.parentElement, c = getComputedStyle(e), size = parseFloat(c.fontSize), hidden = c.visibility !== "visible" || c.display === "none";
      let a = alpha; for (let p = e; p !== t; p = p.parentElement) a *= getComputedStyle(p).opacity;
      const [a0, d0] = metrics(c.fontFamily, c), up = a0 / (a0 + d0), face = fontFor(c.fontFamily, { font, faces }), [a1, d1] = s ? faceBox(face, c) : [a0, d0];
      const look = { fill: hidden ? null : paint(e, c.fill, a * c.fillOpacity), size, bold: +c.fontWeight >= 600, italic: c.fontStyle !== "normal", under: /underline/.test(c.textDecorationLine), strike: /line-through/.test(c.textDecorationLine), gap: parseFloat(c.letterSpacing) || 0, face, mono: isMono(c.fontFamily) };
      const halo = c.stroke !== "none" && parseFloat(c.strokeWidth) >= 1.5 ? paint(e, c.stroke, a * c.strokeOpacity) : null;
      for (const ch of s) {
        const x = t.getExtentOfChar(i); i += ch.length;
        const base = x.y + x.height * up, jump = !cur || Math.abs(base - cur.base) > size * 0.6 || x.x < right - size * 0.3 || x.x > right + size * 0.5 + look.gap;
        if (jump) { cur = { runs: [], base, l: x.x, up: 0, down: 0, anchor: c.textAnchor, halo, turn: 0 }; pieces.push(cur); }
        else if (x.x > right + size * 0.15 + look.gap && ch !== " " && !cur.runs.at(-1).s.endsWith(" ")) cur.runs.at(-1).s += " "; // a small dx reads as a space
        if (jump || cur.look !== look) { cur.runs.push({ s: "", ...look }); cur.look = look; }
        cur.runs.at(-1).s += ch; cur.up = Math.max(cur.up, a1 * size); cur.down = Math.max(cur.down, d1 * size);
        right = x.x + x.width; if (ch !== " ") cur.r = right;
      }
    }
    const m = back.multiply(t.getScreenCTM()), scale = Math.hypot(m.a, m.b), at = (p) => (p.anchor === "middle" ? (p.l + p.r) / 2 : p.anchor === "end" ? p.r : p.l);
    let box = null; const boxes = [];
    for (const p of pieces) {
      p.runs = p.runs.filter((r) => r.fill); if (!p.runs.length || p.r === undefined) continue;
      p.runs.at(-1).s = p.runs.at(-1).s.replace(/ +$/, ""); p.runs = p.runs.filter((r) => r.s);
      const last = box?.at(-1);
      if (last && p.anchor === last.anchor && Math.abs(at(p) - at(last)) < 1.5 && p.base > last.base && p.base - last.base < 3 * p.runs[0].size && !p.halo === !last.halo) box.push(p); else boxes.push((box = [p]));
    }
    for (const L of boxes) {
      const l = Math.min(...L.map((p) => p.l)), r = Math.max(...L.map((p) => p.r)), top = L[0].base - L[0].up, end = L.at(-1).base + L.at(-1).down, x = (l + r) / 2, y = (top + end) / 2;
      items.push({ kind: "text", x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f, w: (r - l) * scale, h: (end - top) * scale, turn: Math.atan2(m.b, m.a) * 180 / Math.PI, scale, anchor: L[0].anchor, halo: L[0].halo, lines: L.map((p, j) => ({ runs: p.runs, full: j ? (p.base - L[j - 1].base) / (p.up + p.down) : 1 })) });
    }
  };
  const walk = (e, alpha, shadow, parent) => {
    const c = getComputedStyle(e), k = e.tagName;
    if (/^(defs|title|desc|metadata|style|script|symbol|marker|clipPath|mask|pattern|filter|\w+Gradient)$/.test(k) || c.display === "none") return;
    alpha *= c.opacity; if (alpha < 0.004) return;
    if (c.clipPath !== "none") stop.push(`${say(e)} is cut by a clip path`);
    if (e.hasAttribute("mask") || (c.maskImage && c.maskImage !== "none")) stop.push(`${say(e)} is cut by a mask`);
    if (c.filter !== "none") { shadow = shadowOf(c); if (!shadow) lost.push(`${say(e)}: the filter effect`); }
    if (/^(g|svg|a|switch)$/.test(k)) { const id = ++group; for (const x of e.children) walk(x, alpha, shadow, id); }
    else if (k === "text") text(e, alpha);
    else if (/^(rect|circle|ellipse|line|path|polyline|polygon)$/.test(k)) { if (c.visibility === "visible") shape(e, c, alpha, shadow, parent); }
    else stop.push(`${say(e)} has no editable counterpart`);
  };
  for (const e of [...svg.children]) walk(e, +getComputedStyle(svg).opacity, null, 0);
  const own = (k) => [...svg.children].find((e) => e.tagName === k)?.textContent.trim().replace(/\s+/g, " ") ?? "";
  const v = svg.viewBox.baseVal;
  return { vb: { x: v?.x, y: v?.y, w: v?.width, h: v?.height }, title: own("title"), desc: own("desc"), items, stop: [...new Set(stop)], lost: [...new Set(lost)], absent: [...absent] };
}
const PAGE = `(font) => { const GENERIC = ${GENERIC}, isMono = ${isMono}; ${fontFor} return (${read})(font); }`;

// ---------------------------------------------------------------- DrawingML
const E = (v) => Math.round(v * 12700); // points to EMU
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "");
const solid = (c) => (c ? `<a:solidFill><a:srgbClr val="${c.hex}">${c.a < 1 ? `<a:alpha val="${Math.round(c.a * 100000)}"/>` : ""}</a:srgbClr></a:solidFill>` : "<a:noFill/>");
const DASHES = { sysDot: [1, 1], sysDash: [3, 1], dash: [4, 3], lgDash: [8, 3] };
const dashName = (d, sw) => { const [on, off = on] = d.map((v) => v / sw); return Object.entries(DASHES).sort(([, a], [, b]) => Math.abs(a[0] - on) + Math.abs(a[1] - off) - Math.abs(b[0] - on) - Math.abs(b[1] - off))[0][0]; };
// PowerPoint draws a head 2, 3 or 5 times as large as the line. A head about as long as it is wide gets one size for both.
const headTag = (tag, h, sw) => { if (!h) return ""; const even = Math.max(h.long / h.wide, h.wide / h.long) < 1.6 && Math.sqrt(h.long * h.wide), s = (v) => ((even || v) / sw < 2.5 ? "sm" : (even || v) / sw < 4 ? "med" : "lg"); return `<a:${tag} type="${h.type}" w="${s(h.wide)}" len="${s(h.long)}"/>`; };
const line = (s, k) => (s.stroke ? `<a:ln w="${E(s.sw * k)}"${s.round ? ' cap="rnd"' : ""}>${solid(s.stroke)}<a:prstDash val="${s.dash ? dashName(s.dash, s.sw) : "solid"}"/>${s.join === "miter" ? '<a:miter lim="800000"/>' : "<a:round/>"}${headTag("headEnd", s.ends[0], s.sw)}${headTag("tailEnd", s.ends[1], s.sw)}</a:ln>` : "<a:ln><a:noFill/></a:ln>");
const shadowTag = (s, k) => (s ? `<a:effectLst><a:outerShdw blurRad="${E(2 * s.blur * k)}" dist="${E(Math.hypot(s.dx, s.dy) * k)}" dir="${Math.round(((Math.atan2(s.dy, s.dx) * 180 / Math.PI + 360) % 360) * 60000)}" algn="ctr" rotWithShape="0"><a:srgbClr val="${s.color.hex}"><a:alpha val="${Math.round(s.color.a * 100000)}"/></a:srgbClr></a:outerShdw></a:effectLst>` : "");
// An icon drawn with several strokes becomes one shape. Strokes that together are larger than an icon stay apart.
function joinIcons(items) {
  const line = (i) => i.kind === "shape" && i.group && !i.fill && !i.ends.some(Boolean) && !i.dash, look = (i) => JSON.stringify([i.group, i.sw, i.stroke, i.round, i.join]), out = [];
  for (const i of items) {
    const p = out.at(-1), b = p && line(p) && line(i) && look(p) === look(i) && [Math.min(p.b[0], i.b[0]), Math.min(p.b[1], i.b[1]), Math.max(p.b[2], i.b[2]), Math.max(p.b[3], i.b[3])];
    if (b && b[2] - b[0] <= 64 && b[3] - b[1] <= 64) Object.assign(p, { P: [...p.P, ...i.P], form: "path", icon: true, b }); else out.push({ ...i });
  }
  return out;
}

export function figureXml(fig, width) {
  const vb = fig.vb, k = width / vb.w, fonts = new Set(), W = vb.w * k, H = vb.h * k, ox = (SLIDE.w - W) / 2, oy = Math.max(0, (SLIDE.h - H) / 2);
  const X = (x) => E(ox + (x - vb.x) * k), Y = (y) => E(oy + (y - vb.y) * k);
  let id = 2, items = joinIcons(fig.items), page = null, smallest = Infinity;
  const main = items.flatMap((i) => i.lines ?? []).flatMap((l) => l.runs).find((r) => !r.mono)?.face;
  // A rectangle behind the whole figure is the page color. It becomes the slide background, so it is not in the way later.
  // A dark one also stays in the group. Without it, light text would disappear in a deck with white slides.
  const b0 = items[0]?.b;
  if (items[0]?.form === "rect" && items[0].fill?.a === 1 && b0[2] - b0[0] > vb.w * 0.97 && b0[3] - b0[1] > vb.h * 0.97) { page = items[0].fill; if (page.hex.match(/../g).every((x) => parseInt(x, 16) > 200)) items = items.slice(1); }
  const name = (s) => `<p:cNvPr id="${++id}" name="${esc(s)}"/>`;
  const body = items.map((i) => {
    if (i.kind === "text") {
      const runs = (L) => L.runs.map((r) => {
        const sz = Math.round(r.size * i.scale * k * 100), face = r.face, east = r.mono && main ? main : face; fonts.add(face); smallest = Math.min(smallest, sz / 100);
        return `<a:r><a:rPr lang="${/[\u1100-\u11ff\u3130-\u318f\uac00-\ud7a3]/.test(r.s) ? "ko-KR" : "en-US"}" sz="${Math.min(400000, Math.max(100, sz))}" b="${+r.bold}"${r.italic ? ' i="1"' : ""}${r.under ? ' u="sng"' : ""}${r.strike ? ' strike="sngStrike"' : ""}${r.gap ? ` spc="${Math.round(r.gap * i.scale * k * 100)}"` : ""} dirty="0">${solid(r.fill)}<a:latin typeface="${esc(face)}"/><a:ea typeface="${esc(east)}"/><a:cs typeface="${esc(face)}"/></a:rPr><a:t>${esc(r.s)}</a:t></a:r>`;
      }).join("");
      const align = { start: "l", middle: "ctr", end: "r" }[i.anchor], said = i.lines[0].runs.map((r) => r.s).join("").slice(0, 40), turn = Math.abs(i.turn) > 0.1 ? ` rot="${Math.round(((i.turn + 360) % 360) * 60000)}"` : "";
      const paras = i.lines.map((L) => `<a:p><a:pPr algn="${align}"><a:lnSpc><a:spcPct val="${Math.round(L.full * 100000)}"/></a:lnSpc><a:spcBef><a:spcPts val="0"/></a:spcBef></a:pPr>${runs(L)}</a:p>`).join("");
      return `<p:sp><p:nvSpPr>${name(said)}<p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm${turn}><a:off x="${X(i.x - i.w / 2)}" y="${Y(i.y - i.h / 2)}"/><a:ext cx="${E(i.w * k)}" cy="${E(i.h * k)}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom>${solid(i.halo)}</p:spPr><p:txBody><a:bodyPr wrap="none" lIns="0" tIns="0" rIns="0" bIns="0" anchor="ctr"><a:noAutofit/></a:bodyPr><a:lstStyle/>${paras}</p:txBody></p:sp>`;
    }
    const [x0, y0, x1, y1] = i.b, w = E((x1 - x0) * k), h = E((y1 - y0) * k), xf = (flip = "") => `<a:xfrm${flip}><a:off x="${X(x0)}" y="${Y(y0)}"/><a:ext cx="${w}" cy="${h}"/></a:xfrm>`, arrow = i.ends.some(Boolean);
    const sp = (label, xfrm, geom) => `<p:sp><p:nvSpPr>${name(label)}<p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr>${xfrm}${geom}${solid(i.fill)}${line(i, k)}${shadowTag(i.shadow, k)}</p:spPr></p:sp>`;
    if (i.form === "rect") return sp("Box", xf(), i.corner < 0.3 ? '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>' : `<a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val ${Math.min(50000, Math.round(i.corner / Math.min(x1 - x0, y1 - y0) * 100000))}"/></a:avLst></a:prstGeom>`);
    if (i.form === "ellipse") return sp("Circle", xf(), '<a:prstGeom prst="ellipse"><a:avLst/></a:prstGeom>');
    if (i.P.length === 2 && i.P[1][0] === "L") {
      const [, ax, ay] = i.P[0], [, bx, by] = i.P[1];
      return `<p:cxnSp><p:nvCxnSpPr>${name(arrow ? "Arrow" : "Line")}<p:cNvCxnSpPr/><p:nvPr/></p:nvCxnSpPr><p:spPr>${xf(`${bx < ax ? ' flipH="1"' : ""}${by < ay ? ' flipV="1"' : ""}`)}<a:prstGeom prst="line"><a:avLst/></a:prstGeom>${line(i, k)}</p:spPr></p:cxnSp>`;
    }
    const pt = (x, y) => `<a:pt x="${E((x - x0) * k)}" y="${E((y - y0) * k)}"/>`;
    const ops = i.P.map(([o, ...v]) => (o === "Z" ? "<a:close/>" : o === "C" ? `<a:cubicBezTo>${pt(v[0], v[1])}${pt(v[2], v[3])}${pt(v[4], v[5])}</a:cubicBezTo>` : `<a:${o === "M" ? "moveTo" : "lnTo"}>${pt(v[0], v[1])}</a:${o === "M" ? "moveTo" : "lnTo"}>`)).join("");
    return sp(arrow ? "Arrow" : i.icon ? "Icon" : i.fill ? "Shape" : "Line", xf(), `<a:custGeom><a:avLst/><a:gdLst/><a:ahLst/><a:cxnLst/><a:rect l="0" t="0" r="r" b="b"/><a:pathLst><a:path w="${w}" h="${h}"${i.fill ? "" : ' fill="none"'}>${ops}</a:path></a:pathLst></a:custGeom>`);
  }).join("");
  const off = `x="${X(vb.x)}" y="${Y(vb.y)}"`, ext = `cx="${E(W)}" cy="${E(H)}"`;
  const group = `<p:grpSp><p:nvGrpSpPr><p:cNvPr id="2" name="${esc(fig.title || "Figure")}" descr="${esc(fig.desc)}"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off ${off}/><a:ext ${ext}/><a:chOff ${off}/><a:chExt ${ext}/></a:xfrm></p:grpSpPr>${body}</p:grpSp>`;
  return { group, page, fonts: [...fonts], smallest };
}

// ---------------------------------------------------------------- package
const crcTable = Array.from({ length: 256 }, (_, n) => { for (let i = 0; i < 8; i++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc32 = (b) => { let c = ~0; for (const x of b) c = crcTable[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; };
export function zip(files) {
  const parts = [], dir = []; let at = 0;
  for (const [name, text] of files) {
    const raw = Buffer.from(text, "utf8"), data = deflateRawSync(raw), n = Buffer.from(name), h = Buffer.alloc(30), c = Buffer.alloc(46);
    h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(8, 8); h.writeUInt16LE(0x21, 12); h.writeUInt32LE(crc32(raw), 14); h.writeUInt32LE(data.length, 18); h.writeUInt32LE(raw.length, 22); h.writeUInt16LE(n.length, 26);
    c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); h.copy(c, 6, 4, 30); c.writeUInt32LE(at, 42);
    parts.push(h, n, data); dir.push(c, n); at += 30 + n.length + data.length;
  }
  const d = Buffer.concat(dir), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10); end.writeUInt32LE(d.length, 12); end.writeUInt32LE(at, 16);
  return Buffer.concat([...parts, d, end]);
}

export function deck(slides, font) {
  const X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', O = "http://schemas.openxmlformats.org", R = `${O}/officeDocument/2006/relationships`;
  const ns = `xmlns:a="${O}/drawingml/2006/main" xmlns:r="${R}" xmlns:p="${O}/presentationml/2006/main"`;
  const rels = (L) => `${X}<Relationships xmlns="${O}/package/2006/relationships">${L.map(([type, target], i) => `<Relationship Id="rId${i + 1}" Type="${R}/${type}" Target="${target}"/>`).join("")}</Relationships>`;
  const tree = (s) => `<p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>${s}</p:spTree>`;
  const type = "application/vnd.openxmlformats-officedocument", ph = '<a:schemeClr val="phClr"/>', fill = `<a:solidFill>${ph}</a:solidFill>`, ln = (w) => `<a:ln w="${w}">${fill}</a:ln>`, face = `<a:latin typeface="${esc(font)}"/><a:ea typeface="${esc(font)}"/><a:cs typeface=""/>`;
  const colors = { dk1: "252B35", lt1: "FFFFFF", dk2: "193C5A", lt2: "F0F2F5", accent1: "2E6DA4", accent2: "329568", accent3: "AD7227", accent4: "BB625D", accent5: "8272BF", accent6: "5B7186", hlink: "2E6DA4", folHlink: "8272BF" };
  return zip([
    ["[Content_Types].xml", `${X}<Types xmlns="${O}/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/ppt/presentation.xml" ContentType="${type}.presentationml.presentation.main+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="${type}.presentationml.slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="${type}.presentationml.slideLayout+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="${type}.theme+xml"/>${slides.map((_, i) => `<Override PartName="/ppt/slides/slide${i + 1}.xml" ContentType="${type}.presentationml.slide+xml"/>`).join("")}</Types>`],
    ["_rels/.rels", rels([["officeDocument", "ppt/presentation.xml"]])],
    ["ppt/presentation.xml", `${X}<p:presentation ${ns}><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>${slides.map((_, i) => `<p:sldId id="${256 + i}" r:id="rId${i + 3}"/>`).join("")}</p:sldIdLst><p:sldSz cx="${E(SLIDE.w)}" cy="${E(SLIDE.h)}"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>`],
    ["ppt/_rels/presentation.xml.rels", rels([["slideMaster", "slideMasters/slideMaster1.xml"], ["theme", "theme/theme1.xml"], ...slides.map((_, i) => ["slide", `slides/slide${i + 1}.xml`])])],
    ["ppt/slideMasters/slideMaster1.xml", `${X}<p:sldMaster ${ns}><p:cSld><p:bg><p:bgPr><a:solidFill><a:schemeClr val="bg1"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>${tree("")}</p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst></p:sldMaster>`],
    ["ppt/slideMasters/_rels/slideMaster1.xml.rels", rels([["slideLayout", "../slideLayouts/slideLayout1.xml"], ["theme", "../theme/theme1.xml"]])],
    ["ppt/slideLayouts/slideLayout1.xml", `${X}<p:sldLayout ${ns} type="blank"><p:cSld name="Blank">${tree("")}</p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`],
    ["ppt/slideLayouts/_rels/slideLayout1.xml.rels", rels([["slideMaster", "../slideMasters/slideMaster1.xml"]])],
    ["ppt/theme/theme1.xml", `${X}<a:theme xmlns:a="${O}/drawingml/2006/main" name="Figures"><a:themeElements><a:clrScheme name="Figures">${Object.entries(colors).map(([n, v]) => `<a:${n}><a:srgbClr val="${v}"/></a:${n}>`).join("")}</a:clrScheme><a:fontScheme name="Figures"><a:majorFont>${face}</a:majorFont><a:minorFont>${face}</a:minorFont></a:fontScheme><a:fmtScheme name="Figures"><a:fillStyleLst>${fill.repeat(3)}</a:fillStyleLst><a:lnStyleLst>${ln(6350)}${ln(12700)}${ln(19050)}</a:lnStyleLst><a:effectStyleLst>${"<a:effectStyle><a:effectLst/></a:effectStyle>".repeat(3)}</a:effectStyleLst><a:bgFillStyleLst>${fill.repeat(3)}</a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>`],
    ...slides.flatMap((s, i) => [
      [`ppt/slides/slide${i + 1}.xml`, `${X}<p:sld ${ns}><p:cSld>${s.page ? `<p:bg><p:bgPr>${solid(s.page)}<a:effectLst/></p:bgPr></p:bg>` : ""}${tree(s.group)}</p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>`],
      [`ppt/slides/_rels/slide${i + 1}.xml.rels`, rels([["slideLayout", "../slideLayouts/slideLayout1.xml"]])],
    ]),
  ]);
}

async function main(argv) {
  const opt = {}, files = [];
  for (let i = 0; i < argv.length; i++) { const m = /^--(out|width|font)$/.exec(argv[i]); if (m) opt[m[1]] = argv[++i]; else files.push(argv[i]); }
  const want = opt.width === undefined ? null : Number(opt.width);
  if (!files.length || files.some((f) => f.startsWith("--")) || Object.values(opt).includes(undefined) || (want !== null && !(want > 0))) { console.error('usage: node to-pptx.mjs figure.svg [more.svg ...] [--out figures.pptx] [--width <points>] [--font "<name>"]'); return 1; }
  const gone = files.filter((f) => !existsSync(f)); if (gone.length) { console.error(`to-pptx: no such file: ${gone.join(", ")}`); return 1; }
  const browser = resolveBrowser();
  if (!browser) { console.error("to-pptx: no Chromium-based browser found"); return 2; }
  const slides = [], fonts = new Set(), absent = new Set(); let stopped = false, tooLarge = false;
  for (const f of files) {
    const fig = await runInFigure(f, browser.path, PAGE, opt.font), vb = fig?.vb;
    if (!(vb?.w > 0 && vb.h > 0)) { console.error(`to-pptx: ${f} could not be measured. The root <svg> needs a viewBox`); return 2; }
    const fit = (gap) => Math.min(SLIDE.w - 2 * gap, (SLIDE.h - 2 * gap) / vb.h * vb.w);
    for (const s of fig.stop) { stopped = true; console.error(`  CANNOT CONVERT ${f}: ${s}`); }
    if (want > fit(0) + 0.01) { tooLarge = true; console.error(`  TOO LARGE ${f}: ${want} pt wide is ${Math.round(want / vb.w * vb.h)} pt high, and a slide is ${SLIDE.w} x ${SLIDE.h}. Use --width ${Math.floor(fit(0))} or less`); }
    if (stopped || tooLarge) continue;
    const s = figureXml(fig, want ?? fit(SLIDE.margin)); slides.push(s); s.fonts.forEach((x) => fonts.add(x)); fig.absent.forEach((x) => absent.add(x));
    for (const l of fig.lost) console.log(`  note ${f}: left out ${l}`);
    if (s.smallest < 9) console.log(`  note ${f}: the smallest text is ${s.smallest.toFixed(1)} pt at this width`);
  }
  if (stopped || tooLarge) { console.error("to-pptx: nothing was written"); return stopped ? 4 : 1; }
  if (absent.size) console.log(`  note could not measure here: ${[...absent].join(", ")}. Text may come out wider or narrower than in the figure`);
  const out = opt.out ?? (files.length === 1 ? files[0].replace(/\.svg$/i, "") + ".pptx" : "figures.pptx");
  writeFileSync(out, deck(slides, opt.font ?? [...fonts][0] ?? "Pretendard"));
  console.log(`to-pptx: wrote ${out}, ${slides.length} slide(s). Fonts used: ${[...fonts].join(", ") || "none"}. A computer without them will show another font.`);
  return 0;
}

const isMain = (() => { try { return Boolean(process.argv[1]) && realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[1]); } catch { return false; } })();
if (isMain) { preflight({ entrypointUrl: import.meta.url }); process.exit(await main(process.argv.slice(2))); }
