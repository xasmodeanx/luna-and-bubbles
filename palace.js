"use strict";
// REEF-04. Rooms and the pool share a navigation strip with one clear way back to the reef.
const extensions = [
  "Guest room",
  "Music room",
  "Aquarium",
  "Moon Room",
  "Starfish Cinema",
  "Seashell Bakery",
];
const places = ["Tunnel", "Lounge", "Bedroom", "Pool", "TV", "Desk", "Gear", "Rooms", ...extensions];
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
  if (mode === "Rooms") {
    roomList(x, y);
    return;
  }
  if (extensions.includes(mode)) {
    visitRoom(x, y);
    return;
  }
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
    let idx = shells.findIndex((_, i) => !data.taken.includes(i) && !waitSeconds(i));
    if (idx < 0) idx = shells.findIndex((_, i) => !waitSeconds(i));
    const clue = [
      "by the nest",
      "above the red coral",
      "below the shark crossing",
      "over the twin fans",
      "east of the palace",
      "up in the sunbeams",
      "among the deep corals",
      "high on the far reef",
      "below the shark crossing",
      "at the edge of the coral reef",
    ];
    panel(x - 136, y + 7, 272, 62, night);
    const hint =
      idx < 0
        ? "Give them a few seconds"
        : clue[idx] || (shells[idx][1] > 600 ? "in the jellyfish depths" : "on the eastern reef");
    text(idx < 0 ? "More gems are growing!" : "Look for a glowing clam", x, y + 17);
    text(`${hint}!`, x, y + 32, gold);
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
  if (mode === "Lounge") pill("Watch TV", x - 55, H - 71, () => change("TV"), 92, true);
  if (mode === "Bedroom") {
    pill("Draw", x - 95, H - 71, () => change("Desk"), 74, true);
    pill("Dress up", x - 13, H - 71, () => change("Gear"), 79, true);
  }
  const roomX = mode === "Pool" ? x : mode === "Bedroom" ? x + 82 : x + 53;
  pill("More rooms", roomX, H - 71, () => change("Rooms"), 100, mode === "Pool");
  const choices = [
    ["Living room", "Lounge"],
    ["Bedroom", "Bedroom"],
    ["Pool", "Pool"],
  ].filter(([, target]) => target !== mode);
  choices.forEach(([label, target], i) => {
    pill(label, x + (i - 1) * 91, H - 26, () => change(target), 86);
  });
  pill("Dive out", x + 91, H - 26, diveOut, 86, true);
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

// REEF-10. Each optional room costs three gems once. The original three rooms stay open.
function diveOut() {
  data.x = gate.x + 46;
  data.y = gate.y;
  vx = vy = 0;
  change("sea");
  storeGame();
}
function openRoom(id) {
  if (mode !== "Rooms" || !extensions.includes(id)) return;
  if (data.rooms.includes(id)) {
    change(id);
    return;
  }
  if (balance() < roomCost) {
    say("Find more gems in the reef!");
    return;
  }
  if (stale || damaged) {
    say("Check your save before building.");
    return;
  }
  data.rooms.push(id);
  storeGame();
  if (stale) {
    data.rooms.pop();
    say("Save changed. Reload to sync.");
    return;
  }
  change(id);
  chime([523, 659, 784, 1047]);
  say(volatile ? "Built for this visit only" : `${id} built! ${balance()} gems left`, 2);
}
function roomList(x, y) {
  water(0, 260);
  panel(x - 141, y - 135, 282, 270, night, 9);
  panel(x - 138, y - 132, 276, 264, "#173668", 8);
  text("More rooms", x, y - 122, gold, 2);
  text(`${balance()} gems left`, x, y - 99, teal);
  extensions.forEach((id, i) => {
    const owned = data.rooms.includes(id);
    const verb = owned ? "Visit" : "Build";
    const enough = balance() >= roomCost;
    const accent = owned ? teal : enough ? gold : "#b4d1ef";
    button(
      `${verb} ${id}`,
      x + (i % 2 ? 67 : -67),
      y - 57 + Math.floor(i / 2) * 57,
      128,
      51,
      () => openRoom(id),
      (a, b, hot) => {
        panel(a - 64, b - 25, 128, 51, hot ? white : night);
        panel(a - 62, b - 23, 124, 47, hot ? "#255595" : "#09234f");
        text(id, a, b - 18);
        text(owned ? "Built" : `${roomCost} gems`, a, b - 5, accent);
        panel(a - 46, b + 6, 92, 15, hot ? white : accent);
        text(owned || enough ? verb : `Need ${roomCost - balance()} more`, a, b + 10, ink, 1, null);
      },
      owned ? "Visit for free" : `${roomCost} gems once`,
    );
  });
  pill("Pool", x - 56, y + 107, () => change("Pool"), 99);
  pill("Dive out", x + 56, y + 107, diveOut, 99, true);
}
function note(x, y, k) {
  oval(x - 2, y + 3, 4, 3, k);
  box(x + 1, y - 8, 2, 12, k);
  box(x + 3, y - 8, 5, 3, k);
}
let melody = -10,
  feeding = -10,
  lamp = true;
