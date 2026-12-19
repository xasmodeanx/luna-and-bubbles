"use strict";
// REEF-04. Rooms and the pool share a navigation strip with one clear way back to the reef.
const places = ["Tunnel", "Lounge", "Bedroom", "Pool", "TV", "Desk", "Gear"];
const teal = "#38ffeb";
const palaceArt = layer(238, 216, () =>
  at(119, 202, () => {
    function tower(x, y, w) {
      box(x - w, y, w * 2, -y, "#0a112c");
      box(x - w + 3, y, w - 2, -y, "#252456");
      box(x - w + 4, y, 2, -y, "#464889");
      poly(night, x - w - 7, y + 3, x, y - w * 2 - 8, x + w + 7, y + 3);
      poly("#363277", x - w - 3, y - 1, x, y - w * 2 - 4, x, y - 1);
      box(x - w - 3, y - 2, w * 2 + 6, 2, "#6575a5");
      box(x - w, y + 3, w * 2, 2, "#604879");
      sparkle(x, y - w * 2 - 6, 3, gold);
      for (let j = y + 13; j < -6; j += 26) {
        oval(x, j, 7, 9, "#194579");
        oval(x, j, 4, 7, "#17999f");
        oval(x, j, 3, 6, teal);
        box(x, j - 6, 1, 13, ink);
        box(x - 4, j, 9, 1, ink);
        box(x - 6, j + 8, 13, 2, "#7a65ab");
      }
    }
    tower(-44, -89, 17);
    tower(44, -89, 17);
    tower(0, -120, 23);
    box(-78, -65, 156, 65, "#16153c");
    for (let i = -6; i <= 6; i++) {
      box(i * 12 - 5, -71, 9, 12, "#252456");
      box(i * 12 - 5, -71, 9, 2, "#6360a5");
    }
    for (const i of [-2, -1, 1, 2]) tower(i * 37, i % 2 ? -53 : -77, 18);
    oval(0, -19, 25, 29, "#4b508c");
    oval(0, -19, 21, 26, teal);
    oval(0, -19, 18, 23, night);
    for (let i = 0; i < 5; i++) bubble(i * 7 - 12, -25 + (i % 2) * 5, 2 + (i % 3));
    // A single metallic statue with crystal swirls and inset gems.
    actor("turtle", -13, -185, 0.48, false, -2.2, 0);
    actor("shark", 15, -184, 0.46, true, 0.82, 0);
    for (let i = 0; i < 3; i++) {
      box(-20 + i * 4, -175 - i * 3, 40 - 8 * i, 2, [gold, "#c9dffa", "#76fff9"][i]);
    }
    gem(0, -180, 0, 0.55);
  }),
);
function castle(x, y, s) {
  stamp(palaceArt, x, y - 94 * s, s);
}
function furniture(x, y) {
  at(x, y, () => {
    // Kitchen and counter
    box(-118, -37, 62, 40, "#122042");
    box(-115, -33, 57, 34, "#99658b");
    box(-118, -37, 62, 6, "#ffeab2");
    for (let i = 0; i < 3; i++) {
      box(-113 + i * 18, -27, 16, 24, "#523b65");
      box(-109 + i * 18, -24, 8, 2, gold);
    }
    box(-111, -51, 3, 15, "#86d5e8");
    box(-111, -52, 10, 3, "#a6ffff");
    box(-103, -51, 2, 6, white);
    oval(-75, -41, 10, 4, teal);
    oval(-78, -46, 4, 4, pink);
    oval(-72, -45, 4, 4, gold);
    // TV and diving show
    box(79, -28, 6, 20, night);
    box(66, -13, 32, 4, night);
    box(49, -67, 66, 48, night);
    box(53, -63, 58, 38, "#1692c5");
    fish(66, -38, 0, 0.73);
    actor("diver", 89, -47, 0.38, true, 0, t, data.colors);
    box(104, -23, 4, 2, teal);
    // Leather couch
    panel(-50, -41, 90, 42, night);
    panel(-47, -38, 84, 36, "#793947");
    for (let i = 0; i < 3; i++) {
      panel(-45 + i * 27, -37, 25, 26, "#be6555");
      box(-43 + i * 27, -35, 19, 2, "#ed9970");
      panel(-45 + i * 27, -14, 26, 11, "#e28663");
    }
    for (const i of [-1, 1]) panel(-11 + i * 43, -24, 12, 23, "#9a4146");
    // Low table and remote
    box(-19, 14, 5, 13, ink);
    box(28, 14, 5, 13, ink);
    panel(-27, 8, 70, 9, "#762e52", 3);
    box(-25, 8, 65, 4, "#ffbc77");
    box(2, 5, 14, 5, night);
    box(4, 6, 3, 2, pink);
    box(8, 6, 6, 2, white);
  });
}
function painting(x, y, size) {
  box(x - 3, y - 3, size * 64 + 6, size * 40 + 6, "#eda44b");
  box(x, y, size * 64, size * 40, "#fffce7");
  data.art.forEach((n, i) => {
    if (n) box(x + (i % 64) * size, y + Math.floor(i / 64) * size, size, size, paintColors[n]);
  });
}
function bedroom(x, y) {
  at(x, y, () => {
    panel(-115, -37, 95, 43, night);
    panel(-107, -24, 94, 26, "#2a2450");
    for (const i of [0, 1]) {
      panel(-109 + 26 * i, -31, 26, 14, "#080d22");
      box(-106 + 26 * i, -30, 18, 1, "#5e597e");
    }
    panel(-114, -17, 108, 17, "#0b0e20");
    box(-110, -16, 98, 3, "#3f4167");
    box(-15, -14, 4, 12, "#c458b7");
    box(15, -34, 49, 6, "#ffc674");
    box(18, -28, 4, 30, ink);
    box(58, -28, 4, 30, ink);
    for (let i = 0; i < 5; i++) box(44 + 3 * i, -48 + sin(i) * 3, 2, 14, paintColors[i + 3]);
    box(43, -41, 16, 7, "#00bba1");
    box(23, -36, 16, 3, white);
    panel(73, -75, 41, 77, night);
    box(76, -71, 35, 68, "#734777");
    box(92, -70, 2, 65, "#e0a172");
    box(87, -37, 11, 3, gold);
    painting(-98, -83, 1);
  });
}
function palace() {
  const x = round(W / 2),
    y = round(H / 2);
  if (mode === "Desk") {
    desk();
    return;
  }
  if (mode === "Gear") {
    gear();
    return;
  }
  if (mode === "Tunnel") {
    water(0, 172);
    for (const dir of [-1, 1]) {
      box(0, dir === 1 ? y + 40 : 0, W, y - 39, night);
      box(0, y + dir * 40, W, 2, teal);
    }
    const p = clamp((t - arrival) / 2, 0, 1);
    for (let i = 0; i < 12; i++) box((i * 76 + W * 4 - p * W) % (W + 75), y - 38, 5, 78, "#6afcf654");
    actor("diver", p * (W + 72) - 15, y, 1, false, 0, t, data.colors);
    actor("turtle", p * (W + 72) - 74, y + 9, 0.7);
    text("Secret pool tunnel", x, y - 69, gold, 2);
    if (p >= 1) change("Pool");
    return;
  }
  if (mode === "TV") {
    water(t * 32, 65);
    actor("diver", x + 42, y - 23, 1, false, -0.1, t, data.colors);
    fish(x - 54, y - 17, 3, 1.6);
    text("Reef TV", x, y - 109, gold, 2);
    const idx = shells.findIndex((_, i) => !data.taken.includes(i));
    const clue = [
      "by the nest",
      "above the red coral",
      "below the shark crossing",
      "over the twin fans",
      "east of the palace",
      "up in the sunbeams",
      "among the deep corals",
      "high on the far reef",
      "near the sandy bottom",
      "at the very end of the reef",
    ];
    panel(x - 136, y + 7, 272, 62, night);
    text(idx < 0 ? "Luna found every gem!" : "Look for a glowing clam", x, y + 17);
    text(idx < 0 ? "What a dive!" : `${clue[idx]}!`, x, y + 32, gold);
    text(idx < 0 ? "Time for another swim." : "I marked it for you!", x, y + 49);
    pill("Back", x, y + 96, () => change("Lounge"), 90, true);
    if (idx >= 0) autoTarget = idx;
    return;
  }

  box(0, 0, W, H, gradient(0, H, ["#181748", "#3a3371", "#634581"]));
  for (let i = -4; i <= 4; i++) {
    box(x + i * 76, 0, 3, H, "#2e265c");
    box(x + i * 76 + 3, 0, 1, H, "#635b9b");
  }
  const floorY = y + 32;
  box(0, floorY, W, H, "#382856");
  for (let i = 0; i < H; i += 11) box(0, floorY + i, W, 2, "#724876");
  const s = Math.min(1.55, (W - 12) / 250, H / 277);
  at(
    x,
    floorY,
    () => {
      oval(0, -69, 38, 38, night);
      oval(0, -69, 35, 35, "#997ac5");
      oval(0, -69, 32, 32, "#1664af");
      oval(0, -78, 30, 22, "#10b5d0");
      fish(sin(t) * 11, -78, 0);
      bubble(16, -92, 3);
      bubble(-16, -61, 3);
      box(-1, -101, 3, 65, ink);
      box(-32, -71, 64, 3, ink);
      if (mode === "Lounge") furniture(0, 0);
      if (mode === "Bedroom") bedroom(0, 0);
      if (mode === "Pool") {
        oval(0, -4, 119, 30, night);
        oval(0, -6, 114, 27, teal);
        oval(0, -5, 108, 23, "#087ac1");
        for (let i = -4; i <= 4; i++) bubble(i * 20, -4 + sin(t + i) * 6, 3);
        actor("turtle", sin(t) * 50, -15 + sin(t * 3) * 6, 0.96, cos(t) < 0);
        actor("shark", -sin(t) * 56, 5, 0.62, cos(t) > 0);
      }
    },
    s,
  );
  text("Moonlight Palace", x, 12, gold, 2);
  text(mode === "Lounge" ? "Living room" : mode === "Pool" ? "Bubbles' pool" : mode, x, 33, white);
  if (mode === "Lounge") pill("Watch TV", x, H - 71, () => change("TV"), 106, true);
  if (mode === "Bedroom") {
    pill("Draw", x - 52, H - 71, () => change("Desk"), 90, true);
    pill("Dress up", x + 52, H - 71, () => change("Gear"), 90, true);
  }
  const choices = [
    ["Living room", "Lounge"],
    ["Bedroom", "Bedroom"],
    ["Pool", "Pool"],
  ].filter(([, target]) => target !== mode);
  choices.forEach(([label, target], i) => {
    pill(label, x + (i - 1) * 91, H - 26, () => change(target), 86);
  });
  pill(
    "Dive out",
    x + 91,
    H - 26,
    () => {
      data.x = gate.x + 46;
      data.y = gate.y;
      change("sea");
      storeGame();
    },
    86,
    true,
  );
}
const paintColors = [
  "#fffce7",
  "#171632",
  "#a76445",
  "#f84250",
  "#ff9524",
  "#ffdf4e",
  "#94db45",
  "#0aba7a",
  "#13ebdb",
  "#1bb6ff",
  "#4164df",
  "#803abf",
  "#ed4eac",
  "#ffabc1",
  "#aaa8c9",
  "#ffffff",
];
let paintIndex = 12,
  tool = 0;
