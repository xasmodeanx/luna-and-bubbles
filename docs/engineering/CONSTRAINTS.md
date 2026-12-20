# Luna and Bubbles — Constraints

- **Scope** Public hosting, controls and local progress on 582ce6b.
- **Status** current
- **Basis** [Player journeys](CONOPS.md) and [inspected boundaries](ARCHITECTURE.md).
- **Format** 1

## Constraints

| ID | Limit and applicability | Basis | Affected work | Recheck |
| --- | --- | --- | --- | --- |
| C1 | A public GitHub Pages project URL must open the game directly. It serves static files below a project path. | Owner's publishing brief, [D1](../../DESIGN.md#d1) and the published link | S1, S7, REEF-06. Relative paths, static delivery and no required server session. | Confirm the URL, visibility and subpath at deployment. Owner decides any host change. |
| C2 | The repository and root served by Pages are public, including ancillary files. Published Git history can persist. | Public hosting and [project boundaries](../../AGENTS.md) | S4, S6, S7, REEF-05 and REEF-06. Keep player data, private records, secrets and captures outside both. | Maintainer checks every outgoing path, file and commit before sending. Reassess any new collection or sharing with the owner first. |
| C3 | Browser storage is tied to an origin and browser profile. It can be denied, cleared, shared within an origin or changed by another tab. | Current [save implementation](../../game.js) and [storage checks](../../playtest.cjs) | S3 through S6, REEF-05, REEF-09, REEF-10. Use one writing tab. Expect separate progress across devices and unreliable persistence from file URLs. | Retest on changes to host, browser, data format or saving. A public path alone cannot isolate data on a shared origin. |
| C4 | The current client requires JavaScript and Canvas. Spatial play relies on vision and the desk requires a pointer. | [Page](../../index.html), [drawing controls](../../palace.js) and [audience review](AUDIENCE.md) | S1 through S5, REEF-01, REEF-02 and REEF-45. Keyboard navigation alone cannot draw a picture. | Maintainer rechecks controls, device support and accessible alternatives whenever input or rendering changes. |

### What can change

When a limit changes, reopen [architecture decisions](ARCHITECTURE.md#decisions) A1 for C1 and C2, A4 and A5 for C3 and A2 for C4. C1 comes from the publishing brief. C2 applies to every public path, even supporting files. C3 and C4 describe the current platform and design. Use [F02–F04 and F13](VERIFICATION.md#findings-and-gaps) before relying on storage and F05 before claiming assistive support. If a limit changes, trace it through the affected scenarios and [rules](REQUIREMENTS.md) and keep the former decision in [history](../../CHANGELOG.md). No wider access or data collection is implied.
