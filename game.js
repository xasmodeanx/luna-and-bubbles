"use strict";
// REEF-01 through REEF-11. The game runs without a server or a build step.
const main = document.querySelector("main"),
  controls = document.querySelector("#controls"),
  statusEl = document.querySelector("#status");
const key = "luna-and-bubbles.v1",
  keys = new Set(),
  buttons = new Map(),
  active = new Set();
let mode = "title",
  back = "sea",
  music = null,
  muted = false,
  message = "",
  until = 0,
  saved = "",
  volatile = false,
  stale = false,
  damaged = false;
let touch = null,
  drawPoint = null,
  focusButton = "",
  over = "",
  time = 0;
const original = { hair: "#221b3d", skin: "#ffb27b", suit: "#ff3586", eyes: "#14936d" };
function fresh() {
  return {
    x: 64,
    y: 90,
    friend: false,
    shark: false,
    taken: [],
    earned: 0,
    readyAt: [],
    rooms: [],
    built: false,
    colors: { ...original },
    art: [],
    clue: null,
  };
}
let data = fresh();
function change(next) {
  statusEl.textContent = "";
  mode = next;
  keys.clear();
  touch = null;
  drawPoint = null;
  over = "";
  focusButton = "";
  until = 0;
  controls.replaceChildren();
  buttons.clear();
}
function say(msg, duration = 3) {
  message = msg;
  until = t + duration;
  statusEl.textContent = msg;
}
function tone(hz, duration = 0.18, delay = 0, type = "sine") {
  if (!music || muted) return;
  const osc = music.createOscillator(),
    gain = music.createGain(),
    start = music.currentTime + delay;
  osc.type = type;
  osc.frequency.value = hz;
  gain.gain.setValueAtTime(0.001, start);
  gain.gain.exponentialRampToValueAtTime(0.045, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(music.destination);
  osc.start(start);
  osc.stop(start + duration);
}
function unlock() {
  try {
    music ??= new AudioContext();
    if (music.state === "suspended") music.resume();
  } catch {
    muted = true;
  }
}
function chime(notes) {
  notes.forEach((n, i) => {
    tone(n, 0.32, i * 0.1);
  });
}
function panel(x, y, w, h, k, r = 5) {
  box(x + r, y, w - r * 2, h, k);
  box(x, y + r, w, h - r * 2, k);
  for (let i = 1; i < r; i++) {
    const cut = round(r - Math.sqrt(r * r - (r - i) ** 2));
    box(x + cut, y + i, w - cut * 2, 1, k);
    box(x + cut, y + h - i - 1, w - cut * 2, 1, k);
  }
}
function button(label, x, y, w, h, fn, paint, tip = "") {
  x = round(x);
  y = round(y);
  let btn = buttons.get(label);
  if (!btn) {
    btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-label", label);
    if (tip) btn.title = tip;
    btn.onpointerenter = (e) => {
      if (e.pointerType === "mouse") over = label;
    };
    btn.onpointerleave = () => {
      if (over === label) over = "";
    };
    btn.onfocus = () => {
      focusButton = label;
    };
    btn.onblur = () => {
      focusButton = "";
    };
    btn.onclick = () => {
      unlock();
      tone(590, 0.11);
      btn.blur();
      btn.action();
    };
    controls.append(btn);
    buttons.set(label, btn);
  }
  active.add(label);
  btn.action = fn;
  const pos = [x, y, w, h, W, H].join();
  if (btn.pos !== pos) {
    btn.pos = pos;
    Object.assign(btn.style, {
      left: `${((x - w / 2) * 100) / W}%`,
      top: `${((y - h / 2) * 100) / H}%`,
      width: `${(w * 100) / W}%`,
      height: `${(h * 100) / H}%`,
    });
  }
  paint(x, y, over === label || focusButton === label);
}
function pill(label, x, y, fn, w = label.length * 6 + 22, primary = false) {
  button(label, x, y, w, 24, fn, (a, b, hot) => {
    const X = round(a - w / 2);
    panel(X, b - 11, w, 25, night);
    panel(X + 2, b - 9, w - 4, 21, primary ? "#dc6325" : "#315795");
    panel(X + 2, b - 9, w - 4, 18, primary ? (hot ? "#fff49a" : gold) : hot ? "#178bbc" : "#0e497f");
    box(X + 7, b - 9, w - 14, 1, primary ? "#fffbb2" : "#61d8ff");
    text(label, a, b - 4, primary ? ink : white, 1, primary ? null : night);
  });
}
function circleButton(label, x, y, fn, icon) {
  button(label, x, y, 28, 28, fn, (a, b, hot) => {
    oval(a, b + 1, 13, 13, night);
    oval(a, b, 12, 12, "#69e5fd");
    oval(a, b + 1, 11, 11, hot ? "#1c74a7" : "#113572");
    at(a, b, icon);
  });
}
function utilities(play) {
  let u = W - 21;
  if (play) {
    circleButton("Pause", u, 21, pause, () => {
      box(-5, -5, 4, 11, white);
      box(2, -5, 4, 11, white);
    });
    u -= 32;
  } else if (main.requestFullscreen) {
    circleButton(
      "Fullscreen",
      u,
      21,
      () => {
        (document.fullscreenElement ? document.exitFullscreen() : main.requestFullscreen()).catch(() =>
          say("Fullscreen unavailable"),
        );
      },
      () => {
        for (const x of [-1, 1])
          for (const y of [-1, 1]) {
            box(x * 6 - (x > 0 ? 1 : 0), y * 6 - (y > 0 ? 4 : 0), 2, 5, white);
            box(x * 6 - (x > 0 ? 4 : 0), y * 6 - (y > 0 ? 1 : 0), 5, 2, white);
          }
      },
    );
    u -= 32;
  }
  circleButton(
    muted ? "Sound off" : "Sound on",
    u,
    21,
    () => {
      muted = !muted;
      tone(790);
    },
    () => {
      box(-7, -2, 4, 6, white);
      poly(white, -4, -2, 0, -6, 0, 7, -4, 3);
      if (muted) {
        line(2, -2, 6, 2, pink, 2);
        line(2, 2, 6, -2, pink, 2);
      } else {
        box(2, -2, 2, 5, white);
        box(6, -3, 1, 7, white);
        box(5, -5, 1, 2, white);
        box(5, 4, 1, 2, white);
      }
    },
  );
}
function title() {
  water(0, 0, true);
  const x = W / 2,
    wide = W / H > 1.32,
    compact = W < 365;
  const top = H * (wide ? 0.167 : 0.21),
    row = H * (compact ? 0.479 : 0.522),
    size = Math.min(W / 300, H / 250, 1.48);
  for (let i = 0; i < 10; i++) {
    const side = i % 2 ? 1 : -1;
    fish(
      x + side * (W * (0.34 + (i % 3) * 0.048) + sin(i + t * 0.6) * 11),
      H * ((compact ? 0.255 : 0.32) + (i % 5) * (compact ? 0.112 : 0.078)) + sin(t * 1.5 + i * 3) * 6,
      i,
      compact ? 0.55 : 0.68 + (i % 3) * 0.11,
      side === 1,
    );
  }
  const rs = Math.min(1.95, H / 202, W / 320);
  for (const side of [-1, 1]) {
    for (let i = 0; i < W / 2 / (rs * 106) + 1; i++)
      stamp(
        reefs[2 + (i % 2)],
        x + side * (63 + 106 * i) * rs,
        H + (compact ? -2 : 13) * rs + sin(i * 75) * 8,
        rs,
        side === 1,
      );
    stamp(
      reefs[side === 1 ? 1 : 0],
      x + side * (W / 2 - 16 * rs),
      H - (compact ? 68 : 51) * rs,
      rs,
      side === 1,
    );
  }
  const scaleLogo = Math.min((W - 17) / 308, 1.29, Math.max(1, H / 277));
  stamp(logo, x, top + 22 * scaleLogo, scaleLogo);
  const sub = top + 52 * scaleLogo;
  for (const side of [-1, 1]) {
    sparkle(x + side * 145 * scaleLogo, top + sin(t * 3 + side) * 4, 4, "#fffdad");
    sparkle(x + side * 81, sub + 3, 3, gold);
    box(x + side * 91 - 5, sub + 3, 11, 1, gold);
  }
  const label = "TREASURE OF THE DEEP";
  for (const [a, b] of [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ])
    text(label, x + a, sub + b, night);
  text(label, x, sub, "#ffed76");
  const s = Math.min(size * 1.19, (W - 8) / 224),
    gap = round(77 * s);
  actor("turtle", x - gap, row + 4 + sin(t * 2.3) * 4, s, false, -0.12);
  actor("shark", x + gap, row + sin(t * 1.7 + 1) * 4, s, true, -0.08, t + 0.6);
  actor("diver", x + 5 * s, row + sin(t * 2) * 4, s, false, -0.12, t + 0.4, data.colors);
  for (let i = 0; i < 3; i++)
    bubble(x + (i === 0 ? -45 : 42 + i * 4) * s, row - (20 + sin(t * 2 + i) * 3 + i * 4) * s, 2 + (i % 2));
  const by = round(H * (compact ? 0.65 : 0.747)),
    resume = !!saved;
  button(resume ? "Continue" : "Start dive", x, by, 156, 38, start, (a, b, hot) => {
    if (hot) b -= 2;
    panel(a - 79, b - 18, 158, 40, night, 9);
    panel(a - 76, b - 15, 152, 34, "#c6502a", 7);
    panel(a - 76, b - 15, 152, 31, "#ff9c25", 7);
    panel(a - 76, b - 15, 152, 27, hot ? "#fff487" : "#ffdb42", 7);
    box(a - 69, b - 15, 138, 3, "#fff59b");
    box(a - 71, b - 12, 5, 2, white);
    const off = resume ? 52 : 62;
    poly(ink, a - off - 4, b - 8, a - off + 7, b - 1, a - off - 4, b + 7);
    text(resume ? "Continue" : "Start dive", a + 9, b - 8, ink, 2, null);
  });
  if (damaged) text("Save unreadable", x, by - 30, gold);
  if (resume || damaged) pill("New game", x, by + 43, () => change("reset"));
  else {
    panel(x - 108, by + 26, 216, 20, "#071a48cc");
    text("Win by building the palace - 5 gems", x, by + 32, white);
  }
  utilities(false);
}
function resize() {
  const { width, height } = main.getBoundingClientRect(),
    unit = Math.min(height / 288, width / 292);
  W = canvas.width = round(width / unit);
  H = canvas.height = round(height / unit);
  c.imageSmoothingEnabled = false;
}
window.addEventListener("resize", resize);
resize();
function loop(now) {
  const dt = clamp((now - time) / 1000, 0, 0.04);
  time = now;
  if (mode !== "paused") t += dt;
  active.clear();
  if (mode === "title") title();
  else if (mode === "sea") sea(dt);
  else if (mode === "paused" || mode === "reset") menu();
  else palace();
  for (const [id, btn] of buttons)
    if (!active.has(id)) {
      buttons.delete(id);
      btn.remove();
    }
  if (until > t) notice(message);
  else if (statusEl.textContent) statusEl.textContent = "";
  requestAnimationFrame(loop);
}

// State contains only local game choices. Check fields independently on restore. REEF-05
const nest = { x: 385, y: 236 },
  sharkHome = { x: 615, y: 180 },
  gate = { x: 1450, y: 445 };
const shells = [
  [430, 276, 0],
  [794, 137, 1],
  [1050, 326, 0],
  [1290, 193, 1],
  [1600, 309, 0],
  [1860, 120, 1],
  [2110, 358, 1],
  [2320, 208, 0],
  [940, 435, 1],
  [2460, 416, 0],
  // Keep the original shell indices stable across saved games. REEF-08
  [490, 704, 1],
  [740, 925, 0],
  [1150, 670, 1],
  [1390, 963, 0],
  [1770, 810, 1],
  [2220, 655, 0],
  [2440, 990, 1],
  [2710, 260, 1],
  [2860, 689, 0],
  [3090, 420, 1],
  [3310, 153, 0],
  [3370, 894, 1],
  [3690, 619, 0],
  [3930, 345, 1],
  [4110, 955, 0],
  [4310, 182, 0],
  [4470, 688, 1],
  [4710, 417, 0],
  [4870, 170, 1],
  [4990, 1010, 0],
];
const worldW = 5110,
  worldH = 1120;
const regrowMs = 45000,
  palaceCost = 5,
  roomCost = 3;
// REEF-09, REEF-10. Discoveries are permanent. Only the refill clock changes a clam's availability.
function waitSeconds(i) {
  return Math.max(0, Math.ceil(((data.readyAt[i] || 0) - Date.now()) / 1000));
}
function balance() {
  return data.earned - (data.built ? palaceCost : 0) - data.rooms.length * roomCost;
}
function returnHome() {
  data.x = gate.x;
  data.y = gate.y;
  vx = vy = 0;
  camX = clamp(gate.x - W / 2, 0, Math.max(0, worldW - W));
  camY = clamp(gate.y - H / 2, 0, Math.max(0, worldH - H));
  for (const p of companions) Object.assign(p, gate);
  change("Tunnel");
  arrival = t;
  chime([659, 784, 988]);
  storeGame();
}
let camX = 0,
  camY = 0,
  vx = 0,
  vy = 0,
  left = false,
  spin = -10,
  flip = -10,
  lastHint = -1,
  autoTarget = null,
  showTip = true,
  arrival = -10,
  winTime = -10,
  prize = null;
const particles = [],
  companions = [],
  near = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
function restore() {
  try {
    saved = localStorage.getItem(key) || "";
    if (!saved) return;
    const d = JSON.parse(saved);
    if (!Array.isArray(d.taken) || !Array.isArray(d.art) || !Number.isFinite(d.x) || !Number.isFinite(d.y))
      throw Error();
    data.x = clamp(d.x, 21, worldW - 21);
    data.y = clamp(d.y, 50, worldH - 64);
    data.friend = d.friend === true;
    data.shark = data.friend && d.shark === true;
    data.taken = data.friend ? [...new Set(d.taken.filter((i) => Number.isInteger(i) && !!shells[i]))] : [];
    // In early saves every discovery paid exactly once. Keep the original palace and any surplus.
    data.earned =
      Number.isSafeInteger(d.earned) && data.taken.length
        ? Math.max(d.earned, data.taken.length)
        : data.taken.length;
    data.built = d.built === true && data.earned >= palaceCost;
    if (data.built && Array.isArray(d.rooms)) {
      data.rooms = [...new Set(d.rooms.filter((id) => extensions.includes(id)))].slice(
        0,
        Math.floor((data.earned - palaceCost) / roomCost),
      );
    }
    const now = Date.now();
    for (const i of data.taken) {
      const deadline = d.readyAt?.[i];
      data.readyAt[i] = Number.isFinite(deadline) ? clamp(deadline, 0, now + regrowMs) : 0;
    }
    for (const prop of Object.keys(original))
      if (/^#[a-f0-9]{6}$/i.test(String(d.colors?.[prop]))) data.colors[prop] = String(d.colors[prop]);
    if (data.built && Number.isInteger(d.clue) && shells[d.clue] && !waitSeconds(d.clue)) data.clue = d.clue;
    data.art = d.art.slice(0, 64 * 40).map((n) => (Number.isInteger(n) && n >= 0 && n < 16 ? n : 0));
  } catch {
    data = fresh();
    saved = "";
    try {
      if (localStorage.getItem(key)) damaged = true;
    } catch {
      volatile = true;
    }
  }
}
function storeGame(replace = false) {
  try {
    if (damaged && !replace) return;
    if (stale || (!damaged && (localStorage.getItem(key) || "") !== saved)) {
      stale = true;
      return;
    }
    data.clue = autoTarget;
    const snapshot = JSON.stringify(data);
    localStorage.setItem(key, snapshot);
    saved = snapshot;
    damaged = false;
    stale = false;
    volatile = false;
  } catch {
    volatile = true;
  }
}
window.addEventListener("storage", (e) => {
  if ((e.key === null || e.key === key) && (e.newValue || "") !== saved) stale = true;
});
function start() {
  showTip = !data.friend;
  change("sea");
  camX = clamp(data.x - W * 0.42, 0, Math.max(0, worldW - W));
  camY = clamp(data.y - H * 0.47, 0, Math.max(0, worldH - H));
  vx = vy = 0;
  spin = flip = -10;
  lastHint = -1;
  companions.length = 0;
  particles.length = 0;
  autoTarget = data.clue;
  prize = null;
  for (let i = 0; i < 2; i++) companions.push({ x: data.x - 42 - i * 42, y: data.y });
  chime([392, 494, 587, 784]);
  say(!data.friend ? "A little nervous... Oh, starfish!" : "Welcome back, Luna!", 2.2);
}
function pause() {
  if (mode === "sea" || places.includes(mode)) {
    storeGame();
    back = mode;
    change("paused");
  }
}
function menu() {
  water(0, 70, true);
  const x = W / 2,
    y = H / 2,
    reset = mode === "reset";
  panel(x - 135, y - 94, 270, 190, night);
  panel(x - 132, y - 91, 264, 184, "#103d78");
  text(reset ? "Start over?" : "Dive paused", x, y - 75, gold, 2);
  if (reset) {
    text("Replace this dive and drawing?", x, y - 31);
    pill("Keep diving", x, y + 9, () => change("title"), 120, true);
    pill(
      "Start over",
      x,
      y + 44,
      () => {
        if (stale) {
          say("Save changed. Reload to sync.");
          return;
        }
        data = fresh();
        autoTarget = null;
        undo.length = 0;
        Object.assign(toys, freshToys());
        storeGame(true);
        start();
      },
      120,
    );
  } else {
    text(
      data.built ? "You won! Add rooms for 3 gems each" : "Win by building the palace for 5 gems",
      x,
      y - 53,
      gold,
    );
    text("Gems grow back in 45 seconds", x, y - 39);
    text("Arrows or WASD / Space to act / T to spin", x, y - 25);
    text(
      stale
        ? "Save changed. Reload to sync."
        : volatile || damaged
          ? "Saving unavailable on this device"
          : "Saved in this browser",
      x,
      y - 10,
      "#7bf8de",
    );
    pill("Resume", x, y + 16, () => change(back), 108, true);
    pill("Title screen", x, y + 50, () => change("title"), 108);
  }
}
function notice(label) {
  const w = label.length * 6 + 18;
  const y = mode === "sea" ? H - 88 : 45;
  panel(W / 2 - w / 2, y, w, 21, "#081740ed");
  text(label, W / 2, y + 7, "#fff7c0");
}
function burst(x, y, type = "shine") {
  for (let i = 0; i < 22; i++)
    particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 98,
      vy: -14 - Math.random() * 72,
      life: 0.6 + Math.random() * 0.58,
      type,
    });
}
function tornado() {
  if (!data.shark || t - spin < 3) return;
  spin = t;
  chime([870, 1090, 1380, 1080, 1480]);
  say("Hee hee!  Blub blub blub!", 1.8);
}
function objective() {
  if (!data.friend) return { ...nest, type: "nest", label: "Meet Bubbles", act: "Give crumbs" };
  if (!data.taken.length) return shellGoal(0);

  // REEF-03, REEF-07. A nearby find takes priority over the suggested destination.
  const tasks = shells.map((_, i) => shellGoal(i)).filter((s) => !waitSeconds(s.index));
  tasks.sort((a, b) => near(data, a) - near(data, b));
  if (tasks.length && closeEnough(tasks[0])) return tasks[0];
  const shark = { ...sharkHome, type: "shark", label: "Meet Sharky", act: "Say hello" };
  if (!data.shark && (closeEnough(shark) || data.earned === 1)) return shark;
  // Leave the TV marker visible on exiting the pool, but allow a return through the door.
  if (autoTarget !== null && near(data, gate) > 32) return shellGoal(autoTarget);
  if (data.earned >= palaceCost && (!data.built || !tasks.length || near(data, gate) < 72))
    return {
      ...gate,
      type: "palace",
      label: data.built ? "Moonlight Palace" : "Build Moonlight Palace",
      act: data.built ? "Swim inside" : "Build palace",
    };
  return tasks.find((s) => !data.taken.includes(s.index)) || tasks[0];
}
function shellGoal(i) {
  return {
    x: shells[i][0],
    y: shells[i][1],
    type: "clam",
    label: "Find a glowing clam",
    act: "Open clam",
    index: i,
  };
}
function gemCount() {
  return data.built || balance() > palaceCost ? `${balance()} gems` : `${balance()} / ${palaceCost}`;
}
function closeEnough(goal) {
  return near(data, goal) < (goal.index == null ? 72 : 58);
}
function act() {
  if (mode !== "sea") return;
  const g = objective();
  if (!closeEnough(g)) return;
  if (g.type === "nest") {
    data.friend = true;
    Object.assign(companions[0], nest);
    say("Blub blub! Bubbles is your buddy!");
    burst(nest.x, nest.y, "bubbles");
    chime([523, 659, 784]);
  } else if (g.type === "clam") {
    if (waitSeconds(g.index)) return;
    prize = { x: g.x, y: g.y, kind: shells[g.index][2], at: t };
    const firstVisit = !data.taken.includes(g.index);
    if (firstVisit) data.taken.push(g.index);
    data.earned++;
    data.readyAt[g.index] = Date.now() + regrowMs;
    if (autoTarget === g.index) autoTarget = null;
    const name = shells[g.index][2] ? "Emerald" : "Ruby";
    burst(g.x, g.y);
    chime([659, 784, 988, 1319]);
    say(
      data.earned === palaceCost
        ? "Five gems! Time to build a palace!"
        : data.earned === 1
          ? "Ruby! Gems grow back in 45 seconds"
          : firstVisit && data.taken.length === shells.length
            ? "All 30 clams! Reef explorer!"
            : `${name} found!  ${gemCount()}`,
    );
  } else if (g.type === "shark") {
    data.shark = true;
    Object.assign(companions[1], sharkHome);
    tornado();
  } else if (!data.built) {
    data.built = true;
    arrival = t;
    winTime = t;
    burst(gate.x, gate.y - 50);
    chime([392, 494, 587, 784, 988, 1175, 1568]);
    say("You won! Moonlight Palace is yours!", 6);
  } else {
    returnHome();
    return;
  }
  storeGame();
}
function step(dt) {
  let dx =
    Number(keys.has("ArrowRight") || keys.has("KeyD")) - Number(keys.has("ArrowLeft") || keys.has("KeyA"));
  let dy =
    Number(keys.has("ArrowDown") || keys.has("KeyS")) - Number(keys.has("ArrowUp") || keys.has("KeyW"));
  if (touch) {
    dx = (touch.x + camX - data.x) / 26;
    dy = (touch.y + camY - data.y) / 26;
  }
  const length = Math.max(1, Math.hypot(dx, dy)),
    speed = 126;
  vx += ((dx * speed) / length - vx) * Math.min(1, dt * 10);
  vy += ((dy * speed) / length - vy) * Math.min(1, dt * 10);
  if (data.x < 270) data.y = Math.min(data.y, 154 + Math.max(0, (data.x - 170) / 31) ** 2 * 9);
  if (abs(vx) > 4) left = vx < 0;
  if (abs(vx) + abs(vy) > 5) showTip = false;
  data.y = clamp(data.y + dt * vy, 54, worldH - 62);
  const floorEdge = data.y < 155 ? 22 : Math.min(270, 170 + 31 * Math.sqrt((data.y - 154) / 9));
  data.x = clamp(data.x + dt * vx, Math.min(data.x, floorEdge), worldW - 22);
  camX += (clamp(data.x - W * 0.46 + vx * 0.23, 0, Math.max(0, worldW - W)) - camX) * dt * 6;
  // Leave space above the tower for the friendship statue on short screens.
  const towerView = data.built ? clamp((200 - near(data, gate)) / 120, 0, 1) * clamp(180 - H / 2, 0, 36) : 0;
  camY += (clamp(data.y - H * 0.5 + vy * 0.2 - towerView, 0, Math.max(0, worldH - H)) - camY) * dt * 6;
  const g = objective();
  if (g.index !== undefined && near(data, g) < 112 && lastHint !== g.index) {
    lastHint = g.index;
    flip = t;
    chime([780, 1050]);
  }
  // Keep the first ruby's tutorial. Later gems also pop out on contact.
  if (
    g.type === "clam" &&
    data.taken.length &&
    near(data, g) <= 28 &&
    (!data.taken.includes(g.index) || dx || dy)
  )
    act();
  companions.forEach((p, i) => {
    const tx = data.x + (left ? 1 : -1) * (i ? 84 : 43),
      ty = data.y + (i ? 16 : -14);
    p.x += (clamp(tx, 17, worldW - 17) - p.x) * dt * (i ? 4 : 6);
    p.y += (ty - p.y) * dt * 5;
  });
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (p.life < 0) particles.splice(i, 1);
  }
}
function currentFish() {
  const age = t - spin,
    p = companions[1];
  for (let i = 0; i < 145; i++) {
    const x = (i * 151 + worldW + (((i % 2 ? 1 : -1) * t * (8 + (i % 17))) % worldW)) % worldW;
    if (x < camX - 100 || x > camX + W + 100) continue;
    const y = 62 + ((i * 83) % (worldH - 140)) + sin(i + t * 1.7) * 8;
    if (y < camY - 80 || y > camY + H + 80) continue;
    const a = age < 3 ? Math.max(0, 1 - Math.hypot(x - p.x, y - p.y) / 160) * sin((age * Math.PI) / 3) : 0;
    fish(
      x + cos(age * 5 + i) * a * 85,
      y + a * sin(age * 5 + i) * 72,
      i,
      0.65 + (i % 4) * 0.12,
      i % 2 === 0,
      a * 7,
    );
  }
  if (age < 3) {
    for (let i = 0; i < 56; i++) {
      const angle = i * 0.8 + age * 7,
        h = (i * 17 + age * 56) % 107;
      bubble(p.x + cos(angle) * (12 + h * 0.35), p.y + 16 - h + sin(angle) * 6, 2 + (i % 3));
    }
  }
}
function terrain() {
  // A sandy shelf under the opening shallows, then a deeper reef.
  const sand = worldH - 44;
  box(-50, sand, worldW + 200, H, gradient(sand, 230, ["#1188a3", "#095382", "#10255f"]));
  box(-50, sand, worldW + 200, 11, "#ffdb88");
  for (let i = 0; i <= Math.ceil(worldW / 145); i++) {
    const x = i * 145;
    if (x < camX - 100 || x > camX + W + 100) continue;
    stamp(reefs[i % 4], x, sand - 51 + (i % 3) * 17);
  }
  if (camX < 390) c.drawImage(shelf, 0, 153);
  if (camX < 490) {
    stamp(reefs[0], -18, 239, 0.92);
    c.drawImage(pillars[2], 301, 250);
  }
  shells.forEach(([x, y], i) => {
    if (abs(x - camX - W / 2) > W / 2 + 110) return;
    for (let row = y + 8; row < sand; row += 450) c.drawImage(pillars[i % 3], x - 76, row);
    oval(x, y + 11, 38, 9, "#0c306d");
    oval(x, y + 9, 36, 7, "#198e98");
    oval(x, y + 6, 33, 5, "#ffde93");
    if (i === 2 || i === 5 || i === 8) eel(x + 32, y + 4);
  });
  oval(nest.x, nest.y + 18, 29, 9, ink);
  oval(nest.x, nest.y + 16, 27, 8, "#e88b4a");
  oval(nest.x, nest.y + 14, 24, 5, "#ffdb83");
  for (let i = -3; i <= 3; i++) oval(nest.x + i * 6, nest.y + 17 - i * i * 0.4, 4, 2, "#b55d44");
  if (!data.friend) actor("turtle", nest.x, nest.y + sin(3 * t) * 2, 0.72, true);
  if (!data.shark) actor("shark", sharkHome.x, sharkHome.y + sin(t * 2) * 5, 0.85, true);
  for (let i = 0; i < 2; i++)
    actor(
      "shark",
      610 + sin(t * 0.45 + i) * 96,
      95 + 170 * i + cos(t) * 12,
      0.55,
      cos(t * 0.45 + i) < 0,
      0,
      t + i,
    );
  oceanLife();
  shells.forEach(([x, y, k], i) => {
    if (abs(x - camX - W / 2) > W / 2 + 25 || y < camY - 30 || y > camY + H + 30) return;
    const seconds = waitSeconds(i);
    clam(x, y, seconds > 0, k);
    if (seconds && Math.hypot(data.x - x, data.y - y) < 140) {
      panel(x - 15, y + 14, 30, 15, night);
      text(`${seconds}s`, x, y + 18, teal);
    }
  });
  if (abs(gate.x - camX - W / 2) < W / 2 + 160) {
    for (let row = gate.y + 18; row < sand; row += 450) c.drawImage(pillars[2], gate.x - 76, row);
    stamp(reefs[2], gate.x, gate.y + 48);
    if (data.built)
      castle(gate.x, gate.y + 25, clamp((t - arrival) * 1.5, 0.1, Math.min(1, (H - 124) / 200)));
    else {
      for (let i = -2; i <= 2; i++) sparkle(gate.x + i * 18, gate.y - sin(t * 2 + i) * 5, 3, gold);
      text("Moonlight Palace", gate.x, gate.y + 18);
    }
  }
}
function sea(dt) {
  step(dt);
  water(camX, camY);
  at(-camX, -camY, () => {
    terrain();
    currentFish();
    const [b, s] = companions;
    if (prize && t - prize.at < 1.1) {
      const p = clamp((t - prize.at - 0.35) / 0.75, 0, 1);
      gem(
        prize.x + (camX + 21 - prize.x) * p,
        prize.y - 25 + (camY + 45 - prize.y) * p - 32 * sin((p + 0.1) * 2.85),
        prize.kind,
        1.35 - p * 0.5,
      );
    }
    if (data.shark)
      actor(
        "shark",
        s.x,
        s.y + sin(t * 3) * 3,
        0.64,
        left,
        t - spin < 1 ? (left ? -1 : 1) * (t - spin) * Math.PI * 2 : 0,
        t + 0.35,
      );
    if (data.friend)
      actor(
        "turtle",
        b.x,
        b.y + sin(t * 4) * 2,
        0.54,
        left,
        t - flip < 0.85 ? ((left ? 1 : -1) * (t - flip) * Math.PI * 2) / 0.85 : 0,
        t + 0.15,
      );
    actor(
      "diver",
      data.x,
      data.y + sin(t * 3) * 1.6,
      0.68,
      left,
      vy * 0.003 * (left ? -1 : 1),
      t,
      data.colors,
    );
    for (let i = 0; i < 4; i++) {
      const age = (t * 1.1 + i * 0.28) % 1;
      bubble(
        data.x + (left ? -1 : 1) * 10 + sin(age * 8) * 3 - vx * 0.095 * age,
        data.y + 6 - age * 37,
        1 + round(age * 2),
      );
    }
    for (const p of particles)
      if (p.type === "shine") sparkle(p.x, p.y, 1 + round(p.life * 3), gold);
      else bubble(p.x, p.y, 2);
  });
  if (touch) {
    oval(touch.x, touch.y, 6, 6, "#edffff88");
    oval(touch.x, touch.y, 4, 4, "#0b75b7cc");
  }
  const g = objective(),
    close = closeEnough(g);
  if (data.built && t - winTime < 6) {
    for (let i = 0; i < 64; i++) {
      const age = t - winTime;
      box(
        (i * 79 + sin(age * 3 + i) * 18 + W) % W,
        (age * (54 + (i % 30)) + i * 37) % H,
        2 + (i % 2),
        3,
        [gold, pink, teal, white][i % 4],
      );
    }
  }
  panel(7, 8, 69, 25, "#0b1d50eb");
  gem(21, 20, 0, 0.85);
  text(balance() > 99 ? String(balance()) : gemCount(), 52, 17);
  const label = W < 310 && g.label === "Build Moonlight Palace" ? "Build the palace" : g.label,
    ww = label.length * 6 + 16;
  panel(W / 2 - ww / 2, 10, ww, 21, "#082054db");
  text(label, W / 2, 17, white);
  utilities(true);
  if (data.built) pill("Home", 40, H - 28, returnHome, 62);
  if (!close) {
    const x = g.x - camX,
      y = g.y - camY;
    const on = x > 14 && x < W - 14 && y > 70 && y < H - 18;
    const X = clamp(x, 15, W - 15),
      Y = clamp(y - 32 + sin(t * 4) * 3, 50, H - 45);
    c.save();
    c.translate(round(X), round(Y));
    c.rotate(on ? 0 : Math.atan2(y - Y, x - X) - Math.PI / 2);
    poly(ink, -10, -5, 10, -5, 0, 7);
    poly(gold, -7, -3, 7, -3, 0, 5);
    c.restore();
  } else pill(g.act, W / 2, H - 29, act, 112, true);
  if (showTip && !close) {
    panel(W / 2 - 116, H - 35, 232, 21, "#06183acc");
    text("Hold the water to swim or use arrows", W / 2, H - 28);
  }
  if (close) {
    panel(W / 2 - 45, H - 61, 90, 16, "#081a4edb");
    text("Tap or Space", W / 2, H - 57, "#fffdc2");
  }
  if (data.shark)
    circleButton("Bubble tornado", W - 24, H - 27, tornado, () => {
      for (let i = 0; i < 4; i++)
        box(-7 + i * 2, i * 3 - 5, 14 - i * 3, 2, t - spin < 3 ? "#708eba" : "#82fffa");
    });
  if (volatile || stale || damaged) text(stale ? "Save changed" : "No save", 42, 39, gold);
}