function visitRoom(x, y) {
  if (mode === "Moon Room" || mode === "Starfish Cinema" || mode === "Seashell Bakery") {
    playRoom(x);
    return;
  }
  const guest = mode === "Guest room",
    musicRoom = mode === "Music room";
  box(0, 0, W, H, gradient(0, H, guest ? ["#21183f", "#90436c"] : ["#15215f", "#326399"]));
  const s = Math.min(1.7, (W - 24) / 244, H / 303);
  const floor = y + 43;
  for (let i = 0; i < 10; i++) box(0, floor + i * 12, W, 12, i % 2 ? "#482e64" : "#62477a");
  text(mode, x, 16, gold, 2);
  at(
    x,
    floor,
    () => {
      oval(0, 1, 117, 12, "#221b48");
      if (guest) {
        oval(-36, -72, 36, 36, night);
        oval(-36, -72, 32, 32, "#173574");
        oval(-36, -71, 21, 22, "#fff692");
        oval(-27, -77, 19, 21, "#173574");
        for (let j = 0; j < 12; j++) sparkle(-94 + 17 * j, -106 + round(5 * sin(j * 4)), 2, gold);
        for (const dir of [-1, 1]) {
          box(dir * 62 - 38, -30, 76, 29, night);
          panel(dir * 62 - 35, -34, 70, 24, "#fad7f1");
          panel(dir * 62 - 34, -26, 68, 22, dir === 1 ? pink : "#0abbbb");
          box(dir * 62 - 30, -24, 60, 3, white);
          starfish(dir * 62, -13, 0.78, gold);
        }
        box(-18, -25, 36, 26, "#8b573e");
        box(-20, -26, 40, 4, "#fdb663");
        if (lamp) oval(0, -50, 25, 24, "#ffff8544");
        box(-2, -44, 5, 19, gold);
        poly(lamp ? "#fffda6" : "#975c97", -8, -56, 8, -56, 14, -39, -14, -39);
        if (!lamp) box(-130, -114, 260, 127, "#0a094779");
      } else if (musicRoom) {
        panel(-80, -69, 160, 70, night);
        box(-75, -63, 150, 34, "#542860");
        for (let j = 0; j < 12; j++) {
          const lit = t - melody < 2.4 && Math.floor((t - melody) * 5) === j;
          box(-72 + j * 12, -28, 11, 22, lit ? gold : white);
          if (j % 3 !== 2) box(-65 + j * 12, -28, 6, 12, ink);
          if (j % 2 === 0) note(-66 + j * 12, -44 + sin(t * 5 + j) * 7, [teal, pink, gold][j % 3]);
          if (lit) note(-66 + j * 12, -83, gold);
        }
        for (const dir of [-1, 1]) {
          box(dir * 98 - 15, -51, 30, 51, night);
          for (const h of [-38, -15]) {
            oval(dir * 98, h, 11, 11, "#5a5ba4");
            oval(dir * 98, h, t - melody < 2.4 ? round(7 + 2 * sin(t * 30)) : 7, 7, ink);
            oval(dir * 98, h, 3, 3, pink);
          }
        }
      } else {
        panel(-119, -110, 238, 111, night);
        panel(-115, -106, 230, 100, gradient(-106, 100, ["#28e3df", "#107bbe", "#353497"]));
        for (let j = -3; j <= 3; j++)
          leaves(j * 32, -7, 23 + ((j + 3) % 3) * 8, rng(j + 9), j % 2 ? aqua : kelp);
        const age = t - feeding,
          gather = age < 4 ? sin(age * 0.785) : 0;
        if (age < 4) for (let j = 0; j < 11; j++) box((j - 5) * 6, -100 + age * 18 + (j % 3) * 5, 2, 2, gold);
        for (let j = 0; j < 8; j++) {
          const a = t * 0.56 + j * 3.8;
          fish(sin(a) * (99 - gather * 71), -50 + cos(j * 2 + t) * 29 * (1 - gather), j, 1.1, cos(a) < 0);
        }
      }
    },
    s,
  );
  if (guest)
    pill(
      lamp ? "Lamp off" : "Lamp on",
      x,
      H - 70,
      () => {
        lamp = !lamp;
      },
      106,
      true,
    );
  else if (musicRoom)
    pill(
      "Play song",
      x,
      H - 70,
      () => {
        if (t - melody < 2.4) return;
        melody = t;
        [523, 659, 784, 988, 784, 659, 587, 698, 880, 784, 659, 523].forEach((hz, i) => {
          tone(hz, 0.36, i * 0.2);
        });
      },
      106,
      true,
    );
  else
    pill(
      "Feed fish",
      x,
      H - 70,
      () => {
        feeding = t;
      },
      106,
      true,
    );
  pill("More rooms", x - 59, H - 25, () => change("Rooms"), 108);
  pill("Dive out", x + 59, H - 25, diveOut, 102, true);
}

