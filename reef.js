"use strict";
// Seeded reef tiles keep the coastline fixed while the camera scrolls. REEF-01, REEF-03
function rng(seed) {
  let val = seed;
  return () => {
    val = (Math.imul(val, 1664525) + 1013904223) >>> 0;
    return val / 4294967296;
  };
}
function gradient(y, h, colors) {
  const g = c.createLinearGradient(0, y, 0, y + h);
  colors.forEach((k, i) => {
    g.addColorStop(i / (colors.length - 1), k);
  });
  return g;
}
function fan(x, y, s, palette, seed = 53) {
  const r = rng(seed);
  const segments = [];
  function arm(X, Y, a, n, l) {
    const dx = round(X + sin(a) * l),
      dy = round(Y - cos(a) * l);
    segments.push([X, Y, dx, dy, n]);
    if (n > 0) {
      arm(dx, dy, a * 0.65 + r() * 0.6 - 0.3, n - 1, l * 0.82);
      arm(dx, dy, a * 0.75 + (r() < 0.5 ? 1 : -1) * (0.55 + r() * 0.6), n - 1, l * 0.74);
    }
  }
  for (let i = -1; i <= 1; i++) arm(x, y, i * 0.86, 3, s * (0.85 + r() * 0.42));
  for (let j = 0; j < 3; j++)
    for (const [a, b, X, Y, n] of segments) {
      const w = n + 4 - j * 2;
      if (w < 1) continue;
      const off = round(w / 2) + j;
      line(a - off, b - off, X - off, Y - off, palette[j], w);
    }
}
function leaves(x, y, size, r, colors) {
  for (let i = -3; i <= 3; i++) {
    const h = (0.55 + 0.5 * r()) * size,
      w = h * (i * 0.29),
      a = r() * 6;
    for (let j = 0; j <= h; j++) {
      const f = j / h,
        b = round(1 + (sin(f * 3.14) * h) / 10),
        u = x + w * f * f + ((sin(a + f * 7) * h) / 10) * f;
      box(u - b, y - j, b * 2, 1, colors[0]);
      box(u, y - j, b, 1, colors[1]);
      if (j > h * 0.64) box(u, y - j, b, 1, colors[2]);
    }
  }
}
const kelp = ["#087c82", "#09bf89", "#8ee856"],
  aqua = ["#07538b", "#009ca4", "#3ef1ce"],
  coral = ["#a62568", "#ff465d", "#ff9c78"],
  orchid = ["#6b278d", "#da45bb", "#ff96db"],
  lemon = ["#d85037", "#ff9428", "#ffe455"];
