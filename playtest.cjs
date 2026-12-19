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
      let fingerDown = false;
      while (Date.now() < deadline) {
        const [x, y, px, py, w, h, act] = await read(
          "(()=>{const g=objective();return [g.x-data.x,g.y-data.y,data.x-camX,data.y-camY,W,H,g.act]})()",
        );
        if (expected) assert.equal(act, expected);
        if (Math.hypot(x, y) < 29) {
          await release();
          await page.waitForTimeout(125);
          return act;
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
      await swim(name);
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
    assert(await read("data.built"));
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
async function test() {
  const b = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || "chrome", headless: true });
  try {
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