// The rooms are permanent. These toys last until a reload or a new dive from scratch.
function freshToys() {
  return {
    phase: 0,
    cushion: 0,
    cast: ["Bubbles", "Sharky", "Bubbles"],
    started: null,
    icing: 0,
    topping: 0,
    wrapper: 0,
  };
}
const toys = freshToys();

function playRoom(x) {
  const moon = mode === "Moon Room",
    bakery = mode === "Seashell Bakery";
  const colors = moon
    ? ["#0c1245", "#194997", "#281742"]
    : bakery
      ? ["#612051", "#c35775", "#672e60"]
      : ["#190e3d", "#5e285a", "#150e31"];
  box(0, 0, W, H, gradient(0, H, colors));
  // A little extra scenery around the stage on tall and wide screens.
  for (let i = 0; i < Math.min(80, Math.ceil((W * H) / 2500)); i++) {
    const a = (i * 127 + 7) % W,
      b = 58 + ((i * 73) % (H - 162));
    if (bakery) oval(a, b, 3, 3, "#ffdbbd29");
    else sparkle(a, b, 2 + round(sin(i + t)), moon ? "#a4ecff88" : "#f6bb9055");
  }
  const scale = Math.min((W - 12) / 276, (H - 138) / 148, 2);
  const center = (H - 46) / 2;
  at(x, center, moon ? moonRoom : bakery ? bakeryRoom : movieRoom, scale);
  text(mode, x, 12, gold, 2);
  text(
    moon ? "Moon and seats reset on reload" : bakery ? "Cupcakes reset on reload" : "Movies reset on reload",
    x,
    34,
  );
  const row = H - 70;
  if (moon) {
    roomButton(
      "Moon shape",
      x - 65,
      row,
      () => {
        toys.phase = (toys.phase + 1) % 3;
        chime([523, 784]);
      },
      118,
      true,
    );
    roomButton(
      "Swap seats",
      x + 65,
      row,
      () => {
        toys.cushion = 1 - toys.cushion;
      },
      118,
    );
  } else if (bakery) {
    ["Frosting", "Topping", "Wrapper"].forEach((name, i) => {
      const prop = ["icing", "topping", "wrapper"][i];
      roomButton(
        name,
        x + (i - 1) * 92,
        row,
        () => {
          toys[prop] = (toys[prop] + 1) % 4;
          tone(660 + toys[prop] * 80);
        },
        86,
        i === 0,
      );
    });
  } else if (toys.started === null) {
    toys.cast.forEach((name, i) => {
      button(
        `${i + 1} ${name}`,
        x + (i - 1) * 68 * scale,
        center - 2 * scale,
        62 * scale,
        61 * scale,
        () => {
          toys.cast[i] = name === "Bubbles" ? "Sharky" : "Bubbles";
        },
        () => {},
        "Change the star of this scene",
      );
    });
    roomButton("Play movie", x, row, playMovie, 130, true);
  } else {
    roomButton("Replay", x - 57, row, playMovie, 100, true);
    roomButton(
      "Edit",
      x + 57,
      row,
      () => {
        toys.started = null;
      },
      100,
    );
  }
  roomButton("More rooms", x - 59, H - 22, () => change("Rooms"), 108);
  roomButton("Dive out", x + 59, H - 22, diveOut, 102, true);
}

