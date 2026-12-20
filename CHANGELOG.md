# Changes to the reef

## Record sources

The engineering review on 2026-12-19 moved eight records under the [engineering guide](docs/engineering/index.md). The eight superseded root manuals were retired after updating their callers. The [inventory comparison](ENGINEERING-BASELINE.md#inventory-reconciliation) explains the routes and preserves their history. Game files, hosting and the save format are unchanged. The [intake](ENGINEERING-BASELINE.md) separates the observed build from original decisions and earlier checks.

At [582ce6b](https://github.com/xasmodeanx/luna-and-bubbles/tree/582ce6bee0703570d46c7725a85ad425b2657d68/) keep the [decision wording](https://github.com/xasmodeanx/luna-and-bubbles/blob/582ce6bee0703570d46c7725a85ad425b2657d68/DESIGN.md), [52 obligations](https://github.com/xasmodeanx/luna-and-bubbles/blob/582ce6bee0703570d46c7725a85ad425b2657d68/REQUIREMENTS.md), [original T01–T52 procedures, results and gaps](https://github.com/xasmodeanx/luna-and-bubbles/blob/582ce6bee0703570d46c7725a85ad425b2657d68/VERIFICATION.md), [backlog](https://github.com/xasmodeanx/luna-and-bubbles/blob/582ce6bee0703570d46c7725a85ad425b2657d68/ROADMAP.md) and [browser plan](https://github.com/xasmodeanx/luna-and-bubbles/blob/582ce6bee0703570d46c7725a85ad425b2657d68/tests/qa-browser/reef/QA_PLAN.md). Historical evidence applies to the tested files and method only. A changed rule, implementation, test or environment needs a new result. No prior observation establishes family acceptance.

## 2026-12-19 · Three new rooms and a longer swim

The Moon Room, Starfish Cinema and Seashell Bakery join the original three optional rooms. Each costs three gems once. Buy in any order, then visit for free. Room ownership uses the existing save. Moon settings, movies and cupcake designs reset on reload. Close old tabs before playing to avoid older versions dropping new room names.

The eastern end grew by 30 logical pixels, about three feet at the chosen diver scale. The depth, speed, 30 clam locations and five-gem win stay the same. See [D4](DESIGN.md#d4) and [D9](DESIGN.md#d9).

## 2026-12-18 · Documentation update

The former combined guide now points to separate journeys, design decisions, rules, checks and maintenance records. This update changes no game files, save fields, controls or prices. Results still refer to the runtime below.

## 2026-12-18 · A bigger ocean

[Expanded game](https://github.com/xasmodeanx/luna-and-bubbles/commit/8c6e70a2ef1fd72eb82add79134d8e43c6e6c399) · [PR 2](https://github.com/xasmodeanx/luna-and-bubbles/pull/2)

The ocean doubled in width and depth. Thirty clams include the original ten. Each gem grows back after 45 seconds. Repeats count toward the five-gem castle and the three-gem extra rooms. Building wins and play continues. Home returns to the pool. Previous discoveries count once each on migration. A palace and its surplus carry forward. See [compatibility](RELEASE.md#compatibility) before returning to an older build.

## 2026-12-18 · Free exploration

[Pickup fix](https://github.com/xasmodeanx/luna-and-bubbles/commit/b2ef5245163bd02a97aa09708b08e7a1967912e6) · [PR 1](https://github.com/xasmodeanx/luna-and-bubbles/pull/1)

A player could collect the first ruby and then be blocked at another clam. The suggested destination controlled the available action. The guided test always followed the marker and missed it. A one-ruby reproduction exposed the failure. Nearby clams now win priority and contact works after the first ruby. REEF-07 keeps the off-route case. Existing saves continue.

## 2026-12-18 · First dive

[Launch](https://github.com/xasmodeanx/luna-and-bubbles/commit/2b7c676b52cde31e0ba6b0d11d16ddbafd1df3c9) introduced the reef, two buddies, ten clams, the palace, drawing, dress-up, TV hints and local progress on a public page.

## Rule history

The [previous inventory](https://github.com/xasmodeanx/luna-and-bubbles/blob/e93cadcabe0bdb730738ab0e83db0004f9c63763/REQUIREMENTS.md) and [checks](https://github.com/xasmodeanx/luna-and-bubbles/blob/e93cadcabe0bdb730738ab0e83db0004f9c63763/VERIFICATION.md) preserve the earlier limits.

* REEF-08 previously read “The explorable world shall extend to 5080 by 1120 logical pixels.” Luna asked for a longer swim. T08 now checks the new eastern stop, camera and reload beyond the old limit.
* REEF-10 previously read “Each of three additional rooms shall cost three gems once.” Luna chose three more. T10 now checks migration and revisiting all six. T50, T51 and T52 exercise the activities.

The [launch record](https://github.com/xasmodeanx/luna-and-bubbles/blob/2b7c676b52cde31e0ba6b0d11d16ddbafd1df3c9/DESIGN.md), [pickup record](https://github.com/xasmodeanx/luna-and-bubbles/blob/b2ef5245163bd02a97aa09708b08e7a1967912e6/DESIGN.md) and [expanded record](https://github.com/xasmodeanx/luna-and-bubbles/blob/8c6e70a2ef1fd72eb82add79134d8e43c6e6c399/DESIGN.md) preserve the original wording, reasons and complete regression routes.

* REEF-01, REEF-02, REEF-04, REEF-05 and REEF-06 survive from launch. REEF-07 carries the free-swim fix. REEF-08, REEF-09 and REEF-10 began with the expansion settings. Their exercises remain in [verification](docs/engineering/VERIFICATION.md).
* The former REEF-03 read “Five different clam pickups shall unlock building regardless of gem color.” Its exercise counted unique finds. The request for regrowth and more rooms led to five pickups from any source. The earlier exercise alone cannot verify a refill. T03 and T09 now cover repeats and time separately.
* The expansion's REEF-11 read “Building the palace shall spend five gems and win the adventure.” Keep the spend under REEF-11. REEF-12 takes the win so a missing celebration cannot hide behind correct arithmetic. T11 and T12 separate the results. REEF-49 preserves continued collecting.
* REEF-13 through REEF-48 make the creative brief traceable. The [decision record](DESIGN.md) preserves corrections and tentative ideas. Recording a choice here changes no shipped behavior.
