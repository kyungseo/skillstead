// text-metrics.mjs — real advance widths of the bundled Pretendard faces, in 1/1000 em.
//
// Every Hangul syllable in Pretendard is 864 units wide, not 1000. Budgeting Korean at one full em
// per character reports overflow that does not exist and leaves boxes half empty, so layout and
// overflow checks share this table. Characters outside it fall back to a script average.
const ASCII = {
  400: [251,257,379,600,607,862,609,201,341,341,471,627,258,433,254,334,596,438,587,617,624,597,613,552,606,613,254,254,627,627,627,479,880,646,619,693,686,567,557,709,706,244,516,621,533,853,718,727,604,727,608,607,611,707,646,915,612,634,595,341,334,341,442,425,469,535,591,529,591,553,337,579,563,218,218,517,218,834,557,567,579,579,350,496,340,553,529,777,513,529,513,341,306,341,627],
  700: [230,307,376,624,630,960,648,197,390,390,539,653,287,449,282,371,660,469,610,639,657,627,643,575,644,643,282,282,653,653,653,538,874,718,637,724,701,589,563,732,720,266,547,663,546,883,709,753,623,754,632,630,643,704,718,999,686,695,641,390,371,390,467,456,478,558,611,563,611,574,367,608,600,257,257,558,257,879,598,590,608,608,390,539,370,597,563,819,551,563,549,390,355,390,653],
};
const EXTRA_CHARS = "\u00b7\u2026\u201c\u201d\u2018\u2019\u2013\u2014\u2022\u2192\u2190\u2191\u2193\u2194\u00d7\u2713\u2460\u2461\u2462\u2463\u2464";
const EXTRA = {
  400: [254,762,439,439,221,221,471,957,510,913,913,913,913,1289,627,841,871,871,871,871,871],
  700: [282,847,485,485,264,264,479,966,465,922,922,922,922,1297,653,850,895,895,895,895,895],
};
export const HANGUL_ADVANCE = 0.864;

const WIDE_RANGES = [
  [0x1100, 0x11ff], [0x2e80, 0x303e], [0x3041, 0x33ff], [0x3400, 0x4dbf], [0x4e00, 0x9fff],
  [0xa000, 0xa4cf], [0xf900, 0xfaff], [0xfe30, 0xfe4f], [0xff00, 0xff60], [0xffe0, 0xffe6],
];

export function charWidth(ch, bold = false) {
  const code = ch.codePointAt(0), w = bold ? 700 : 400;
  if (code >= 32 && code < 127) return ASCII[w][code - 32] / 1000;
  if (code >= 0xac00 && code <= 0xd7a3) return HANGUL_ADVANCE;
  const i = EXTRA_CHARS.indexOf(ch);
  if (i >= 0) return EXTRA[w][i] / 1000;
  for (const [lo, hi] of WIDE_RANGES) if (code >= lo && code <= hi) return 1;
  return code > 0xffff ? 1.2 : 0.62;
}

export function textWidth(text, fontSize, bold = false, letterSpacing = 0) {
  const chars = [...String(text)];
  return chars.reduce((s, c) => s + charWidth(c, bold), 0) * fontSize + letterSpacing * Math.max(0, chars.length - 1);
}
