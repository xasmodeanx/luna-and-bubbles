# Development guide

## Engineering workflow

On every project turn, start with `docs/engineering/index.md`. Follow the links for this task to the governing decisions, checks and open findings. Before replying, compare the result with the request and check whether the affected records still agree. Update them within your authority. If the index is missing, use the README and existing project guidance. Flag gaps that affect the task and continue independent work.

## Project safeguards

From a nested directory, find the root with `git rev-parse --show-toplevel` and check for nearer instructions. Use the [guide](docs/engineering/index.md) and [first dive](docs/engineering/CONOPS.md#scenarios). Record observed and pending checks separately. Use distinct case IDs for new boundaries and keep the earlier results tied to the build they exercised.

Keep this an original, cheerful family scuba game. Preserve direct play from index.html and the [published link](https://xasmodeanx.github.io/luna-and-bubbles/). The repository and site are public. Keep credentials, personal details, transcripts, real saves, browser captures, tool installations and private notes outside them.

Read the [play guide](README.md), [current work](docs/engineering/ROADMAP.md), [design](DESIGN.md) and affected journeys before editing. Check the branch, local changes, current scope and existing decisions. Protect unrelated work. An idea, a recorded decision, permission to implement and permission to publish are separate.

## When the author starts the next game change

Before selecting work, recover [the open issues](docs/engineering/VERIFICATION.md#findings-and-gaps) and [the next development review](docs/engineering/ROADMAP.md#next-development-review). Match the author's request to the affected journeys. Flag relevant risks and preserve unrelated decisions and holds. Reproduce the original problem and its recovery before closing it. This list alone grants no authority to change the game.

## Keep the record current

Update the affected records as soon as a decision settles and before relying on it. Keep tentative ideas marked as such. Record the reason and any correction. Do not wait for release or infer that the game already does what was agreed.

| When this changes | Maintain together |
| --- | --- |
| Player experience, wording, new device or audience | [Design](DESIGN.md), [journeys](docs/engineering/CONOPS.md), [audience](docs/engineering/AUDIENCE.md), [voice](docs/engineering/VOICE.md) and the player guide. Follow each affected scenario through interruption and recovery. |
| A rule, scope, deadline or acceptance condition | [Requirements](docs/engineering/REQUIREMENTS.md) and [verification](docs/engineering/VERIFICATION.md). Keep stable REEF numbers and a matching T number. Keep the old meaning, reason and replacement in [history](CHANGELOG.md). |
| An imposed limit, implementation, stored field or dependency | [Constraints](docs/engineering/CONSTRAINTS.md), [architecture](docs/engineering/ARCHITECTURE.md), callers, save migration, [browser plan](tests/qa-browser/README.md) and [delivery](RELEASE.md). |
| Evidence, open work, operational risk or delivery | [Roadmap](docs/engineering/ROADMAP.md), verification, change history, delivery and [sustainment](SUSTAINMENT.md). Record actual build, environment, observed scope and remaining gaps. |

Example — if the refill interval changes, preserve the old REEF-09 value in history. Revisit the countdown, opening ruby message, wall-clock deadlines, old saves, TV hints and boundary test. Mark the earlier evidence stale until the new limit is tested. A documentation task can record those follow-ups without changing the game.

## Checks

* Run `python -IB tests/check_records.py` on clean exported bytes. Follow the [evidence checks](ENGINEERING-BASELINE.md#record-checks) for the independent historical comparison. Never rebuild the expected list from the two tables under review. Record authorized additions, revisions and retirements before refreshing it.
* Check the actual diff against the decisions. Compare both tables by ID and status. Each current rule needs one testable outcome, a plain explanation, reason, matching exercise, valid scenario, decision, source and scoped evidence. Check links and headings. Confirm no prior obligation silently disappeared. Have another reader follow a changed choice to the result.
* For implementation, run `node --check` on art.js, reef.js, palace.js, game.js and playtest.cjs individually. Check formatting and lint with the existing style. The four browser files share global names. Review them together in load order as well as separately.
* Run `node playtest.cjs` with Playwright and Chrome available. See [setup and replay](tests/qa-browser/reef/QA_PLAN.md) for hosted checks. Use isolated progress. Test old saves and the smallest affected view. Check the gold action against the actual nearby target. After a speed change, steer by hand and stop beside a clam.
* Before delivery, follow the [candidate checks](RELEASE.md#candidate-checks). Confirm no private content in any outgoing file or history. Keep any unfinished work and unconfirmed experience checks visible. Never mark a player judgment complete from an automated run.
