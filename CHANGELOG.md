# Changes to the reef

## Documentation update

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

The [launch record](https://github.com/xasmodeanx/luna-and-bubbles/blob/2b7c676b52cde31e0ba6b0d11d16ddbafd1df3c9/DESIGN.md), [pickup record](https://github.com/xasmodeanx/luna-and-bubbles/blob/b2ef5245163bd02a97aa09708b08e7a1967912e6/DESIGN.md) and [expanded record](https://github.com/xasmodeanx/luna-and-bubbles/blob/8c6e70a2ef1fd72eb82add79134d8e43c6e6c399/DESIGN.md) preserve the original wording, reasons and complete regression routes.

* REEF-01, REEF-02, REEF-04, REEF-05 and REEF-06 survive from launch. REEF-07 carries the free-swim fix. REEF-08, REEF-09 and REEF-10 carry the expansion settings. Their exercises remain in [verification](VERIFICATION.md).
* The former REEF-03 read “Five different clam pickups shall unlock building regardless of gem color.” Its exercise counted unique finds. The request for regrowth and more rooms led to five pickups from any source. The earlier exercise alone cannot verify a refill. T03 and T09 now cover repeats and time separately.
* The expansion's REEF-11 read “Building the palace shall spend five gems and win the adventure.” Keep the spend under REEF-11. REEF-12 takes the win so a missing celebration cannot hide behind correct arithmetic. T11 and T12 separate the results. REEF-49 preserves continued collecting.
* REEF-13 through REEF-48 make the creative brief traceable. The [decision record](DESIGN.md) preserves corrections and tentative ideas. Recording a choice here changes no shipped behavior.
