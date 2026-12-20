# Luna and Bubbles — observed game baseline

On 19 December 2026 (Mountain time), the clean main checkout, origin/main and public build resolved to [582ce6bee0703570d46c7725a85ad425b2657d68](https://github.com/xasmodeanx/luna-and-bubbles/commit/582ce6bee0703570d46c7725a85ad425b2657d68), tree `0ccb8ba81baef61647f1d43367c34a2753ba8711`. The inventory covered all 25 tracked paths. Root AGENTS was the sole project instruction. No staged, untracked or ignored work appeared. This report describes that game. The [engineering guide](docs/engineering/index.md) and new records came later.

The lead knew the design, prior work and conversations. Independent code and play investigations began without prior guides or supplied answers, with filenames, instructions and source comments visible. The initial map and run observations were saved before comparison with the earlier records. The later comparison added the single-clam, landscape and funded room checks below. [Decisions](DESIGN.md) control intent. See [results](docs/engineering/VERIFICATION.md#results-and-evidence) for the scope of each observation and [history](CHANGELOG.md#record-sources) for the earlier evidence.

## Rebuild the test input

Use a disposable local folder outside the checkout. Keep saved games, captures and diagnostics out of the served directory. From the repository in Windows PowerShell with Git 2.45.0, Node 24.24.0, Playwright 1.62.1 and installed Chrome 157.0.8103.79, run the following. The export retains the original bytes. The archive and site are temporary test inputs.

```powershell
git status --porcelain=v2 --branch
git status --short --ignored
git ls-tree -r HEAD
$game = '582ce6bee0703570d46c7725a85ad425b2657d68'
$test = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid())
$site = Join-Path $test 'site/luna-and-bubbles'
New-Item -ItemType Directory -Path $site -Force
git archive --format=tar -o "$test/runtime.tar" $game -- .nojekyll index.html game.css art.js reef.js palace.js game.js playtest.cjs
tar -xf "$test/runtime.tar" -C $site
Push-Location $site
try {
  node -p "require('playwright/package.json').version"
  foreach ($f in 'art.js','reef.js','palace.js','game.js','playtest.cjs') {
    node --check $f
    if ($LASTEXITCODE) { throw $f }
  }
  node playtest.cjs
  if ($LASTEXITCODE) { throw 'Replay failed' }
} finally { Pop-Location }
```

Set up the [test prerequisites](tests/qa-browser/reef/QA_PLAN.md#setup) where Node can resolve them from the export. Use the default chrome channel for this comparison. The optional first argument changes the runner's URL and BROWSER_CHANNEL can override the browser. No package manifest, compilation, workflow or server is required by the tracked game. The release inventory excludes the test runner. Check each listed hash with `Get-FileHash` on the exported asset against [the six SHA-256 values](release/reef.cdx.json).

## Public entry

Read-only check at intake with existing repository access. Run `gh api repos/xasmodeanx/luna-and-bubbles`, then query the same path with `/commits/main`, `/pages` and `/pages/builds/latest`. The repo was public, main was the default, Pages used legacy branch publishing from main at / and the latest built commit matched. A local checkout alone cannot establish this.

Open the [project URL](https://xasmodeanx.github.io/luna-and-bubbles/) in an empty browser context. Fetch the root with its trailing slash and each actual relative asset URL using `Invoke-WebRequest -Uri $url -OutFile $temporaryFile -PassThru` into separate new temporary files. Compare status and SHA-256 with the export. All six returned 200 with equal bytes. HTML loads game.css then classic art.js, reef.js?v=3, palace.js?v=4 and game.js?v=4. The inline icon needs no image request. The files share globals. The order and query versions matter.

At 1024 × 576, Enter opened sea at (64,90). Hold Right past x 370, Down past y 221, give crumbs, head right past x 420 and press Space. Escape, reload, Continue. The test returned to sea near (420.55,231.85) with Bubbles, one find and taken [0]. This was a first-prize smoke check. No public storage faults or hosted full-suite run were induced in this review.

## How the tests can miss a player

The [runner](playtest.cjs) exited 0 for keyboard, touch, friends and ruby, palace and tunnel, free exploration, storage recovery, expansion and rooms. All five syntax checks passed.

* `run` steers by the game's objective and named controls, reads mode and progress and checks a canceled pointer. The same incorrect suggestion can guide both player and test. A separate keyboard run without positioning fixtures reached Sharky and clams 0–4, built with zero left, saw an unaffordable room refused and resumed.
* `freeSwim` starts near targets and skips Sharky. `expansion` fixes time, uses two clams and restores near the far corner. Neither measures the full crossing. `palaceChecks` migrates three rooms with 23 earned, exercises the new controls and samples reset fields. It cannot establish that a player spotted each change.
* `storageChecks` covers malformed text, a newer tab and a denied getter. A successful read followed by a failed write needs a separate check. A changed drawing in memory does not establish that the browser saved it.
* For the event, scene and save paths see [architecture](docs/engineering/ARCHITECTURE.md). Use [the browser plan](tests/qa-browser/reef/QA_PLAN.md#human-replay) for perceived motion, sound, physical phones, assistance and an uninterrupted dive.

## Isolated replays

Use a fresh local context on the exported file or use Python 3.12 from the isolated site parent as in the [commands](docs/engineering/index.md#commands). Never paste a fixture into a player's browser or the public page. For a test only, while at the title set a synthetic record in the test page, then reload and choose Continue. Replace fields as directed before each independent run. Values below are logical game coordinates unless labeled CSS.

```js
const fixture = { x: 1450, y: 445, friend: true, shark: true, taken: [0],
  earned: 8, art: [], built: true }
localStorage.setItem("luna-and-bubbles.v1", JSON.stringify(fixture))
```

Read `data`, `balance()`, `mode` and the independently parsed localStorage value after each action. Compare the actual prompt and view as well. Use a new context per fault. Unless stated otherwise, the following portrait probes used 320 × 568 on a loopback project path.

1. **Focus and targeting.** Start fresh, hold Right, dispatch window blur and release. Check the key set, touch and position twice after coasting. Resume steering with D and S. Tap Give crumbs and use Space near the ruby. Follow the [four pickup distances](docs/engineering/VERIFICATION.md#pickup-boundary). Disable JavaScript in another context to see the fallback.
2. **Wait and spend.** Fix Playwright's wall clock at 1800000000000 ms with `page.clock.setFixedTime(new Date(ms))`. Set x 430, y 276, earned 1, built false, readyAt [1800000045000]. Try Space one millisecond early. At the deadline stay still first, then press Space. At the gate try built false with earnings 4, 5 and 6. For the muted 854 × 412 file tour start with taken [], earned 0 at the nest clam and no deadlines. Reopen that clam every 45000 ms through six. At four and five, reload copies at the gate to check Build palace and restore the swimmer after each. Build at six. Reload, Swim inside, visit the lounge, bedroom and Draw. Choose Color 5 and mark (425,205) CSS. Hang picture, Dive out, reload, Continue, Home and Bedroom. Compare the wall and balance.
3. **Undo.** At 320 × 568 on the file URL, take the example record with taken [0,1,2,3,4,5,6,7] and art [3]. Swim inside → Bedroom → Draw → > for Marker. Click (170,190) CSS. Press at (5,220) outside the paper, move to (130,220) in 25 equal steps, release and click Undo. Compare `data.art.filter(Boolean).length` and `undo.length` throughout. Expect the first intentional mark to survive.
4. **Write failures.** In the disposable page after entering the room menu, save `window.realSet = Storage.prototype.setItem` and set `Storage.prototype.setItem = () => { throw new DOMException("test","QuotaExceededError") }`. Build Moon Room. Compare the message, rooms and stored data. Restore `Storage.prototype.setItem = window.realSet`, Dive out and reload. Separately use earned 5 and Home → Bedroom → Draw → Color 5. Tap (160,284) CSS. Inject the fault just before Hang picture and reload while writes still fail. Inspect the stored grid before and after.
5. **Recovery.** In two pages on one test origin, set the second record to x 199, taken [0], friend true, art [], y 137 and no earned field. Wait for stale in the first, pause there and reload. Separately use a raw opening brace as the entire saved value. Start dive and Pause. Check it is intact before confirming replacement on this disposable dive. Cancel a separate New game via Keep diving, then Continue. For normalization use x 99999, y −200, taken [0,0,999,−2], art [1,99], rooms Guest room twice, an unknown name and Moon Room in that order, plus a deadline 900000 ms ahead in slot zero.
6. **Interleaving model.** Run unmodified game.js and palace.js in two isolated Node 24.24.0 VM contexts with mock DOM, rendering and shared in-memory storage. Load the same built state with three spare gems. Let A finish its comparison read for Aquarium. At entry to A's mock setItem complete B’s Moon Room purchase before committing A's value. Delay storage events. Both reported success. Rereading showed only Aquarium. Throwing on A’s write instead preserved Moon Room. Repeat with unreadable data in A and a repaired save at x 199 in B. Delaying the event until after A confirmed replacement left x 64. Delivering it before confirmation preserved x 199. This forced ordering tests a possible race. Actual overlapping browser writes remain unverified.
7. **Funded room tour.** On the local file at 320 × 568 set earned 23 on the built fixture, go Home, then More rooms before each purchase. Buy Aquarium, Guest room, Music room, Moon Room, Starfish Cinema and Seashell Bakery. Record balance and mode each time. Swap seats and change the moon. Toggle all three cinema cards. Tap Frosting, Topping and Wrapper once each and inspect each change. Visit every room in reverse order. Compare toys, balance and ownership before and after Dive out, reload and Continue. Inspect the bedroom and dressing room, choose Done, Dive out and press T. Check the caption and spin age.
8. **Independent keyboard swim.** In a new empty Chrome context on the file at 320 × 568, press Enter and steer with WASD in real time, across then down or up. Use position readings to time steering without editing progress. Stop near (385,236) for crumbs and (430,276) for the first ruby. Use Space for both. Skip Sharky. Swim to (794,137), (1050,326), (1290,193), (1600,309) and the gate at (1450,445). Build with Space. Then swim to (1860,120), (2110,358) and (2320,208). Use Home → More rooms → Build Moon Room. Reload, Continue and return to that menu. R49 records the result.

A separate file reproduction from the project instructions repeated the first prize, the four pickup distances and the outside drag with the same outcomes. From a built save at (4915,1010) with eight discoveries 0–7, the last clam counted, x reached 5088 and the camera edge reached 5110. Reload retained that position. Steering west past 5058 and returning Home reached Pool. This establishes reproducibility from the written directions for those cases. It does not measure unaided discovery.

## Additional replays

These repeat checks use the same game and tool versions. Use only disposable contexts on the exported local file. Keep browser settings and player data untouched. Compare the stored JSON with visible cues as well as the game variables.

* **T07E and the one-gem rule.** In the 390 × 844 freeSwim route, start with one ruby. Copy the last saved state between positions as the runner does. At x 1004 hold Right until x exceeds 1030. Look for earned totals 2, 2, 3, 4, 4, 5, 6, 6 and 7 after Space, repeat Space, Open clam, movement, repeat Space, contacts 3 and 4, building and the off-clue prize. Compare the exact discovery order 0, 1, 8, 2, 3, 4, 6 and saved earnings. The clue is still 5. Independently, use the 28-pixel case at 320 × 568. For one throwaway context only, intercept the response for game.js?v=4 in the test browser and substitute an increment of two for the single increment in act. No repository or hosted bytes change. Both versions produced [0,1]. Only an explicit check for two lifetime gems rejected the faulty three. A clean context restored the expected two.
* **T05Y and the bottom edge.** At 320 × 568 start at (3050,1049), friend true, shark false, taken [0] and empty art. Hold Down for 550 ms. Release and pause. Compare y in memory and storage, reload and Continue, wait 350 ms, compare again and pause once more. Repeat from the same starting state.
* **T05Q and T05P under quota.** At 320 × 568 follow replay 4. Instead of replacing the setter, grow a separate temporary value on that disposable origin until another write raises QuotaExceededError. In the drawing trial fill after marking, before hanging. Compare the nonzero cells, display, Pause and accessible text. First reload with no free space. In a new run remove only the filler after Hang picture, then press Escape to retry the save. Compare the saved grid after reopening. The crayon can vary the ink count. For Moon Room fill before buying and restore space before Dive out. Compare the warning and subsequent Visit offer.
* **T10B from a fresh title.** In a new 320 × 568 context use the real clock, Enter and arrow keys. Swim across and then vertically, releasing about 11 pixels before each target. Skip an axis if already within 14 pixels. Allow 285 ms to settle. Read position to time steering. Give crumbs and open the ruby using Space. Skip Sharky. Visit shell indices 1, 8, 2, 3, 4, 5, 6, 7, 17, 20, 19, 23, 25, 28, 27, 26, 24, 22, 21, 18, 16 and 15 in that order using the [map coordinates](game.js). Compare stored earnings and the exact list after every find. Spend five at the gate. Use Tab and Enter for Swim inside and More rooms. Buy Guest room, Music room, Aquarium, Moon Room, Starfish Cinema and Seashell Bakery. Revisit in reverse. Dive out, pause, reload and return Home to check the menu. No progress edits or clock controls. The route was known to the tester.

## Inventory reconciliation

The first inspection preserved the 25-path tree at 582ce6b before comparing prior claims. The subsequent records review started with that same live source, nine unchanged non-document paths and 26 local Markdown files, including the ten additions. The initial record conversion had no outside edits at recheck. The original [tree](https://github.com/xasmodeanx/luna-and-bubbles/tree/582ce6bee0703570d46c7725a85ad425b2657d68/) preserves each incoming file. Earlier [editions and results](CHANGELOG.md#record-sources) remain dated evidence.

| Starting material | Disposition and reason |
| --- | --- |
| Six browser assets, .nojekyll, playtest.cjs and release/reef.cdx.json | Preserved byte for byte. Same user controls, state, prices, static delivery, tests and dependency inventory. No tracked builder or source generator for these guides. |
| Root AGENTS.md and README.md | Reconciled project instructions and two reader routes. No nested overrides or competing assistant manuals found. Existing privacy, decision, review and release controls remain. |
| Root CONOPS, CONSTRAINTS, REQUIREMENTS, AUDIENCE, VOICE, ARCHITECTURE, VERIFICATION and ROADMAP Markdown pages | Replaced by their namesakes under [the guide](docs/engineering/index.md). Retired the eight interim root pointers. No active code, test, configuration or local documentation consumer required them. An old relative bookmark may fail. Use the guide or the historical tree. External bookmarks are unknown. |
| DESIGN.md, CHANGELOG.md, RELEASE.md and SUSTAINMENT.md | Retained for separate decisions, lineage, delivery and incident response. No parallel rule or result table. D1–D9 retain the original corrections, tentative ideas, limits, spend and author choices. |
| tests/qa-browser/README.md and reef/QA_PLAN.md beneath it | Retained as procedure index and replay plan. Distinguish local, hosted and human checks and link the current records. |
| Nine new engineering pages and this baseline | Preserved and reconciled. Scenarios S1–S7 cover play through maintenance. C1–C4 retain public access, privacy, origin storage and interaction limits. Recheck open decisions before a change. |
| Earlier requirements and checks | [Rule changes](CHANGELOG.md#rule-history) and [history](docs/engineering/REQUIREMENTS.md#history) keep the six launch IDs, pickup fix 07, expansion 08–11, revised 03, split 11→11 and 12, separate 13–49 including continued play, and 50–52. The latest map and room count revise 08 and 10. No ID retirements, aliases or reassignment. T01–T52 keep their subjects. Older results never count as current runs. |
| Local issues and holds | Preserve F01–F12 and add F13. Recover [all open issues](docs/engineering/ROADMAP.md#next-development-review) when the author starts the next game change. Maintain the [release hold and recovery rules](RELEASE.md#recovery). No player acceptance or rollback inferred. |

## Record checks

The new [expected list](docs/evidence/expected-ids.txt) comes from the frozen pre-conversion requirements. Two independent extractions agreed on 52 IDs, UTF-8 with LF including the last line, SHA-256 `f1e29a14733c7eceb81aa3a8d97d48702f666e38356ee1c5bbe20f9d071fe5cb`. In a full checkout use `git show 582ce6bee0703570d46c7725a85ad425b2657d68:REQUIREMENTS.md`. Compare the first cell of each REEF row before any line break markup, in order. Compare labels, wording and rationale separately. The only explanation correction concerns the map margins in REEF-08. If history is unavailable, recover the frozen revision before certifying lineage.

Run `python -IB tests/check_records.py` at the root of a clean export of the complete candidate, using Python 3.10 or later. This [check](tests/check_records.py) compares the live pair to the separately maintained list, checks case and result ownership and compares the six exact asset hashes and application references. A T case uses the same suffix after R, with retries numbered from 2. VAL cases use RV plus the scenario number, with M for a model exercise. Git line ending conversion may affect worktree bytes. Use a clean export to diagnose a difference. Review new IDs or changes against the decision record before changing the list. This comparison cannot judge meaning, real play or acceptance.

In separate disposable exports remove REEF-07 from both tables, swap T07 and T07B in their result rows without changing totals, and duplicate a runtime component. Each check must reject the changed input and pass on a fresh original. Recheck navigation from the root and the nested browser plan. A reader following a retired path should find the original in the historical tree and the current answer through the README.

## Comparison and limits

The [earlier plan](CHANGELOG.md#record-sources) supplied useful scenarios. The new results separate the one-clam test from mixtures, sampled resets from all fields, a clue target from its discovery, a visible picture from persistence and sequential protection from simultaneous writes. The first win still takes five pickups. The paid rooms are optional. The length estimate uses a sprite scale. The story, appearance, room order and sharing risks remain visible in [open findings](docs/engineering/VERIFICATION.md#findings-and-gaps). Retain the [compatibility hold](RELEASE.md#recovery). Neither this review nor a green script is a release decision.