function tubes(x, y, r, colors) {
  for (let j = -1; j <= 1; j++) {
    const h = round(9 + r() * 16),
      X = x + j * 7;
    line(x + j * 4 - 4, y - 4, X - 4, y - h, colors[0], 8);
    line(x + j * 4 - 3, y - 4, X - 3, y - h, colors[1], 5);
    line(x + j * 4 - 2, y - 4, X - 2, y - h, colors[2], 2);
    oval(X, y - h, 5, 3, colors[2]);
    oval(X, y - h, 3, 1, colors[0]);
  }
}
function rock(x, y, w, h, r) {
  const shades = ["#0b2055", "#233272", "#244a91", "#2065a9", "#2597b2", "#54dcca"];
  oval(x, y, w, h, shades[0]);
  oval(x, y - h * 0.16, w - 1, round(h * 0.82), shades[1]);
  for (let i = 0; i < 4; i++) {
    const a = round(w * (0.96 - i * 0.09));
    for (let j = -a; j <= a; j++) {
      const q = Math.sqrt(1 - (j / w) ** 2),
        top = round(y - h * q),
        bottom = round(y - h * q * (i * 0.22 + 0.15) + sin(j * 0.37 + i) * 2 + r() * 2);
      box(x + j, top, 1, Math.max(1, bottom - top), shades[i + 2]);
    }
  }
  for (let i = 0; i < w; i++) {
    const u = (r() - 0.5) * 1.65;
    box(
      x + w * u,
      y + h * (r() - 0.58) * Math.sqrt(1 - u * u),
      1 + r() * 3,
      1 + r() * 2,
      shades[Math.floor(r() * 4)],
    );
  }
}
function starfish(x, y, s, k) {
  at(
    x,
    y,
    () => {
      for (let i = 0; i < 5; i++) {
        const a = i * Math.PI * 0.4;
        line(-1, 0, sin(a) * 7 - 1, -cos(a) * 7, "#ac4568", 3);
        line(-1, -1, sin(a) * 7 - 1, -cos(a) * 7 - 1, k, 3);
        box(sin(a) * 4, -cos(a) * 4, 1, 1, white);
      }
      oval(0, 0, 3, 3, k);
      box(-1, -1, 2, 1, white);
    },
    s,
  );
}
function reefTile(seed, tall) {
  return layer(164, 160, () => {
    const r = rng(seed);
    if (tall) {
      leaves(48, 99, 87, r, aqua);
      leaves(95, 103, 54, r, kelp);
      fan(65, 85, 15, coral, seed);
      rock(46, 100, 44, 31, r);
      tubes(39, 79, r, orchid);
    }
    for (let i = 0; i < 7; i++) leaves(30 + i * 17, 131, 30 + r() * 46, r, i % 2 ? kelp : aqua);
    fan(110, 122, 13, seed % 2 ? orchid : coral, seed + 9);
    fan(48, 129, 12, lemon, seed + 11);
    for (let i = 0; i < 5; i++) rock(30 + 25 * i, 131 + r() * 12, 25, round(15 + r() * 16), r);
    tubes(73, 121, r, seed % 2 ? lemon : orchid);
    leaves(90, 136, 36, r, aqua);
    fan(36, 136, 10, seed % 2 ? coral : orchid, seed + 3);
    for (let i = 0; i < 4; i++) rock(27 + i * 33, 155, 26, round(10 + r() * 11), r);
    leaves(50, 161, 28, r, kelp);
    leaves(125, 162, 28, r, kelp);
    starfish(104, 142, 1, seed % 2 ? "#ff6863" : "#ffa92e");
  });
}
const reefs = [reefTile(42, true), reefTile(87, true), reefTile(29, false), reefTile(8, false)];
const ridges = [0, 1, 2].map((i) =>
  layer(600, 200, () => {
    const r = rng(100 + i),
      color = ["#127fb3", "#105ba0", "#153988"][i];
    for (let j = 0; j < 28; j++) {
      const x = j * 24 - 25,
        y = round(76 + (1 + sin(x / 48 + i * 2)) * 29 + r() * 17);
      oval(x, y, 22, round(10 + r() * 25), color);
      box(x - 22, y, 45, 180, color);
      if (r() > 0.43) fan(x, y - 7, 6 + r() * 8, [color, color, color], j + 9);
      else leaves(x, y, 22 + r() * 35, r, [color, color, color]);
    }
  }),
);
function water(camera, depth, home = false) {
  const surface = home ? round(H * 0.09) : round(15 - depth * 0.45);
  box(
    0,
    0,
    W,
    H,
    gradient(surface, H - surface, ["#58efea", "#14cddd", "#0898cb", "#096aba", "#124199", "#152961"]),
  );
  if (surface > 0) {
    box(0, 0, W, surface, gradient(0, surface, ["#49c7ff", "#a1f9fc"]));
    const r = rng(115);
    for (let i = 0; i < 13; i++) {
      const x = ((i * 87 + t * 1.7) % (W + 80)) - 40;
      const w = 8 + round(r() * 16),
        y = round(surface * (0.22 + 0.65 * r()));
      oval(x, y, w, 2, "#ddffff");
      oval(x + 3, y - 2, w / 2, round(r() * 6), "#ddffff");
      box(x - w, y, 2 * w, 2, "#fffdea");
    }
  }
  const r = rng(119);
  c.save();
  c.globalAlpha = 0.095;
  for (let i = 0; i < 14; i++) {
    const x = (r() * W * 1.5 + camera * -0.11 + sin(t * 0.33 + i) * 7 + W * 1.5) % (W * 1.5);
    const w = 4 + r() * 26;
    poly("#edffff", x, surface, x + w, surface, x - H * 0.52 + w * 1.6, H, x - H * 0.52, H);
  }
  c.restore();
  if (surface > -30) {
    box(0, surface, W, 3, "#ecffff");
    for (let i = 0; i < 300; i++) {
      const x = r() * (W + 60) - 35 + sin(t * 1.4 + i) * 6,
        y = surface + round(r() ** 2 * 24);
      box(
        x,
        y,
        2 + r() * 21,
        1 + r(),
        ["#eaffff", "#92ffe8", "#4fe8ef", "#7afafa", "#16c6df"][
          Math.min(4, Math.floor((y - surface) * 0.26 + r() * 2))
        ],
      );
    }
  }
  for (let i = 0; i < 3; i++) {
    const offset = -(camera * (0.13 + 0.15 * i)) % 600;
    c.globalAlpha = [0.31, 0.52, 0.73][i];
    const y = H * (0.54 + 0.12 * i) - 100 + Math.max(0, 100 - depth) * 0.24;
    for (let x = offset - 600; x < W; x += 600) {
      c.drawImage(ridges[i], round(x), round(y));
      box(x, y + 200, 600, H, ridgesColor(i));
    }
  }
  c.globalAlpha = 1;
  if (!home && depth + H > 500) {
    box(0, 0, W, H, gradient(465 - depth, 570, ["#26136700", "#3224766b", "#140f58b6"]));
  }
  for (let i = 0; i < 115; i++) {
    const x = (r() * W * 2 + W * 10 - camera * 0.36 + sin(t + i) * 2) % W,
      y = (r() * H * 3 + H * 1000 - t * (1 + r() * 3)) % H;
    box(x, y, i % 7 ? 1 : 2, 1, "#c7ffff8c");
  }
  for (let i = 0; i < 21; i++) {
    const x = (r() * W * 2 + W * 10 - camera * 0.42 + sin(t * 1.3 + i) * 4) % W,
      y = (r() * H * 2 + H * 10000 - t * (4 + r() * 7)) % H;
    if (y > surface + 5) bubble(x, y, 2 + (i % 3));
  }
}
function ridgesColor(i) {
  return ["#127fb3", "#105ba0", "#153988"][i];
}
const fishColors = [
  ["#e24439", "#ff9336", "#ffe568"],
  ["#195cd0", "#4daafa", "#fbe942"],
  ["#bd295b", "#fc5895", "#ffe0a2"],
  ["#00778d", "#35ebc4", "#fff486"],
];
function fish(x, y, i, size = 1, left = false, angle = 0) {
  c.save();
  c.translate(round(x), round(y));
  c.rotate(angle);
  c.scale(left ? -size : size, size);
  const [a, b, k] = fishColors[i % 4],
    d = round(2 * sin(9 * t + i));
  poly(a, -5, 0, -12 + d, -5, -11 + d, 6);
  poly(k, -6, 0, -11 + d, -3, -10 + d, 4);
  oval(-1, -3, 4, 3, a);
  oval(0, 0, 8, 5, ink);
  oval(0, 0, 7, 4, a);
  oval(1, -1, 6, 3, b);
  oval(2, 2, 4, 1, k);
  box(-4, -3, 2, 7, i % 2 ? k : white);
  box(0, -3, 1, 6, k);
  box(3, -2, 3, 3, ink);
  box(4, -2, 1, 1, white);
  c.restore();
}
function gem(x, y, i = 0, s = 1) {
  const [a, b, d] = i ? ["#038367", "#10de8e", "#9affd0"] : ["#a31c52", "#ff275a", "#ff8e9c"];
  at(
    x,
    y,
    () => {
      poly(ink, -9, -2, -5, -8, 5, -8, 10, -2, 0, 10);
      poly(a, -7, -2, -4, -6, 4, -6, 8, -2, 0, 8);
      poly(b, -4, -2, 5, -2, 0, 7);
      poly(d, -7, -2, -4, -6, 4, -6, 7, -2);
      poly(white, -5, -2, -3, -5, 0, -5, -2, -2);
      box(1, -4, 3, 2, b);
    },
    s,
  );
}
function clam(x, y, open, i) {
  const h = open ? 13 : round(4 + sin(t * 2 + i) * 2);
  oval(x, y + 4, 19, 4, "#19326c77");
  oval(x, y - h, 16, 10, ink);
  oval(x, y - h, 14, 8, "#d163bd");
  for (let j = -2; j <= 2; j++) {
    line(x - 1, y - h + 6, x + j * 6 - 1, y - h - 7 + abs(j) * 2, "#ffc4e5", 3);
    oval(x + j * 6, y - h - 6 + abs(j) * 2, 3, 2, "#ffb5e5");
  }
  oval(x, y, 17, 7, ink);
  oval(x, y, 15, 5, "#994193");
  oval(x, y + 1, 13, 3, "#fa78ab");
  if (!open) gem(x, y - h - 1, i, 1);
  for (let j = -2; j <= 2; j++) oval(x + j * 6, y + 5 - abs(j), 3, 3, "#ffacdb");
  if (!open) sparkle(x + 9, y - 13, round(2 + sin(t * 4)));
}

