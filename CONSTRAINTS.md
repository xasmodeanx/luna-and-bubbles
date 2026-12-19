# Limits that shape this game

These limits apply to the [current build](RELEASE.md#baseline). Trace them through the [architecture](ARCHITECTURE.md) and the [player journeys](CONOPS.md). If a limit changes, recheck the affected journeys and rules before changing the approach.

| ID | Limit and applicability | Basis | Affected work | Recheck |
| --- | --- | --- | --- | --- |
| C1 | A public GitHub Pages project URL must open the game directly. It serves static files below a project path. | Owner's publishing brief, [D1](DESIGN.md#d1) and the published link | S1, S7, REEF-06. Relative paths, static delivery and no required server session. | Confirm the URL, visibility and subpath at deployment. Owner decides any host change. |
| C2 | The repository and root served by Pages are public, including ancillary files. Published Git history can persist. | Public hosting and [project boundaries](AGENTS.md) | S4, S6, S7, REEF-05 and REEF-06. Keep player data, private records, secrets and captures outside both. | Maintainer checks every outgoing path, file and commit before sending. Reassess any new collection or sharing with the owner first. |
| C3 | Browser storage is tied to an origin and browser profile. It can be denied, cleared, shared within an origin or changed by another tab. | Current [save implementation](game.js) and [storage checks](playtest.cjs) | S3 through S6, REEF-05, REEF-09, REEF-10. Use one writing tab. Expect separate progress across devices and unreliable persistence from file URLs. | Retest on changes to host, browser, data format or saving. A public path alone cannot isolate data on a shared origin. |
| C4 | The current client requires JavaScript and Canvas. Spatial play relies on vision and the desk requires a pointer. | [Page](index.html), [drawing controls](palace.js) and [audience review](AUDIENCE.md) | S1 through S5, REEF-01, REEF-02 and REEF-45. Keyboard navigation alone cannot draw a picture. | Maintainer rechecks controls, device support and accessible alternatives whenever input or rendering changes. |

C3 and C4 describe current technical limits. A broader access goal needs its own design and acceptance evidence. Keep earlier limits and their disposition in [history](CHANGELOG.md) when they change.