function roomButton(name, x, y, act, w, primary = false) {
  button(name, x, y, w, 36, act, (a, b, hot) => {
    const left = a - w / 2;
    panel(left, b - 18, w, 36, night, 7);
    panel(left + 2, b - 16, w - 4, 32, primary ? "#c45b33" : "#164080", 6);
    panel(left + 2, b - 16, w - 4, 28, primary ? gold : "#126b9d", 6);
    box(left + 9, b - 15, w - 18, 2, primary ? "#fff5bf" : "#62deed");
    if (hot) panel(left + 2, b - 16, w - 4, 28, "#ffffff42");
    text(name, a, b - 5, primary ? ink : white, 1, primary ? null : night);
  });
}
// REEF-50. A glass dome, the rippling surface and a pair of cushions.
function moonRoom() {
  c.beginPath();
  c.rect(-138, -74, 276, 148);
  c.clip();
  oval(0, 28, 134, 99, night);
  oval(0, 28, 131, 96, "#56bced");
  oval(0, 28, 128, 93, "#152a72");
  for (let i = 0; i < 36; i++) {
    const a = ((i * 47) % 180) - 90,
      b = ((i * 31) % 53) - 57;
    if ((a * a) / 16000 + (b - 28) ** 2 / 8400 < 0.95)
      sparkle(a, b, 1 + round(sin(t * 1.8 + i) + 1), i % 3 ? white : teal);
  }
  const moonX = 13;
  for (const size of [35, 31, 27]) oval(moonX, -33, size, size, "#b2edff16");
  oval(moonX, -33, 23, 23, "#ffe6a2");
  oval(moonX, -35, 21, 20, "#fffdd7");
  for (const [a, b, r] of [
    [8, -42, 5],
    [22, -25, 3],
    [3, -22, 4],
  ])
    oval(a, b, r, r, "#ffeab5");
  if (toys.phase) oval(moonX + (toys.phase === 1 ? 14 : -20), -37, 22, 22, "#152a72");
  for (let i = -119; i < 120; i += 3) {
    const wave = round(sin(t * 1.7 + i / 14) * 2 + cos(t * 2 + i / 7));
    box(i, -4 + wave, 3, 43, "#1267a6");
    box(i, -4 + wave, 3, 2, abs(i - moonX) < 24 ? white : teal);
  }
  for (let i = 0; i < 15; i++)
    box(moonX - 20 + sin(t + i * 3) * 11, i * 2, 18 + (i % 4) * 6, 1, i % 3 ? "#88e6fd" : white);
  for (const side of [-1, 1]) {
    line(side * 72, -44, side * 98, 39, "#88d6ff66", 3);
    line(side * 77, -40, side * 103, 39, "#88d6ff55");
    fish(side * 76 + sin(t + side) * 14, 12 + sin(t * 2 + side) * 5, side + 2, 0.75, side > 0);
  }
  panel(-137, 32, 274, 41, night);
  box(-133, 36, 267, 4, "#9d84f8");
  oval(0, 56, 121, 13, "#562c81");
  for (const side of [-1, 1]) {
    const a = side * 58;
    oval(a, 53, 41, 11, "#321852");
    oval(a, 49, 39, 11, side === 1 ? "#05aeb0" : "#c64899");
    oval(a, 46, 36, 8, side === 1 ? teal : "#ff91cd");
    line(a - 30, 51, a + 30, 51, gold);
    if (side === (toys.cushion ? 1 : -1)) {
      // Luna seen from behind, looking through the dome.
      const { hair, suit, skin } = data.colors;
      oval(a, 45, 17, 5, ink);
      panel(a - 12, 25, 24, 20, suit);
      for (const dir of [-1, 1]) oval(a + dir * 13, 41, 4, 4, skin);
      oval(a, 17, 18, 17, hair);
      oval(a, 25, 7, 7, suit);
      oval(a - 3, 32, 8, 10, hair);
      oval(a - 8, 39, 8, 5, hair);
      oval(a + 1, 26, 5, 3, "#46d494");
      oval(a + 6, 26, 2, 2, "#adff98");
    } else actor("turtle", a, 33 + sin(t) * 2, 0.58, side > 0);
  }
}
// REEF-51. Each of three shots plays the chosen friend's signature stunt.
function playMovie() {
  toys.started = t;
  chime([392, 523, 659]);
}
function movieRoom() {
  panel(-135, -72, 270, 126, night, 8);
  panel(-130, -67, 260, 116, "#f5a655");
  box(-126, -63, 252, 108, gradient(-63, 108, ["#26cfe2", "#0962ab", "#101b5e"]));
  for (let i = 0; i < 7; i++) {
    box(-117 + i * 38, -62, 11, 106, "#bafcff15");
    sparkle(-108 + i * 36, -46 + sin(t + i) * 7, 2, white);
    leaves(-101 + i * 34, 44, 14 + (i % 3) * 5, rng(i + 4), i % 2 ? aqua : kelp);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++)
      panel(side * (114 + i * 8) - 5, -68, 10, 116, ["#de295d", "#861343", "#ff4764"][i]);
    box(side * 122 - 12, -8, 25, 5, gold);
    starfish(side * 119, -6, 0.8, "#ffb554");
  }
  for (let i = -10; i <= 10; i++) oval(i * 12, -67, 2, 2, i % 2 ? white : gold);
  if (toys.started === null) {
    panel(-100, -56, 200, 16, night);
    text("Tap a picture to swap stars", 0, -51, white);
    toys.cast.forEach((name, i) => {
      const a = (i - 1) * 68;
      const label = `${i + 1} ${name}`;
      panel(a - 31, -32, 62, 61, over === label || focusButton === label ? white : gold);
      panel(a - 28, -29, 56, 55, "#29559f");
      text(i + 1, a, -24, gold);
      actor(name === "Bubbles" ? "turtle" : "shark", a, -2 + sin(t * 2 + i) * 2, 0.59);
      text(name, a, 13);
    });
    return;
  }
  const age = t - toys.started,
    shot = Math.floor(age / 2.4);
  if (shot >= 3) {
    panel(-56, -54, 112, 24, night);
    text("The end", 0, -49, gold, 2);
    actor("turtle", -44, 1 + sin(t * 2) * 4, 0.94);
    actor("shark", 45, 1 + cos(t * 2) * 4, 0.98, true);
    starfish(0, 24, 1.25, gold);
    return;
  }
  const turtleStar = toys.cast[shot] === "Bubbles",
    p = age / 2.4 - shot;
  panel(-75, -57, 150, 16, night);
  text(`Scene ${shot + 1} - ${toys.cast[shot]}`, 0, -53, gold);
  const a = (p - 0.5) * 104;
  if (turtleStar) {
    actor("turtle", a, 12 - 32 * sin(p * Math.PI), 1, false, -p * Math.PI * 2);
    for (let i = 0; i < 7; i++) bubble(a - 30 - i * 4, 17 - ((t * 27 + i * 7) % 50), 2 + (i % 3));
  } else {
    actor("shark", a, 0, 1, false, sin(p * Math.PI * 4) * 0.22);
    for (let i = 0; i < 25; i++) bubble(a - 27 + sin(i + t * 8) * (6 + i), 30 - i * 2.6, 2 + (i % 3));
    fish(72, 12 - 32 * sin(p * Math.PI), 1, 0.9, true);
  }
  box(-100, 39, 200, 3, ink);
  box(-100, 39, (200 * age) / 7.2, 3, gold);
}