// Coral pillars tie the clams and nesting ledge to the sea floor.
const pillars = [0, 1, 2].map((i) =>
  layer(152, 480, () => {
    const r = rng(57 + i);
    for (let y = 34; y < 490; y += 24) {
      const x = round(73 + sin(y * 0.061) * 7);
      rock(x, y + 4, round(35 + r() * 19), 28, r);
      if (y % 4 === 2) rock(x + round(r() * 42 - 21), y + 12, 24, 17, r);
    }
    for (let j = 0; j < 5; j++) {
      const side = j % 2 ? 1 : -1,
        y = 36 + 76 * j;
      leaves(76 + side * 37, y + 15, 41, r, j % 2 ? aqua : kelp);
      fan(76 + side * 33, y + 15, 9, [orchid, lemon, coral][(i + j) % 3], j * 72 + 30);
      if (j % 2 === 0) tubes(76 - side * 35, y + 7, r, [lemon, orchid, coral][i]);
      rock(76 - side * 29, y + 13, 16, 9, r);
      starfish(76 + side * 8, y + 8, 1.1, [gold, "#ff8186", "#faa530"][i]);
    }
  }),
);
const shelf = layer(390, 405, () => {
  const r = rng(131);
  for (let j = 0; j < 10; j++) {
    const x = 25 + j * 31,
      y = 48 + Math.max(0, j - 5) ** 2 * 9;
    for (let b = 390; b >= y; b -= 24) rock(x, b, 27, 22, r);
    if (j % 2 === 0) leaves(x + 14, y + 67, 38, r, aqua);
    if (j % 3 === 0) fan(x + 16, y + 95, 14, coral, j + 26);
    if (j % 3 === 1) tubes(x, y + 48, r, lemon);
  }
  for (let x = 0; x < 298; x++) {
    const y = round(30 + Math.max(0, (x - 178) / 31) ** 2 * 9 + sin(x * 0.11) * 2);
    box(x, y, 1, 18 + r() * 7, "#237087");
    box(x, y - 3, 1, 12 + r() * 5, "#db8a50");
    box(x, y - 4, 1, 9 + r() * 3, "#ffce74");
    box(x, y - 4, 1, 5 + r() * 2, "#ffeda1");
  }
  leaves(21, 39, 50, r, kelp);
  leaves(258, 103, 40, r, kelp);
  leaves(137, 69, 27, r, kelp);
  for (let i = 1; i < 5; i++)
    starfish(
      49 * i,
      22 + sin(i) * 2 + (i === 4 ? 3 : 0),
      1.2,
      [gold, white, "#ff8525", "#ff5e55", "#bb68fb"][i],
    );
});
function eel(x, y) {
  const d = sin(t * 2) * 5;
  for (let j = 0; j < 18; j++) {
    const q = x + sin(j * 0.25 + t) * 4;
    oval(q, y - j, 4, 4, "#294273");
    oval(q, y - j, 3, 3, "#22bbaf");
  }
  oval(x + d, y - 19, 9, 6, ink);
  oval(x + d, y - 19, 8, 5, "#68d266");
  box(x + d - 5, y - 22, 3, 3, ink);
  box(x + d - 5, y - 22, 1, 1, white);
  box(x + d - 8, y - 17, 5, 1, ink);
}

