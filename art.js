"use strict";
// Original pixel primitives, type and sprite frames. All art is drawn on a logical pixel grid.
const canvas = document.querySelector("#ocean"),
  ctx = canvas.getContext("2d", { alpha: false });
let c = ctx,
  W = 480,
  H = 270,
  t = 0;
const ink = "#101d50",
  night = "#0a1843",
  white = "#fffde9",
  gold = "#ffdf53",
  pink = "#ff4385",
  round = Math.round,
  sin = Math.sin,
  cos = Math.cos,
  abs = Math.abs,
  clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function box(x, y, w, h, k) {
  c.fillStyle = k;
  c.fillRect(round(x), round(y), round(w), round(h));
}
function oval(x, y, w, h, k) {
  for (let j = -h; j <= h; j++) {
    const dx = round(w * Math.sqrt(1 - (j / (h + 0.32)) ** 2));
    box(x - dx, y + j, 2 * dx + 1, 1, k);
  }
}
function line(x, y, X, Y, k, n = 1) {
  const count = Math.ceil(Math.max(abs(X - x), abs(Y - y))) || 1;
  for (let i = 0; i <= count; i++) box(x + ((X - x) * i) / count, y + ((Y - y) * i) / count, n, n, k);
}
function poly(k, ...p) {
  const ys = p.filter((_, i) => i % 2),
    last = Math.max(...ys);
  for (let y = Math.min(...ys); y < last; y++) {
    const xs = [];
    for (let i = 0; i < p.length; i += 2) {
      const j = (i + 2) % p.length,
        a = p[i + 1],
        b = p[j + 1];
      if ((a <= y && b > y) || (b <= y && a > y)) xs.push(round(p[i] + ((p[j] - p[i]) * (y - a)) / (b - a)));
    }
    xs.sort((a, b) => a - b);
    for (let i = 0; i < xs.length; i += 2) box(xs[i], y, xs[i + 1] - xs[i], 1, k);
  }
}
function at(x, y, fn, scale = 1, sy = scale) {
  c.save();
  c.translate(round(x), round(y));
  c.scale(scale, sy);
  fn();
  c.restore();
}
function layer(w, h, fn) {
  const old = c,
    sheet = document.createElement("canvas");
  sheet.width = w;
  sheet.height = h;
  c = sheet.getContext("2d");
  c.imageSmoothingEnabled = false;
  fn();
  c = old;
  return sheet;
}
function stamp(img, x, y, s = 1, flip = false, rotate = 0) {
  c.save();
  c.translate(round(x), round(y));
  if (rotate) c.rotate(rotate);
  c.scale(flip ? -1 : 1, 1);
  c.drawImage(
    img,
    -round((img.width * s) / 2),
    -round((img.height * s) / 2),
    round(img.width * s),
    round(img.height * s),
  );
  c.restore();
}
function sparkle(x, y, n = 3, k = white) {
  box(x - n, y, 2 * n + 1, 1, k);
  box(x, y - n, 1, 2 * n + 1, k);
  if (n > 2) box(x - 1, y - 1, 3, 3, k);
}
function bubble(x, y, r = 3) {
  oval(x, y, r, r, "#94faff88");
  oval(x, y, r - 1, r - 1, "#0977beac");
  box(x - r + 1, y - 1, 1, 2, "#aaffff");
  box(x - 1, y - r + 1, 2, 1, "#fff");
  if (r > 3) box(x + 1, y + r - 2, 2, 1, "#42e7ff");
}
const glyphs = {
  A: "0e11111f111111",
  B: "1e11111e11111e",
  C: "0f10101010100f",
  D: "1e11111111111e",
  E: "1f10101e10101f",
  F: "1f10101e101010",
  G: "0f10101311110f",
  H: "1111111f111111",
  I: "0e04040404040e",
  J: "0702020212120c",
  K: "11121418141211",
  L: "1010101010101f",
  M: "111b1515111111",
  N: "11191513111111",
  O: "0e11111111110e",
  P: "1e11111e101010",
  Q: "0e11111115120d",
  R: "1e11111e141211",
  S: "0f10100e01011e",
  T: "1f040404040404",
  U: "1111111111110e",
  V: "11111111110a04",
  W: "1111111515150a",
  X: "11110a040a1111",
  Y: "11110a04040404",
  Z: "1f01020408101f",
  0: "0e11131519110e",
  1: "040c040404040e",
  2: "0e11010204081f",
  3: "1e01010e01011e",
  4: "02060a121f0202",
  5: "1f10101e01011e",
  6: "0e10101e11110e",
  7: "1f010204080808",
  8: "0e11110e11110e",
  9: "0e11110f01010e",
  "!": "04040404040004",
  "?": "0e110102040004",
  "/": "01010204081010",
  "-": "0000000e000000",
  "+": "0004041f040400",
  "'": "04040800000000",
  ":": "00040000000400",
  ".": "00000000000404",
  ",": "00000000000408",
  "&": "0c12140815120d",
  "<": "02040810080402",
  ">": "08040201020408",
  "=": "00001f001f0000",
};
const alphabet = {};
for (const [ch, data] of Object.entries(glyphs)) {
  const pixels = [];
  for (let i = 0; i < 7; i++)
    for (let j = 0; j < 5; j++)
      if (parseInt(data.slice(i * 2, i * 2 + 2), 16) & (16 >> j)) pixels.push([j, i]);
  alphabet[ch] = pixels;
}
function text(str, x, y, k = white, s = 1, shadow = ink) {
  const chars = String(str).toUpperCase(),
    left = round(x - ((chars.length * 6 - 1) * s) / 2);
  function draw(dy, color) {
    for (let i = 0; i < chars.length; i++)
      for (const [a, b] of alphabet[chars[i]] || []) box(left + (6 * i + a) * s, y + b * s + dy, s, s, color);
  }
  if (shadow) draw(s, shadow);
  draw(0, k);
}
// Hand-lettered wordmark. First ink the outlines, then add the raised faces.
const letters = {
  L: [
    "11100000",
    "11100000",
    "11100000",
    "11100000",
    "11100000",
    "11100000",
    "11100000",
    "11100000",
    "11111111",
    "11111111",
    "01111111",
  ],
  u: ["1100011", "1100011", "1100011", "1100011", "1100011", "1100011", "1111111", "0111011"],
  n: ["1101110", "1111111", "1110011", "1100011", "1100011", "1100011", "1100011", "1100011"],
  a: ["0111011", "1111111", "1100111", "1100011", "1100011", "1100111", "1111111", "0111011"],
  B: [
    "111111100",
    "111111110",
    "111000111",
    "111000111",
    "111111110",
    "111111110",
    "111000111",
    "111000111",
    "111000111",
    "111111110",
    "111111100",
  ],
  b: [
    "1100000",
    "1100000",
    "1100000",
    "1101110",
    "1111111",
    "1110011",
    "1100011",
    "1100011",
    "1110011",
    "1111111",
    "1101110",
  ],
  l: ["110", "110", "110", "110", "110", "110", "110", "110", "110", "111", "011"],
  e: ["0111110", "1111111", "1100011", "1111111", "1111111", "1100000", "1111110", "0111110"],
  s: ["0111111", "1111111", "1100000", "1111110", "0111111", "0000011", "1111111", "1111110"],
  "&": ["0111000", "1101100", "1101100", "0111000", "0110011", "1101110", "1100110", "1111111", "0111001"],
};
const logo = layer(308, 56, () => {
  const pts = [];
  let x = 5;
  for (const ch of "Luna&Bubbles") {
    const rows = letters[ch],
      amp = ch === "&";
    if (amp) x += 4;
    rows.forEach((row, i) => {
      [...row].forEach((v, j) => {
        if (v === "1")
          pts.push([x + j * 3, 38 + (i - rows.length) * 3, amp, i - rows.length, rows[i + 1]?.[j] !== "1"]);
      });
    });
    x += (rows[0].length + 1) * 3 + (amp ? 4 : 0);
  }
  const dx = round((308 - x) / 2);
  for (const [r, d, k] of [
    [4, 5, night],
    [4, 0, night],
    [2, 4, "#403590"],
    [1, 5, "#2f236f"],
    [2, 0, "#17215d"],
  ])
    for (const [a, b] of pts) box(a + dx - r, b - r + d, 3 + r * 2, 3 + r * 2, k);
  for (const [a, b, amp, row, end] of pts) {
    const color = amp
      ? row < -5
        ? "#fff680"
        : gold
      : row < -3
        ? "#fffff4"
        : row < -1
          ? "#d4fbff"
          : "#99e8ff";
    box(a + dx, b, 3, 3, color);
    if (end) {
      box(a + dx, b + 2, 3, 2, amp ? "#ff933e" : "#72c8ff");
      box(a + dx, b + 4, 3, 1, amp ? "#ef5b37" : "#508afb");
    }
  }
});
function eye(x, y, blink = false) {
  if (blink) {
    line(x - 2, y, x, y - 2, ink, 2);
    line(x, y - 2, x + 2, y, ink, 2);
    return;
  }
  oval(x, y, 3, 4, ink);
  box(x - 2, y - 3, 2, 2, "#fff");
  box(x, y + 2, 2, 1, "#5876d9");
}
function smile(x, y) {
  line(x - 3, y, x - 1, y + 2, ink);
  box(x - 1, y + 2, 4, 1, ink);
  line(x + 2, y + 2, x + 4, y, ink);
}
function turtle(f, blink = false) {
  const edge = "#133747",
    dark = "#168475",
    mid = "#4bc966",
    light = "#9be85c",
    belly = "#ffed98",
    d = [0, 3, 6, 3][f];
  // Flippers and domed, tiled shell.
  oval(-3, 9 - d, 6, 6, edge);
  oval(-3, 9 - d, 4, 5, dark);
  oval(-20, 6 + d, 6, 4, edge);
  oval(-20, 6 + d, 4, 2, mid);
  oval(-10, 0, 16, 12, edge);
  oval(-10, 0, 14, 10, "#944128");
  oval(-10, -2, 13, 9, "#f4b440");
  poly("#a85023", -21, -6, -16, -10, -12, -7, -13, -1, -20, 0);
  poly("#c56a25", -11, -8, -6, -10, 0, -6, -3, -1, -10, -2);
  box(-17, -8, 3, 2, "#ffec82");
  box(-9, -8, 4, 1, "#ffe790");
  poly("#9e482c", -24, 1, -15, 0, -13, 5, -20, 7);
  poly("#ac5326", -12, 0, -4, 1, -2, 5, -11, 6);
  oval(-10, 6, 16, 6, edge);
  oval(-10, 6, 14, 4, "#efb34f");
  oval(-10, 5, 14, 2, belly);
  oval(11, -3, 15, 14, edge);
  oval(11, -3, 13, 12, mid);
  oval(12, -5, 12, 10, light);
  oval(13, 3, 10, 6, belly);
  box(5, -13, 7, 2, "#d7fc8e");
  box(3, -8, 3, 2, mid);
  box(7, -10, 2, 2, mid);
  box(0, -5, 3, 2, mid);
  eye(8, -3, blink);
  eye(21, -4, blink);
  smile(14, 1);
  box(3, 2, 4, 2, "#ffa480");
  box(21, 1, 3, 2, "#ffa480");
  oval(-6, 10 + d, 7, 5, edge);
  oval(-6, 10 + d, 5, 3, mid);
  oval(-4, 9 + d, 4, 2, light);
}
function shark(f, blink = false) {
  const blue = "#398adb",
    back = "#5060ba",
    top = "#69ccfa",
    flap = [0, 3, 0, -3][f];
  poly(ink, -15, -6, -14, -20, -7, -18, 3, -9, 5, -3);
  poly(blue, -13, -7, -12, -17, -7, -15, 0, -7);
  const tail = (k, p) =>
    poly(
      k,
      -18,
      0,
      -33 + p,
      -13 + flap + p,
      -32 + p,
      -4 + flap,
      -29 + p,
      2 + flap,
      -32 + p,
      12 + flap - p,
      -26,
      10 + flap - p,
      -16,
      4,
    );
  tail(ink, 0);
  tail(blue, 2);
  oval(4, 0, 25, 15, ink);
  oval(9, 0, 23, 14, ink);
  oval(5, 0, 24, 13, back);
  oval(9, -1, 21, 12, blue);
  oval(5, -4, 20, 9, blue);
  oval(7, -7, 15, 6, top);
  oval(11, -4, 18, 7, blue);
  box(7, -12, 6, 1, "#c4fdff");
  oval(10, 7, 17, 6, "#afdefe");
  oval(13, 6, 16, 6, white);
  oval(23, 4, 7, 4, white);
  for (let i = 0; i < 3; i++) line(-11 + i * 3, -3, -10 + i * 3, 0, "#184487");
  poly(ink, -5, 3, 4, 5, 2, 10 + flap, -7, 18 + flap, -10, 16 + flap);
  poly(blue, -4, 4, 2, 6, 0, 10 + flap, -7, 15 + flap);
  eye(10, -3, blink);
  eye(26, -3, blink);
  box(4, 2, 5, 2, "#ff90a5");
  box(26, 2, 3, 2, "#ff90a5");
  oval(18, 5, 6, 3, ink);
  box(11, 1, 15, 3, white);
  box(16, 7, 5, 1, pink);
  box(14, 4, 2, 2, white);
  box(21, 4, 2, 2, white);
}
function diver(f, blink = false, colors = {}) {
  const hair = colors.hair || "#221b3d",
    suit = colors.suit || "#ff3586",
    skin = colors.skin || "#ffb27b",
    shine = "#ff90c5",
    dark = "#13102e",
    d = [-4, 0, 5, 0][f];
  // Flutter kick and fins
  for (const side of [-1, 1]) {
    const lift = side * d,
      fy = 8 + lift * 2;
    line(-12, 6, -24, 8 + lift, ink, 8);
    line(-24, 8 + lift, -32, fy, ink, 7);
    line(-13, 8, -24, 9 + lift, side === 1 ? suit : "#942c72", 3);
    line(-24, 9 + lift, -31, fy + 1, "#432c66", 3);
    poly(dark, -30, fy, -34, fy + 7, -44, fy + 8, -41, fy + 2, -42, fy - 2);
    poly(suit, -32, fy + 2, -35, fy + 5, -41, fy + 6, -38, fy + 2);
  }
  oval(-8, 5, 14, 10, dark);
  oval(-9, 4, 12, 8, suit);
  box(-17, 4, 14, 8, hair);
  oval(-16, -3, 12, 6, dark);
  oval(-16, -3, 10, 4, "#ffa334");
  box(-24, -5, 17, 3, "#fff589");
  box(-21, -7, 3, 9, ink);
  box(-13, -7, 3, 9, ink);
  // Ponytail, tie and turtle clip
  oval(-6, -16, 10, 8, dark);
  oval(-15, -16 + d, 11, 7, dark);
  oval(-21, -13 + d, 9, 6, dark);
  oval(-7, -16, 8, 6, hair);
  oval(-15, -16 + d, 10, 5, hair);
  oval(-22, -14 + d, 7, 5, hair);
  line(-24, -16 + d, -16, -20 + d, "#60417c", 2);
  box(-8, -21, 5, 11, suit);
  oval(11, -4, 18, 18, dark);
  oval(11, -4, 16, 16, hair);
  oval(12, -1, 15, 14, "#c26558");
  oval(13, -1, 14, 13, skin);
  oval(5, -14, 9, 6, hair);
  oval(18, -14, 8, 6, hair);
  line(10, -16, 0, -9, hair, 4);
  line(14, -16, 24, -9, hair, 4);
  box(3, -18, 6, 2, "#594576");
  box(0, -16, 4, 2, "#594576");
  box(16, -19, 5, 2, "#594576");
  oval(-4, -12, 5, 4, dark);
  oval(-4, -12, 3, 2, "#8dd956");
  box(-1, -14, 2, 2, "#cff474");
  box(-5, -13, 2, 2, "#36a158");
  // Mask
  box(-5, -6, 9, 5, suit);
  oval(14, -3, 17, 10, dark);
  box(0, -10, 28, 15, dark);
  oval(14, -3, 15, 9, suit);
  box(1, -10, 27, 14, suit);
  box(4, -11, 20, 1, shine);
  for (const x of [7, 21]) {
    oval(x, -3, 7, 7, ink);
    oval(x, -3, 6, 6, "#4cc4ef");
    oval(x, -2, 6, 5, "#b5f5fc");
    eye(x + 1, -2, blink);
    if (!blink) box(x, -1, 3, 2, colors.eyes || "#14936d");
    line(x - 5, -4, x - 2, -7, white, 2);
  }
  box(3, 5, 4, 2, "#ff7972");
  box(21, 5, 4, 2, "#ff7972");
  smile(13, 6);
  line(3, 10, 10, 9, ink, 3);
  oval(6, 10, 4, 4, ink);
  box(4, 8, 4, 3, "#749cca");
  line(-5, 11, 4, 15 - d / 2, dark, 7);
  line(-5, 12, 4, 16 - d / 2, suit, 4);
  oval(10, 18 - round(d / 2), 5, 4, dark);
  oval(10, 18 - round(d / 2), 3, 2, skin);
}
const frames = {};
function actor(type, x, y, size = 1, flip = false, rotation = 0, phase = t, colors = {}) {
  const f = Math.floor(phase * 6) % 4,
    blink = phase % 4.1 > 3.92,
    id = type + f + blink + JSON.stringify(colors);
  if (!frames[id])
    frames[id] = layer(96, 60, () => at(48, 30, () => ({ turtle, shark, diver })[type](f, blink, colors)));
  stamp(frames[id], x, y, size, flip, rotation);
}
