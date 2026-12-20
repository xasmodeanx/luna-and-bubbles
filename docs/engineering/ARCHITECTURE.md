# Luna and Bubbles — Architecture

- **Scope** Current game runtime at 582ce6b, static publication, browser state and the isolated runner.
- **Status** current
- **Basis** [Runtime evidence](../../ENGINEERING-BASELINE.md), [constraints](CONSTRAINTS.md) and [game decisions](../../DESIGN.md).
- **Format** 1

## Context

| Boundary | Dependencies | State ownership |
| --- | --- | --- |
| Published page or file | [index.html](../../index.html), [game.css](../../game.css), four ordered classic scripts, Canvas 2D and browser events | The browser runs the whole simulation. There is no game server, user account or package build. The [release record](../../RELEASE.md#baseline) identifies the six delivered files. |
| Game session | Logical pixels, animation frames, optional Web Audio, system clock | game.js owns the loop, scene and save snapshot. Other scripts share its globals. Changing scene clears interaction state. The camera follows the swimmer. |
| Storage | One origin and browser profile, localStorage when allowed | One JSON record shared by tabs. Durable only after a successful write. Changes in another tab can invalidate the local copy. |
| Tests | [playtest.cjs](../../playtest.cjs), Node, Playwright, installed Chrome | New browser contexts use synthetic data. Passing a URL overrides the local file. BROWSER_CHANNEL overrides chrome. No separate simulation API. |

## Components and interfaces

| Element | Responsibility | Inputs | Outputs | Failure behavior | Check |
| --- | --- | --- | --- | --- | --- |
| HTML and CSS | Start in a safe-area viewport | Relative URLs in document order | Canvas, transparent HTML buttons, polite status | Without JS show a fallback. Missing scripts can leave play unusable. | T06, T02 |
| [art.js](../../art.js) 19–151 and 266–435 | Draw shapes, pixel letters and cached actor frames | Position, time, colors, scale and direction | Sprite on the active canvas | Unknown letter patterns leave gaps. Color and clip details can be hard to recognize. | T13, T15, T16, T23 |
| [reef.js](../../reef.js) 93–402 | Paint starfish, seeded reef, fish, clams, eels and jellyfish | Camera, depth, animation time, shell kind and state | Visible landmarks and available treasure | A drawn gem alone grants no reward. Check reward state separately. | T01, T20, T26, T33 |
| [palace.js](../../palace.js) 132–477 | Route indoor scenes, clue, drawing and purchases | Mode, touch or keyboard action, drawing grid, ownership and balance | Pool, clue, art changes and visits | No funds means stay in Rooms. A failed write can leave changes only in memory. | T04, T10, T43, T45B, T05W |
| palace.js 486–end | Play in six additional rooms | Room name, clock and local controls | Room scenes, cast, seat and dessert choices | Temporary choices vanish on reload. Movie time advances off screen. | T50, T51, T52 |
| [game.js](../../game.js) 26–319 and 895–985 | Start, scale, move, pause and announce | Viewport, keys, pointer, focus and visibility | Active buttons, scene input, status text and tones | Blur releases motion input. Hidden document pauses outside Tunnel. A focused button takes Space or Enter first. | T01, T02, T02B |
| game.js 321–379 and 553–894 | Decide the next action, collect treasure and build | Coordinates, clock, companions and ledger | One action, score, effects and camera | Unavailable clam cannot pay. Nearby ready targets can displace the arrow. | T03, T07B, T08, T09, T11, T12 |
| game.js 397–534 | Restore, validate and store progress | JSON and last seen bytes | Normalized progress or a warning | Unreadable data resists ordinary saves. A newer value stops most older writes. See F02–F04. | T05, T05C, T05W |

## Decisions

| Decision ID | Choice | Alternatives | Tradeoff | Revisit when |
| --- | --- | --- | --- | --- |
| A1 | Ship classic scripts and relative asset URLs | Bundle or require a web server | Easy direct opening and subpath hosting under C1. Shared names and load order matter. | A module or new asset changes startup. |
| A2 | Draw original pixel sprites and align HTML controls | Canvas-only controls or DOM scenes | One visual world plus keyboard targets. Canvas text and spatial cues remain inaccessible to some users under C4. | Changing screen sizes, wording, focus or input. |
| A3 | Keep stable clam indices and derive balance | Track one writable counter or require distinct finds | Refills count while discoveries stay unique. Reordering indices or renaming rooms can corrupt meaning. | Map edits, new prices or imported saves. |
| A4 | Use a browser-local record and absolute cooldowns | Remote accounts or an active-play timer | Simple return on the same profile and refill during a break. No atomic cross-tab guarantee. Clock changes matter. | Sharing, browser changes or a persistence fix. |
| A5 | Keep creative room controls transient | Store a movie and cake with the drawing | No new save fields. A player can expect more permanence than the game provides. | The designer requests more saved work. |

### Decision context

A1–A5 describe observed choices and present-day alternatives for review. These comparisons do not claim an earlier design meeting. [Tests and limits](VERIFICATION.md) distinguish observable behavior from intended experience.

### Movement and choices

REEF-01, REEF-02, REEF-07 and REEF-08 depend on coordinate conversion, camera clamping and clearing held input on a scene change. The world is 5110 × 1120. The 22-pixel right margin gives a maximum swimming coordinate of 5088, up from 5058. Camera, companion bounds, fish wrapping and deep sparkles use the same width. The nest is at (385, 236), the ruby at (430, 276) and the gate at (1450, 445). Depth increases downward. Preserve the first ten shell indices and positions. Append new shells. Reordering remaps old discoveries, timers and clues.

In the sea, `objective` offers the nest, then shell zero. After that, a nearby ready clam outranks a suggested shark, clue or building site. `step` and explicit input share `act`. The first ruby needs an action. Later contact within 28 logical pixels triggers a fresh find or a revisit with directional input. Remaining still over a previously visited shell does not continually earn gems. `lastHint` suppresses repeat flips at the same index. Review REEF-34 on a one-clam loop.

### Economy

For REEF-03, REEF-09, REEF-10, REEF-11, REEF-12 and REEF-49, keep three quantities separate.

* `taken` lists distinct clam indices. `earned` counts every successful pickup. A clam's `readyAt` is a wall-clock deadline in milliseconds, set to pickup time plus 45,000. Waiting across a reload works. Changing the device clock can change the wait.
* `balance` subtracts five if built and three per distinct purchased room. With 11 earned, a palace and one extra room, three gems remain. `openRoom` checks ownership and funds. Returning costs nothing.
* `built` records a win. A new purchase shows the celebration. A saved palace stays available without replaying the win. The TV prefers an undiscovered ready clam and falls back to a ready repeat or a wait message.

### Room activities

REEF-10, REEF-50, REEF-51 and REEF-52 use six stable room names in `extensions`. Keep the first three names as saved. The two-column menu shares the existing ownership and debit path. Owning all six plus the castle costs 23 lifetime gems. The new scenes use the same canvas and HTML controls. Each portrait button aligns to one scaled cinema card. Three 2.4-second shots use the game clock and animate the chosen friend. There is no recording or export.

`freshToys` defines the defaults for the seat, moon, cast, playback, icing, topping and wrapper. Switching rooms keeps those in memory. A confirmed new game resets them. Reloading starts fresh. Only room ownership joins the existing save, so the bedroom picture is unaffected. Older clients may discard unfamiliar room names. Close older tabs before playing the new build.

### Home and saving

REEF-04, REEF-05, REEF-40, REEF-43 and REEF-47 cross scene boundaries. Home and the gate lead through Tunnel to Pool. Dive out restores the sea view. A reload starts at the title and resumes in the water. Room, animation, held input and undo history are transient.

One JSON record under `luna-and-bubbles.v1` in localStorage holds position, friends, progress, room names, appearance, picture and clue. No game backend, analytics or cloud sync. This choice simplifies play on a shared link. It also means one browser profile can expose the picture to the next person or another script on the same origin.

1. `restore` checks the base record, clamps position and validates friendship and discoveries. Earlier saves without lifetime earnings get one per valid discovery. Earnings cannot fall below the discovery count. An existing palace needs at least five earned. Rooms are limited to known unique names covered by the surplus.
2. Restore bounds future deadlines to one refill interval. A clue needs a built palace and a ready target. Colors use six hexadecimal digits. The art grid holds up to 64 × 40 palette indices from 0 through 15.
3. `storeGame` compares the last snapshot and watches storage events. A tab flagged stale stops writing. For damaged saves, replacement can bypass the comparison before an event arrives. These checks are separate from the write and cannot guarantee atomic updates. Play in one tab. Unreadable saves resist ordinary writes. Explicit replacement and unavailable storage require separate tests.

For REEF-06 and S7, relative asset URLs, version queries and the public root are one deployment unit. A mixed cache can combine incompatible scripts. Follow [release and recovery](../../RELEASE.md) before shipping a new asset or changing the save key.

### Position after a break

During movement the vertical limits are 54 to worldH minus 62. Restore first bounds y to 50 through worldH minus 64. At the lower edge, a stored 1058 therefore becomes 1056 on return and the next successful save writes 1056. This is a position discrepancy on the same build. See [F13](VERIFICATION.md#findings-and-gaps) for the open tolerance question.

### Action order and interruption

After the nest and first ruby, check the nearest ready clam below 58 pixels, then Sharky when nearby or suggested at one pickup, then a TV target away from the gate, then the gate and remaining shells. Contact uses a separate inclusive 28-pixel threshold. The gate uses less than 72. A movement key, held pointer or focused HTML control can change which operation receives the next input.

Pause, page exit and selected actions call the same writer. Drawing edits change the in-memory grid even before hanging. A later successful write can persist an earlier failed purchase. Continue starts at sea. Returning via the title in the same page retains undo history. Reload or confirmed reset clears it. Reset reinitializes progress and the new toys, but older tool and lamp selections can remain until reload. See [recovery observations](VERIFICATION.md#findings-and-gaps).