// Keyboard, mouse, touch and pen share the same transitions. REEF-02
function point(e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) * W) / r.width,
    y: ((e.clientY - r.top) * H) / r.height,
    id: e.pointerId,
  };
}
canvas.addEventListener("pointerdown", (e) => {
  if (!e.isPrimary) return;
  unlock();
  canvas.setPointerCapture(e.pointerId);
  const pos = point(e);
  if (mode === "Desk") {
    drawAt(pos.x, pos.y, true);
    return;
  }
  if (mode !== "sea") return;
  const g = objective();
  if (closeEnough(g) && Math.hypot(pos.x + camX - g.x, pos.y + camY - g.y) < 28) {
    act();
    return;
  }
  touch = pos;
});
canvas.addEventListener("pointermove", (e) => {
  if (!canvas.hasPointerCapture(e.pointerId)) return;
  if (mode === "Desk") {
    const p = point(e);
    drawAt(p.x, p.y, false);
  }
  if (touch?.id === e.pointerId) touch = point(e);
});
function release(e) {
  if (e.pointerId === touch?.id) touch = null;
  drawPoint = null;
}
for (const name of ["pointerup", "pointercancel", "lostpointercapture"])
  canvas.addEventListener(name, release);
window.addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.target.tagName === "BUTTON" && ["Enter", "Space"].includes(e.code)) return;
  if (
    ![
      "ArrowUp",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "KeyW",
      "KeyA",
      "KeyS",
      "KeyD",
      "KeyT",
      "Escape",
      "Enter",
      "Space",
      "KeyP",
    ].includes(e.code)
  )
    return;
  e.preventDefault();
  if (e.repeat) return;
  unlock();
  if (mode === "title" && ["Space", "Enter"].includes(e.code)) {
    start();
    return;
  }
  if (e.code === "Escape" || e.code === "KeyP") {
    if (mode === "paused") change(back);
    else if (mode === "reset") change("title");
    else pause();
    return;
  }
  if (mode === "sea") {
    if (e.code === "Space" || e.code === "Enter") act();
    else if (e.code === "KeyT") tornado();
    else keys.add(e.code);
  }
});
window.addEventListener("keyup", (e) => keys.delete(e.code));
window.addEventListener("blur", () => {
  keys.clear();
  touch = null;
  drawPoint = null;
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden && mode !== "Tunnel") pause();
});
window.addEventListener("pagehide", () => {
  if (mode !== "title" && mode !== "reset") storeGame();
});
restore();
requestAnimationFrame(loop);
