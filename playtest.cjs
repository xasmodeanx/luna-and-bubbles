// Optional browser exercise. Run on a local copy or a public Pages URL. No test hooks in the game.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const url =
  process.argv[2] ||
  require("node:url").pathToFileURL(require("node:path").join(__dirname, "index.html")).href;
async function run(browser, phone) {
  const width = phone ? 360 : 1056,
    height = phone ? 740 : 594;
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: phone });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const read = (expr) => page.evaluate(expr);
  const btn = (name) => page.getByRole("button", { name, exact: true });
  const click = (name) => (phone ? btn(name).tap({ timeout: 3500 }) : btn(name).click({ timeout: 3500 }));
  const session = await page.context().newCDPSession(page);
  const finger = (type, x, y) =>
    session.send("Input.dispatchTouchEvent", { type, touchPoints: x == null ? [] : [{ x, y }] });
  try {
    await page.goto(url);
    await btn("Start dive").waitFor({ timeout: 8000 });
    await click("Sound on");
    await click("Sound off");
    if (phone) await click("Start dive");
    else await page.keyboard.press("Enter");
    await btn("Pause").waitFor({ timeout: 3000 });
    const held = new Set();
    const release = async () => {
      if (phone) await finger("touchEnd");
      for (const k of held) await page.keyboard.up(k);
      held.clear();
    };
    // REEF-01, REEF-02. Navigate to the marker via actual keyboard or touch input.
    const swim = async (expected) => {
      const deadline = Date.now() + 14500;
      const before = await read("data.earned");
      const automatic = before > 0 && expected === "Open clam";
      let fingerDown = false;
      while (Date.now() < deadline) {
        const [x, y, px, py, w, h, act, count] = await read(
          "(()=>{const g=objective();return [g.x-data.x,g.y-data.y,data.x-camX,data.y-camY,W,H,g.act,data.earned]})()",
        );
        // Contact removes the button immediately. Check the award, not the vanished control.
        if (automatic && count !== before) {
          await release();
          assert.equal(count, before + 1);
          return true;
        }
        if (expected) assert.equal(act, expected);
        if (!automatic && Math.hypot(x, y) < 29) {
          await release();
          await page.waitForTimeout(125);
          return false;
        }
        if (phone) {
          const m = Math.min(1, 92 / Math.hypot(x, y));
          await finger(
            fingerDown ? "touchMove" : "touchStart",
            Math.min(width - 6, Math.max(6, ((px + x * m) * width) / w)),
            Math.min(height - 6, Math.max(6, ((py + y * m) * height) / h)),
          );
          fingerDown = true;
        } else {
          const keys = new Set(
            [
              x > 14 ? "ArrowRight" : x < -14 ? "ArrowLeft" : "",
              y > 14 ? "ArrowDown" : y < -14 ? "ArrowUp" : "",
            ].filter(Boolean),
          );
          for (const k of held)
            if (!keys.has(k)) {
              await page.keyboard.up(k);
              held.delete(k);
            }
          for (const k of keys)
            if (!held.has(k)) {
              await page.keyboard.down(k);
              held.add(k);
            }
        }
        await page.waitForTimeout(60);
      }
      throw Error("Navigation timed out");
    };
    const doAction = async (name) => {
      if (await swim(name)) return;
      await btn(name).waitFor({ timeout: 2000 });
      if (phone) await click(name);
      else await page.keyboard.press("Space");
      await page.waitForTimeout(95);
    };
    await doAction("Give crumbs");
    assert(await read("data.friend"));
    await doAction("Open clam");
    assert.deepEqual(await read("data.taken"), [0]);
    await page.keyboard.press("Space");
    assert.equal(await read("data.taken.length"), 1);
    await doAction("Say hello");
    assert(await read("data.shark && t-spin<3"));
    console.log("Friends and first ruby OK");
    // REEF-03, REEF-05. Uniqueness, saved progress and build gate.
    for (let i = 2; i <= 5; i++) {
      await doAction("Open clam");
      assert.equal(await read("new Set(data.taken).size"), i);
      if (i === 4) {
        assert(!(await read("data.built")));
        await page.reload();
        await click("Continue");
        assert.equal(await read("data.taken.length"), 4);
        await click("Bubble tornado");
        assert(await read("t-spin<3"));
      }
    }
    await doAction("Build palace");
    assert(await read("data.built && balance()===0 && message.includes('You won!')"));
    await page.waitForTimeout(700);
    await click("Swim inside");
    await btn("Bedroom").waitFor({ timeout: 6000 });
    assert.equal(await read("mode"), "Pool");
    console.log("Palace and tunnel OK");
    // REEF-04. TV, artwork and wardrobe.
    await click("Living room");
    await click("Watch TV");
    await click("Back");
    assert(await read("autoTarget!==null"));
    await click("Bedroom");
    await click("Dress up");
    await click("hair 2");
    await click("Done");
    await click("Draw");
    await click("Color 5");
    if (phone) {
      await page.touchscreen.tap(width / 2, height / 2);
    } else {
      await page.mouse.move(width / 2, height / 2);
      await page.mouse.down();
      await page.mouse.move(width / 2 + 45, height / 2 + 23, { steps: 7 });
      await page.mouse.up();
    }
    await click("Hang picture");
    assert(await read("data.art.includes(5)"));
    await click("Dive out");
    assert.equal(await read("objective().index"), await read("autoTarget"));
    await click("Pause");
    await click("Resume");
    await page.reload();
    await click("Continue");
    assert(await read("autoTarget!==null && objective().index===autoTarget"));
    assert(await read("data.built && data.art.includes(5) && data.colors.hair!==original.hair"));
    if (phone) {
      await finger("touchStart", width * 0.7, height * 0.5);
      await finger("touchCancel");
      assert(await read("touch===null"));
    } else {
      for (let i = 6; i <= 10; i++) await doAction("Open clam");
      assert.equal(await read("data.taken.length"), 10);
    }
    await click("Pause");
    await click("Title screen");
    await click("New game");
    await click("Keep diving");
    await click("New game");
    await click("Start over");
    assert(await read("!data.friend&&!data.built&&data.taken.length===0&&!data.art.length"));
    assert.deepEqual(errors, []);
    console.log(phone ? "Touch OK" : "Keyboard OK");
  } catch (e) {
    console.error(
      errors,
      await read("JSON.stringify({mode,gems:data.taken,goal:objective()})").catch(() => null),
    );
    throw e;
  } finally {
    await page.close();
  }
}
// REEF-05. Corrupt data, storage refusal and a newer save from another tab.
async function storageChecks(browser) {
  const context = await browser.newContext({ viewport: { width: 320, height: 568 } });
  const p = await context.newPage();
  const button = (name) => p.getByRole("button", { name, exact: true });
  const id = "luna-and-bubbles.v1";
  try {
    await p.goto(url);
    await p.evaluate((k) => localStorage.setItem(k, "{"), id);
    await p.reload();
    await button("Start dive").click();
    await button("Pause").click();
    assert.equal(await p.evaluate((k) => localStorage.getItem(k), id), "{");
    await button("Title screen").click();
    await button("New game").click();
    await button("Start over").click();
    await button("Pause").click();
    const before = await p.evaluate((k) => JSON.parse(localStorage.getItem(k)), id);
    assert.equal(before.friend, false);
    const other = await p.context().newPage();
    await other.goto(url);
    await other.evaluate(([k, d]) => localStorage.setItem(k, JSON.stringify({ ...d, x: 199 })), [id, before]);
    await p.bringToFront();
    await button("Resume").click();
    await button("Pause").click();
    assert.equal(await p.evaluate((k) => JSON.parse(localStorage.getItem(k)).x, id), 199);
    await other.close();
    await p.addInitScript(() =>
      Object.defineProperty(window, "localStorage", {
        get() {
          throw Error("disabled");
        },
      }),
    );
    await p.reload();
    await button("Start dive").click();
    await button("Pause").click();
    await button("Resume").click();
    assert(await p.evaluate("volatile && mode==='sea'"));
    console.log("Storage recovery OK");
  } finally {
    await context.close();
  }
}
// REEF-03, REEF-07. Resume an earlier save at a real clam, independently of the quest arrow.
async function freeSwim(browser) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
  const get = (expr) => page.evaluate(expr);
  const tap = (name) => page.getByRole("button", { name, exact: true }).tap({ timeout: 3000 });
  const resumeAt = async (x, y, changes = {}) => {
    await page.evaluate(
      ([x, y, changes]) => {
        const key = "luna-and-bubbles.v1";
        const save = JSON.parse(localStorage.getItem(key)) || {
          friend: true,
          shark: false,
          taken: [0],
          art: [],
        };
        localStorage.setItem(key, JSON.stringify({ ...save, x, y, ...changes }));
      },
      [x, y, changes],
    );
    await page.reload();
    await tap("Continue");
  };
  try {
    await page.goto(url);
    await resumeAt(748, 137);
    await page.keyboard.press("Space");
    assert.deepEqual(await get("data.taken"), [0, 1], "Second clam blocked before greeting Sharky");
    await page.keyboard.press("Space");
    assert.deepEqual(await get("data.taken"), [0, 1]);
    await resumeAt(897, 435);
    await tap("Open clam");
    await resumeAt(1004, 326);
    await page.keyboard.down("ArrowRight");
    await page.waitForFunction("data.taken.includes(2)", null, { timeout: 3000 });
    await page.keyboard.up("ArrowRight");
    await page.keyboard.press("Space");
    assert.deepEqual(await get("data.taken"), [0, 1, 8, 2]);
    await resumeAt(1290, 193);
    await page.waitForFunction("data.taken.length===5", null, { timeout: 3000 });
    await resumeAt(1600, 309);
    await page.waitForFunction("data.taken.length===6", null, { timeout: 3000 });
    await resumeAt(1450, 445);
    await tap("Build palace");
    assert(await get("data.built && !data.shark"));
    await resumeAt(2110, 358, { clue: 5 });
    await page.waitForFunction("data.taken.includes(6)", null, { timeout: 3000 });
    assert(await get("autoTarget===5 && data.taken.length===7"));
    await resumeAt(1450, 445);
    await tap("Swim inside");
    assert.equal(await get("mode"), "Tunnel");
    await resumeAt(615, 180);
    await tap("Say hello");
    assert(await get("data.shark && autoTarget===5"));
    console.log("Out-of-order pickups, palace and late Sharky OK");
  } finally {
    await page.close();
  }
}
// REEF-08 through REEF-11. Exercise the same controls with an old save and a controlled wall clock.
async function expansion(browser) {
  const p = await browser.newPage({ viewport: { width: 360, height: 760 }, hasTouch: true });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const read = (expression) => p.evaluate(expression);
  const tap = (name) => p.getByRole("button", { name, exact: true }).tap({ timeout: 5500 });
  const epoch = 1800000000000;
  const clock = (ms) => p.clock.setFixedTime(new Date(epoch + ms));
  const resume = async (state) => {
    await p.evaluate((d) => localStorage.setItem("luna-and-bubbles.v1", JSON.stringify(d)), state);
    await p.reload();
    await tap("Continue");
  };
  const old = { friend: true, shark: true, taken: [0], x: 748, y: 137, art: [2, 3] };
  try {
    await clock(0);
    await p.goto(url);
    await resume(old);
    await tap("Open clam");
    assert(await read("balance()===2 && waitSeconds(1)===45"));
    await clock(44999);
    await p.reload();
    await tap("Continue");
    await p.keyboard.press("Space");
    assert(await read("balance()===2 && waitSeconds(1)===1"));
    for (let n = 1; n <= 3; n++) {
      await clock(45000 * n);
      await tap("Open clam");
      await p.keyboard.press("Space");
      assert(await read(`balance()===${2 + n} && data.taken.length===2`));
    }
    assert(await read("objective().act==='Build palace'"));
    // Make the fifth gem before closing the page. Spend it when returning to the gate.
    await resume({ ...(await read("data")), x: 1450, y: 445 });
    await tap("Build palace");
    assert(await read("data.built && balance()===0 && message.startsWith('You won')"));
    await tap("Home");
    await tap("More rooms");
    await tap("Build Aquarium");
    assert(await read("mode==='Rooms' && !data.rooms.length && balance()===0"));
    // The first ten gems on an earlier completed dive paid for the castle and leave five.
    await resume({ ...old, taken: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], built: true, x: 4915, y: 1010 });
    assert(await read("balance()===5 && data.built && data.art[1]===3"));
    await p.keyboard.down("ArrowRight");
    await p.waitForFunction("data.taken.includes(29)", null, { timeout: 3500 });
    // REEF-08. From the same starting point, swim past the old limit of 5058.
    await p.waitForFunction("data.x === 5088 && Math.abs(camX + W - 5110) < 1", null, { timeout: 4500 });
    await p.keyboard.up("ArrowRight");
    assert(await read("data.x>4900 && data.y>1000 && balance()===6"));
    await tap("Pause");
    await p.reload();
    await tap("Continue");
    await p.waitForFunction("mode === 'sea' && data.x === 5088", null, { timeout: 2500 });
    assert(await read("worldH === 1120 && balance() === 6 && data.art[1] === 3"));
    await p.keyboard.down("ArrowLeft");
    await p.waitForFunction("data.x < 5058", null, { timeout: 2500 });
    await p.keyboard.up("ArrowLeft");
    await tap("Home");
    await tap("More rooms");
    await tap("Build Music room");
    assert(await read("balance()===3 && data.rooms.length===1"));
    await tap("Play song");
    await tap("More rooms");
    await tap("Visit Music room");
    assert(await read("balance()===3"));
    await tap("More rooms");
    await tap("Build Guest room");
    await tap("Lamp off");
    await tap("Dive out");
    await p.reload();
    await tap("Continue");
    assert(await read("balance()===0 && data.rooms.length===2 && data.built"));
    const all = await read("shells.map((_,i)=>i)");
    assert.equal(all.length, 30);
    await resume({
      ...old,
      taken: all,
      readyAt: all.map(() => epoch + 180000),
      built: true,
      x: 1450,
      y: 445,
    });
    assert(await read("objective().act==='Swim inside'"));
    await tap("Swim inside");
    await tap("More rooms");
    await tap("Build Aquarium");
    await tap("Feed fish");
    await tap("More rooms");
    await tap("Pool");
    await tap("Living room");
    await tap("Watch TV");
    assert(await read("autoTarget===null"));
    await clock(180000);
    await p.waitForFunction("autoTarget!==null", null, { timeout: 3000 });
    assert.deepEqual(errors, []);
    console.log("Refills, far reef, old saves, palace win, room purchases and tide recovery OK");
  } finally {
    await p.close();
  }
}
// REEF-10, REEF-50, REEF-51, REEF-52. Return with all original extensions already built.
async function palaceChecks(browser) {
  const p = await browser.newPage({ viewport: { width: 320, height: 568 }, hasTouch: true });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const read = (expr) => p.evaluate(expr);
  const button = (name) => p.getByRole("button", { name, exact: true });
  const tap = (name) => button(name).tap({ timeout: 5500 });
  const enter = async (name) => {
    await button(name).focus({ timeout: 5500 });
    await p.keyboard.press("Enter");
  };
  const originalRooms = ["Guest room", "Music room", "Aquarium"];
  const additions = ["Moon Room", "Starfish Cinema", "Seashell Bakery"];
  try {
    await p.goto(url);
    await p.evaluate(
      (rooms) =>
        localStorage.setItem(
          "luna-and-bubbles.v1",
          JSON.stringify({
            friend: true,
            shark: true,
            taken: [0],
            earned: 23,
            built: true,
            x: 5058,
            y: 780,
            art: [2, 3],
            rooms,
          }),
        ),
      originalRooms,
    );
    await p.reload();
    await tap("Continue");
    assert(await read("balance()===9 && data.rooms.length===3"));
    await tap("Home");
    await tap("More rooms");
    await enter("Build Moon Room");
    assert(await read("balance()===6 && mode==='Moon Room'"));
    await enter("Swap seats");
    await tap("Moon shape");
    assert(await read("toys.cushion===1 && toys.phase===1"));
    await tap("More rooms");
    await tap("Build Starfish Cinema");
    assert(await read("balance()===3 && mode==='Starfish Cinema'"));
    await tap("1 Bubbles");
    await tap("2 Sharky");
    await tap("3 Bubbles");
    assert.deepEqual(await read("toys.cast"), ["Sharky", "Bubbles", "Sharky"]);
    await tap("Play movie");
    await p.waitForFunction("toys.started !== null && t-toys.started>=7.2", null, { timeout: 19000 });
    await enter("Replay");
    assert(await read("t-toys.started < 2.4"));
    await tap("Edit");
    assert(await read("toys.started===null && toys.cast[0]==='Sharky'"));
    await tap("More rooms");
    await tap("Build Seashell Bakery");
    assert(await read("balance()===0 && mode==='Seashell Bakery'"));
    for (const name of ["Frosting", "Topping", "Wrapper"]) await tap(name);
    await tap("More rooms");
    await tap("Visit Seashell Bakery");
    assert(await read("toys.icing===1 && toys.topping===1 && toys.wrapper===1 && balance()===0"));
    await tap("Dive out");
    await p.reload();
    await tap("Continue");
    assert.deepEqual(await read("data.rooms"), originalRooms.concat(additions));
    assert(await read("balance()===0 && data.art[1]===3 && toys.icing===0 && toys.cast[0]==='Bubbles'"));
    await tap("Home");
    for (const room of [...originalRooms, ...additions]) {
      await tap("More rooms");
      await tap(`Visit ${room}`);
      assert.equal(await read("mode"), room);
      assert(await read("balance()===0 && data.rooms.length===6"));
    }
    await tap("Topping");
    await tap("Dive out");
    await tap("Pause");
    await tap("Title screen");
    await tap("New game");
    await tap("Start over");
    assert(await read("toys.topping===0 && data.rooms.length===0 && !data.built"));
    assert.deepEqual(errors, []);
    console.log("Six rooms, creative controls, migration and free revisits OK");
  } finally {
    await p.close();
  }
}
async function test() {
  const b = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || "chrome", headless: true });
  try {
    await freeSwim(b);
    await expansion(b);
    await palaceChecks(b);
    const result = await Promise.allSettled([run(b, true), run(b, false), storageChecks(b)]);
    for (const r of result) if (r.status === "rejected") throw r.reason;
  } finally {
    await b.close();
  }
}
test().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
