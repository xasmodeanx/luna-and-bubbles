# Luna and Bubbles — Engineering guide

- **Scope** Game 582ce6b, browser play, local checks and the public project link.
- **Status** current
- **Basis** [Creative decisions](../../DESIGN.md), [release identity](../../RELEASE.md#baseline) and the [recorded observations](VERIFICATION.md#results-and-evidence).
- **Format** 1

## Start here

| Task | Actor | First scenario |
| --- | --- | --- |
| Open the game and swim | Player or helper | [S1 · First dive](CONOPS.md#scenarios) and the [short play guide](../../README.md#how-to-play) |
| Find a second gem or win | Explorer | [S2 · Reef](CONOPS.md#s2) and [S3 · Palace](CONOPS.md#s3) |
| Draw or build a room | Creator | [S4 · Home](CONOPS.md#s4) and [S5 · More rooms](CONOPS.md#s5) |
| Protect a shared save | Returning family | [S6 · Return](CONOPS.md#s6) |
| Check a report or change | Maintainer | [S7 · Reproduce](CONOPS.md#s7) and [current priorities](ROADMAP.md#where-we-are) |

## Commands

| Directory | Prerequisites | Action | Expected signal | Failure and recovery |
| --- | --- | --- | --- | --- |
| Repository root | Modern browser with JavaScript and Canvas | Open [index.html](../../index.html) as a local file in the browser. Use a fresh profile for tests. | Start dive leads to a swimmer, a starfish shelf and Meet Bubbles. | If a file URL fails, check script paths and try the static subpath below. Record the difference. |
| Parent of the [clean export](../../ENGINEERING-BASELINE.md#rebuild-the-test-input) named luna-and-bubbles | Python 3 and a disposable browser profile | Run `python -m http.server 8080 --bind 127.0.0.1` from the isolated site folder containing just that export. Open `http://127.0.0.1:8080/luna-and-bubbles/`. Stop with Ctrl+C. | The page loads all five neighboring files and tapping Start dive works. | Check that the directory name matches, use a free port and verify the requested paths. Never serve a folder containing private material. |
| Repository root | Git and Node | Run `git status -sb` and `git rev-parse HEAD`. Run `node --check game.js` and repeat for art.js, reef.js, palace.js and playtest.cjs. | Known inputs and exit 0 for each syntax check. | Preserve outside edits. Record a failing file and stop relying on earlier results. |
| Repository root | Node, Playwright and installed Chrome. See [versions](../../RELEASE.md#baseline). | Run `node -p "require('playwright/package.json').version"` then `node playtest.cjs`. [Replay details](../../tests/qa-browser/reef/QA_PLAN.md). | Exit 0 after free swim, expansion, rooms, storage, keyboard and touch. Output order can vary. | Missing tools block the run. On a failing assertion preserve the fixture and message, reproduce in isolation and compare the relevant case. |
| Export root | Python 3.10 or later, complete project export | Run `python -IB tests/check_records.py`. Check [the original inventory](../../ENGINEERING-BASELINE.md#record-checks) from a full checkout. | Matching labels, result links, scenario coverage and runtime bytes. [Assurance by rule](VERIFICATION.md#assurance-by-obligation) states the limits. | Investigate missing rows, changed identities or line endings. Preserve the expected list until the change is explained. |
| Repository root or tests/qa-browser/reef | Git and the public files | From a nested directory run `git rev-parse --show-toplevel`. Read any nearer instructions, then root [AGENTS.md](../../AGENTS.md). For a quick check use [the pickup boundary](VERIFICATION.md#pickup-boundary). | A reader can find the rule, expected observation, reproduction and remaining gap. | If an entry link breaks, use [README](../../README.md) and verify the working revision before repairing the link. |

## Map

| Task | Authority | Implementation | Check |
| --- | --- | --- | --- |
| Identify the experience | [Scenarios](CONOPS.md), [audience](AUDIENCE.md), [voice](VOICE.md) | [Entry](../../index.html) and [controls](../../game.js) | [Validation](VERIFICATION.md#validation-cases) |
| Resolve a game rule | [Rule table](REQUIREMENTS.md) and [reasons for earlier changes](REQUIREMENTS.md#history) | [Component map](ARCHITECTURE.md#components-and-interfaces) | [Cases and results](VERIFICATION.md#verification-matrix) |
| Review a limit or recovery | [Constraints](CONSTRAINTS.md) and [decisions](ARCHITECTURE.md#decisions) | [Room state](../../palace.js) and [save state](../../game.js) | [Findings](VERIFICATION.md#findings-and-gaps) |
| Maintain the release | [Change history](../../CHANGELOG.md), [delivery](../../RELEASE.md) and [maintenance](../../SUSTAINMENT.md) | [Runtime inventory](../../release/reef.cdx.json) | [Browser plans](../../tests/qa-browser/README.md) and [roadmap](ROADMAP.md) |

## Open work

| Open item | Impact | Next check |
| --- | --- | --- |
| Save and drawing failures | A player can lose work or misunderstand what was saved. | Start with [F01–F04](VERIFICATION.md#findings-and-gaps). Reproduce on throwaway progress only. |
| Experience and accessibility | Story beats and physical device use still need confirmation. | Use [the current plan](ROADMAP.md#open-work) before scheduling any changes. |

### Reading the evidence

Start from the player's action, find its S number and then its REEF number. For example, S2 → REEF-07 → T07 and T07B → R07 and R07B. A result applies only to the stated procedure and game revision. [Review the intake](../../ENGINEERING-BASELINE.md) before carrying a result to another build. The eight earlier root manuals are archived in [project history](../../CHANGELOG.md#record-sources). On the next author-led game change, [recover open issues](ROADMAP.md#next-development-review) before selecting work.