// REEF-52. A scallop shell cupcake with three independently changeable layers.
function bakeryRoom() {
  panel(-134, -70, 268, 140, "#532345", 9);
  panel(-130, -66, 260, 131, "#ffab96", 7);
  for (let i = -7; i <= 7; i++) {
    const color = i % 2 ? "#ed4974" : "#fff1bc";
    box(i * 17 - 8, -67, 17, 17, color);
    oval(i * 17, -51, 8, 7, color);
  }
  for (const side of [-1, 1]) {
    const x = side * 95;
    for (const y of [-16, 16]) {
      box(x - 26, y + 1, 52, 6, "#bd5460");
      box(x - 26, y, 52, 3, "#fff2bf");
      for (let i = -1; i <= 1; i++) {
        const a = x + i * 16;
        panel(a - 6, y - 19, 12, 19, "#ffefd7");
        box(a - 5, y - 13, 10, 11, ["#74d9dd", "#ec5678", "#b288ff"][i + 1]);
        box(a - 7, y - 21, 14, 4, "#763259");
        box(a - 4, y - 15, 2, 9, white);
      }
    }
  }
  box(-130, 34, 260, 31, "#fff3cb");
  for (let i = -6; i <= 6; i++) box(i * 20 - 8, 34, 10, 31, "#ffc4bc");
  oval(0, 50, 89, 13, "#e17b83");
  oval(0, 47, 90, 13, "#5abbd8");
  oval(0, 45, 89, 11, white);
  oval(0, 44, 74, 8, "#b2fbf1");
  const paper = ["#19bfb6", "#f45083", "#9575f7", "#ff9c38"][toys.wrapper];
  poly("#763356", -41, 10, 41, 10, 31, 47, -31, 47);
  poly(paper, -38, 12, 38, 12, 28, 44, -28, 44);
  for (let i = -3; i <= 3; i++) line(i * 10, 15, i * 8, 43, "#fff9d677", 3);
  starfish(0, 33, 0.85, gold);
  const frosting = ["#ff78a8", "#ae82fc", "#65ebc0", "#a45541"][toys.icing];
  for (const edge of [true, false]) {
    const radius = edge ? 14 : 11;
    for (let j = -3; j <= 3; j++) {
      const angle = j * 0.38;
      for (let i = 0; i <= 10; i++) {
        const a = (sin(angle) * 42 * i) / 10,
          b = 14 - (cos(angle) * 41 * i) / 10;
        oval(round(a), round(b), radius, radius, edge ? "#8d3848" : frosting);
      }
    }
  }
  for (let j = -3; j <= 3; j++) {
    const angle = j * 0.38,
      a = round(sin(angle) * 42),
      b = round(14 - cos(angle) * 41);
    line(a, b, round(a * 0.26), 13, "#fff1ba77", 3);
    oval(a - 3, b - 5, 4, 2, "#fff9dfaa");
    if (toys.topping === 0) {
      oval(a, b + 1, 4, 4, "#f5ddff");
      oval(a - 1, b, 2, 2, white);
    }
    if (toys.topping === 1) starfish(a, b + 1, 0.62, gold);
    if (toys.topping === 2) {
      oval(a, b, 5, 5, "#ec1e53");
      line(a, b - 4, a + 3, b - 9, "#25704f", 2);
      box(a - 2, b - 3, 2, 2, white);
    }
    if (toys.topping === 3)
      for (let i = 0; i < 4; i++)
        box(a - 5 + ((i * 7) % 10), b - 2 + i * 3, 4, 2, [gold, pink, teal, white][i]);
  }
  for (const side of [-1, 1]) sparkle(side * 66, -26 + sin(t * 3) * 3, 4, white);
}