const tools = ["Crayon", "Marker", "Pencil", "Paint", "Erasable pen", "Erasable marker"];
function board() {
  const size = Math.min(7, Math.floor(Math.min((W - 22) / 64, (H - 119) / 40)));
  return { size, x: round(W / 2 - size * 32), y: round((H - size * 40 - 62) / 2) };
}
function desk() {
  const b = board(),
    x = W / 2;
  box(0, 0, W, H, "#302654");
  painting(b.x, b.y, b.size);
  text("My art desk", x, 9, gold);
  for (let i = 0; i < 16; i++) {
    const a = round(x + (i - 7.5) * 17);
    button(
      i ? `Color ${i}` : "Eraser",
      a,
      H - 72,
      17,
      18,
      () => {
        paintIndex = i;
      },
      () => {
        box(a - 8, H - 80, 16, 16, i === paintIndex ? gold : ink);
        box(a - 6, H - 78, 12, 12, paintColors[i]);
        if (!i) text("X", a, H - 75, ink, 1, null);
      },
    );
  }
  pill(
    "<",
    x - 69,
    H - 46,
    () => {
      tool = (tool + 5) % 6;
    },
    30,
  );
  text(tools[tool], x, H - 49);
  pill(
    ">",
    x + 69,
    H - 46,
    () => {
      tool = (tool + 1) % 6;
    },
    30,
  );
  pill(
    "Undo",
    x - 56,
    H - 17,
    () => {
      if (undo.length) data.art = undo.pop();
    },
    64,
  );
  pill(
    "Hang picture",
    x + 43,
    H - 17,
    () => {
      storeGame();
      change("Bedroom");
      say("On your bedroom wall!");
    },
    110,
    true,
  );
}
const undo = [];
function drawAt(px, py, down) {
  const b = board(),
    x = Math.floor((px - b.x) / b.size),
    y = Math.floor((py - b.y) / b.size);
  if (x < 0 || y < 0 || x >= 64 || y >= 40) {
    drawPoint = null;
    return;
  }
  if (down) {
    undo.push([...data.art]);
    if (undo.length > 25) undo.shift();
  }
  const [a, d] = drawPoint || [x, y],
    steps = Math.max(1, abs(a - x), abs(d - y)),
    r = paintIndex ? [1, 1, 0, 2, 0, 1][tool] : 2;
  for (let j = 1; j <= steps; j++)
    for (let u = -r; u <= r; u++)
      for (let v = -r; v <= r; v++) {
        const X = round(a + ((x - a) * j) / steps) + u,
          Y = round(d + ((y - d) * j) / steps) + v;
        if (X >= 0 && Y >= 0 && X < 64 && Y < 40 && (tool || !paintIndex || Math.random() > 0.14))
          data.art[X + Y * 64] = paintIndex;
      }
  drawPoint = [x, y];
}
function gear() {
  water(0, 185);
  const x = W / 2,
    y = H / 2;
  text("Dressing room", x, y - 131, gold, 2);
  actor("diver", x, y - 66, 1.63, false, 0, t, data.colors);
  const options = {
    hair: [original.hair, "#68433d", "#ffe898", "#ad482b", "#854997"],
    skin: [original.skin, "#ffd5a3", "#d99363", "#aa654b", "#77433b"],
    eyes: [original.eyes, "#0ecaff", "#885630", "#ac75ff", "#ff4c93"],
    suit: [original.suit, "#6943c4", "#29c1fb", "#e94441", "#20e198"],
  };
  Object.entries(options).forEach(([prop, cols], i) => {
    const by = y - 6 + i * 26;
    text(prop, x - 87, by - 4);
    cols.forEach((k, j) => {
      const X = x - 40 + j * 35;
      button(
        `${prop} ${j + 1}`,
        X,
        by,
        29,
        24,
        () => {
          data.colors[prop] = k;
        },
        () => {
          panel(X - 13, by - 11, 26, 22, data.colors[prop] === k ? gold : ink);
          box(X - 9, by - 7, 18, 14, k);
        },
      );
    });
  });
  pill(
    "Done",
    x,
    y + 111,
    () => {
      storeGame();
      change("Bedroom");
    },
    100,
    true,
  );
}
