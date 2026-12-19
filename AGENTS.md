# Development guide

Keep this an original, cheerful family scuba game. Preserve direct play from index.html and the [published link](https://xasmodeanx.github.io/luna-and-bubbles/). The repository and site are public. Keep credentials, personal details, transcripts, real saves, browser captures, tool installations and private notes outside them.

Read the [play guide](README.md), [current work](ROADMAP.md), [design](DESIGN.md) and affected journeys before editing. Check the branch, local changes, current scope and existing decisions. Protect unrelated work. An idea, a recorded decision, permission to implement and permission to publish are separate.

## Keep the record current

Update the affected records as soon as a decision settles and before relying on it. Keep tentative ideas marked as such. Record the reason and any correction. Do not wait for release or infer that the game already does what was agreed.

| When this changes | Maintain together |
| --- | --- |
| Player experience, wording, new device or audience | [Design](DESIGN.md), [journeys](CONOPS.md), [audience](AUDIENCE.md), [voice](VOICE.md) and the player guide. Follow each affected scenario through interruption and recovery. |
| A rule, scope, deadline or acceptance condition | [Requirements](REQUIREMENTS.md) and [verification](VERIFICATION.md). Keep stable REEF numbers and a matching T number. Keep the old meaning, reason and replacement in [history](CHANGELOG.md). |
| An imposed limit, implementation, stored field or dependency | [Constraints](CONSTRAINTS.md), [architecture](ARCHITECTURE.md), callers, save migration, [browser plan](tests/qa-browser/README.md) and [delivery](RELEASE.md). |
| Evidence, open work, operational risk or delivery | [Roadmap](ROADMAP.md), verification, change history, delivery and [sustainment](SUSTAINMENT.md). Record actual build, environment, observed scope and remaining gaps. |

Example — if the refill interval changes, preserve the old REEF-09 value in history. Revisit the countdown, opening ruby message, wall-clock deadlines, old saves, TV hints and boundary test. Mark the earlier evidence stale until the new limit is tested. A documentation task can record those follow-ups without changing the game.

## Checks

* Check the actual diff against the decisions. Compare both tables by ID and status. Each current rule needs one testable outcome, a plain explanation, reason, matching exercise, valid scenario, decision, source and scoped evidence. Check links and headings. Confirm no prior obligation silently disappeared. Have another reader follow a changed choice to the result.
* For implementation, run `node --check` on art.js, reef.js, palace.js, game.js and playtest.cjs individually. Check formatting and lint with the existing style. The four browser files share global names. Review them together in load order as well as separately.
* Run `node playtest.cjs` with Playwright and Chrome available. See [setup and replay](tests/qa-browser/reef/QA_PLAN.md) for hosted checks. Use isolated progress. Test old saves and the smallest affected view. Check the gold action against the actual nearby target. After a speed change, steer by hand and stop beside a clam.
* Before delivery, follow the [candidate checks](RELEASE.md#candidate-checks). Confirm no private content in any outgoing file or history. Keep any unfinished work and unconfirmed experience checks visible. Never mark a player judgment complete from an automated run.
