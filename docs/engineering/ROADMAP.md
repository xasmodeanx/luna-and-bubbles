# Luna and Bubbles — Roadmap

- **Scope** Current priorities for the six-room game. The records update leaves game behavior and release settings unchanged.
- **Status** current
- **Basis** [Decisions](../../DESIGN.md) and [findings](VERIFICATION.md#findings-and-gaps).
- **Format** 1

## Where we are

| Goal | Phase | Exit check | Evidence | Next action |
| --- | --- | --- | --- | --- |
| Make a gentle dive that grows into a home with friends | Engineering baseline reviewed. Game findings remain open. | Each rule has a replay, a scoped result and an owner for open work. A new reader can start from the public files. | [Game intake](../../ENGINEERING-BASELINE.md) and [assurance by obligation](VERIFICATION.md#assurance-by-obligation) | Recover all open findings when the author next initiates development. Keep player acceptance distinct from technical checks. |

## Open work

| Priority | Item | Backlog link | Impact | Status | Owner | Next check |
| --- | --- | --- | --- | --- | --- | --- |
| Now | Protect the previous stroke and saved art | [F01 and F02](VERIFICATION.md#findings-and-gaps) | Undo can remove more than expected. A picture can disappear after reload. | Reproduced, repair outside this review | Maintainer | Before a desk or saving change repeat T45B and T05W. Compare pixels and stored art. |
| Now | Keep shared progress safe | [F03, F04 and F13](VERIFICATION.md#findings-and-gaps) | Retries may persist purchases. Two tabs can disagree. The bottom save can shift slightly. | Single-tab advice in place. Overlap risk open. | Maintainer | Before a saving change test delayed events, failed writes and fresh reloads. Keep incompatible rollback on hold. |
| Next | Help a family find the next action | [F05, F06 and F12](VERIFICATION.md#findings-and-gaps) | Warnings can be missed. A single gem gets a plural label. | Needs participants | Designer and helper | At the next play session, try the opening muted, check actual assistive output and see whether More rooms is found unaided. Recheck singular counts. |
| Next | Check the opening and friends | [F07 and F08](VERIFICATION.md#findings-and-gaps) | The reason Bubbles is waiting and the two laughs can get lost. | Creative match open | Designer | Ask one question at a time about entry, Mom, the clip, the kick and the laughs. |
| Next | Review the palace and creative space | [F09 and F10](VERIFICATION.md#findings-and-gaps) | The reverse swim, construction order, statue, wardrobe and artwork can differ from the vision. | Open, preserve original choices | Designer | Review poses, four materials, seating, pool exit, supplies and picture capacity before changing room access. |
| Later | Revisit platform and save compatibility | [F11](VERIFICATION.md#findings-and-gaps) | An older client can drop new room names. A device change can strand a save. | Hold incompatible rollback | Release owner | On host, client or schema change test C1–C4 and restore a synthetic 23-gem save on the proposed client. |

### Next development review

The author’s next game request triggers review of **every open issue**, F01 through F13 in [the issue register](VERIFICATION.md#findings-and-gaps). Begin with the request and the affected S, D and REEF numbers. Show the author only the relevant choices, one at a time. Give priority to preventing lost work. Check the recorded reproduction, expected outcome and decisive next test. Keep unrelated findings open. A successful retry, an untested idea and permission to make a fix are separate decisions.

### Evidence to retain

Keep the [pickup correction and expanded reef](../../CHANGELOG.md#rule-history) as historical decisions. The hosted files were checked at 582ce6b. An independent keyboard dive bought all six rooms from a fresh start. Physical touch, unaided discovery and traversing the full map from the start remain open. Ask how far the extra stretch feels. Unselected ideas remain outside scope.

Before closing work, record the decision, cause and retest against the changed revision. If deferred, keep the reason, owner and next trigger. No roadmap entry authorizes a product change.