// REEF-08. Landmarks in the eastern ruins and luminous water below the original reef.
const arch = layer(260, 225, () => {
  for (const x of [25, 203]) {
    for (let j = 0; j < 10; j++) {
      const a = x + round(sin(j * 5) * 2),
        y = 42 + j * 17;
      box(a, y, 33, 18, night);
      box(a + 2, y + 1, 29, 15, "#335590");
      box(a + 4, y + 1, 6, 15, "#4a95b7");
      box(a + 12, y + 3, 15, 2, "#4377aa");
      if (j % 3 === 0) sparkle(a + 17, y + 7, 3, "#79ffe2");
    }
    box(x - 7, 38, 48, 13, ink);
    box(x - 6, 39, 46, 6, "#509bb8");
    box(x - 8, 204, 50, 14, ink);
    box(x - 7, 205, 48, 5, "#497fa2");
    leaves(x + 17, 217, 53, rng(x), kelp);
  }
  poly(ink, 9, 39, 132, 0, 253, 39);
  poly("#4486a5", 20, 36, 132, 5, 242, 36);
  poly("#194173", 51, 33, 132, 10, 211, 33);
  box(17, 36, 229, 4, "#38c9b2");
  starfish(131, 23, 1.4, "#ffbc67");
});
function jelly(x, y, k) {
  const r = round(13 + sin(t * 3 + x) * 2);
  for (let i = -2; i <= 2; i++) {
    for (let j = 0; j < 26; j++)
      box(x + i * 4 + sin(j * 0.3 + t * 3 + i) * 3, y + 4 + j, 2, 2, j % 6 ? k : white);
  }
  oval(x, y, r + 5, 15, "#70f8ff27");
  oval(x, y, r + 1, 11, ink);
  oval(x, y, r, 10, k);
  oval(x - 3, y - 5, 6, 3, "#ffffff66");
  box(x - 6, y - 6, 4, 2, white);
  for (let i = -1; i <= 1; i++) oval(x + i * 7, y + 7, 4, 3, "#ffdef7");
  box(x - 5, y - 1, 2, 4, ink);
  box(x + 4, y - 1, 2, 4, ink);
  box(x - 1, y + 2, 3, 1, ink);
}
function oceanLife() {
  for (const [x, y] of [
    [2710, 188],
    [3690, 547],
    [4710, 345],
    [4110, 869],
  ]) {
    if (abs(x - camX - W / 2) < W / 2 + 145) stamp(arch, x, y + 98);
  }
  for (let i = 0; i < 25; i++) {
    const x = 355 + i * 189 + sin(t * 0.51 + i) * 26,
      y = 628 + ((i * 237) % 360) + sin(t + 2 * i) * 17;
    if (x < camX - 26 || x > camX + W + 26 || y < camY - 36 || y > camY + H + 26) continue;
    jelly(round(x), round(y), ["#ff82d6", "#35dcf3", "#ac98fe"][i % 3]);
  }
  if (camY + H > 675) {
    for (let i = 0; i < 90; i++) {
      const x = (i * 467) % worldW;
      if (x < camX || x > camX + W) continue;
      sparkle(x, 693 + ((i * 47) % 358), round(1 + sin(t * 2 + i)), "#85fbf3");
    }
  }
}
