# Reef adventure browser plan

Use the [journeys](../../../docs/engineering/CONOPS.md), [expected results](../../../docs/engineering/VERIFICATION.md) and [voice checks](../../../docs/engineering/VOICE.md). Record the tested commit, address, browser, window size, input, method and result. A failed check and an unrun check have different meanings.

## Setup

Use Node with Playwright resolvable by Node and Chrome installed. The [release record](../../../RELEASE.md#baseline) lists the tested versions. Install test tools separately from the public tree. Check availability with `node -p "require('playwright/package.json').version"`. Use disposable browser contexts, no personal saves, no extensions and no signed-in profiles.

Run from the game root. The default command uses a file URL.

```sh
node playtest.cjs
```

Only for an authorized hosted replay, the following command runs the whole suite against the shared link. It writes and resets synthetic progress in fresh browser contexts. For a local rehearsal substitute the [isolated loopback address](../../../docs/engineering/index.md#commands). For a first-prize smoke check alone use [public entry](../../../ENGINEERING-BASELINE.md#public-entry).

```sh
node playtest.cjs https://xasmodeanx.github.io/luna-and-bubbles/
```

Expect exit zero for the local groups. The hosted comparison also needs a separate response and byte check. A missing browser is a blocked run. Preserve a sanitized failing step before changing anything.

## Automated replay

| Group | Conditions and expected observations |
| --- | --- |
| Guided · S1 to S4, S6 | 1056 × 594 keyboard and 360 × 740 emulated touch. Start, feed, open the ruby, greet Sharky, reach four, reload, find five, build and check the win. Visit the pool, TV, wardrobe and desk. Check restored picture data, hair and clue. Cancel and then confirm reset on disposable data. Check interrupted touch. Covers parts of T01 to T05, T11, T12, T18, T21, T24, T28, T29, T32, T39, T43, T45 and T47. |
| Free swim · S2 to S4 | 390 × 844. Resume near clams with one ruby and no shark. Pick up the second gem despite the arrow. Repeat on other clams, build without Sharky and keep a TV hint while collecting elsewhere. Meet Sharky afterwards. T03, T04, T07 and T28. |
| Storage · S6 | 320 × 568. Try malformed JSON, a newer tab and unavailable storage. Check ordinary play preserves unreadable data, the older tab stops writing and temporary play remains possible. T05. |
| Expansion · S2 to S5 | 360 × 760. Use synthetic saves and a fixed clock. Try 44,999 and 45,000 ms, then repeat to five from two clams. Check win and a refused purchase. Migrate an old ten-find palace, swim to the last clam and then to x = 5088, check the camera reaches 5110, pause, reload and swim west before using Home, buy music and guest rooms, revisit and reload. From another fixture buy the aquarium, feed fish and check an empty TV target recovers at refill. T03, T08 to T12, T43 and T49. |
| Palace · S5 and S6 | 320 × 568. Start at the former limit with three rooms owned and 23 gems earned. Buy Moon Room, Starfish Cinema and Seashell Bakery. Check balances of six, three and zero. Switch seats and moon, cast three shots and replay, change each cupcake layer. Return, reload, revisit six rooms free and reset a disposable dive. T05, T10, T50, T51 and T52. |
| Hosted · S7, separate run | Repeat on the project URL. Confirm a fresh page needs no login, every asset loads with the expected bytes and the first action works. T06. |

Guided steering reads the game's own objective. A fixture can place Luna near a target. Neither proves independent navigation across the whole map. Assertions on state cannot establish what a person perceived.

## Boundary and recovery checks

Use the [isolated fixtures](../../../ENGINEERING-BASELINE.md#isolated-replays) for failed writes, reset, Undo and conflicting tabs. Repeat the [earnings, bottom-edge and quota probes](../../../ENGINEERING-BASELINE.md#additional-replays) before trusting the stored state. Repeat the [pickup boundary](../../../docs/engineering/VERIFICATION.md#pickup-boundary) independently of guided steering. Preserve the first failure and the recovery separately. A successful retry does not erase the prior outcome. For the all-empty TV test, distinguish reading the cue, setting an automatic target and actually swimming to that clam.

## Extra

This historical replay on the 2026-12-18 build uses a clean file export, Chrome with emulated touch at 320 × 568 and a controlled wall clock. It is separate from the routine runner.

1. Resume a synthetic dive with both friends, empty art and no discoveries at (430, 276). Check the greeting names Luna. Open the ruby clam. Advance the clock by 45 seconds and open the same clam again. Repeat until six pickups from that one index.
2. At four and five, copy the current test state, change only the position to (1450, 445) and resume. Check the building action is absent at four and present at five. Resume the original test state after each check. Build at six and expect one left and a win message.
3. Keep the built state and set lifetime earnings to 14 in the disposable save. Return Home. Buy the guest room, music room and aquarium in order. Expect balances of six, three and zero. Reload, enter each once more and verify three owned rooms and zero balance. This isolates pricing from the separate challenge of earning every gem in one continuous swim.

## Human replay

1. Start at 320 × 568, then rotate and repeat on a larger screen. Try a physical phone as well as keyboard. Compare the title, diver, opening, nest, crumbs and first gem against T13 through T25 and T32 through T34. Pause, resume and release a touch midway. Check aim, contrast, line length and clipping.
2. Skip the arrow after the ruby. Swim east and down from the nest without a fixture, then back. Identify sharks, other fish, eels, arches and jellyfish. Try the tail trick with sound on and muted. Check paths recover and identify the two laughs separately. T07, T08 and T26 through T31.
3. Stop over an empty shell. Expect no automatic farming. Swim back after refill. Check single-color repeats where feasible, build with a surplus and observe the actual debit, message and confetti. Compare the tower statue and passage in both directions. T03, T04, T09, T11, T12 and T35 through T41.
4. Check each room against T42 through T48. Read the TV clue, follow it and try an empty reef. Draw with all tools, undo, erase, hang and return. Inspect the actual wall and wardrobe. Earn and buy all six rooms in one dive. Verify each activity and a free revisit after reload. T10 and T49 through T52. Repeat the new room controls using only Tab and Enter. Drawing still requires a pointer. Swap movie stars, leave during play and return to edit. Check cupcake, moon and movie choices survive room changes and reset on reload. Confirm that the bedroom picture survives.
5. Check focus, spoken status, silent play, disabled storage and shared-device warnings. Verify labels still match the available action after a delay or scene change. Complete S6 without overwriting real data. Record unanswered questions separately from failures.

## Records

From the [entry point](../../../README.md), locate a rule, its rationale, a journey, an implementation location and the actual scope of evidence. Compare an older version in the change record. Have a new maintainer recover an issue from [the author’s next development review](../../../docs/engineering/ROADMAP.md#next-development-review), then locate the [assurance summary](../../../docs/engineering/VERIFICATION.md#assurance-by-obligation). Ask what to do next. Check a narrow screen and a desktop. Follow the [maintenance instructions](../../../AGENTS.md) on a disposable copy. Simulate a changed condition and confirm the affected result would be marked stale. Preserve open experience findings until a person checks them.
