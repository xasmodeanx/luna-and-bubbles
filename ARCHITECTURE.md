# How the game works

The browser is the whole game. [index.html](index.html) loads [game.css](game.css) and four classic scripts in order. One canvas paints the world in logical pixels. HTML controls align with it. A polite status region carries short messages. This keeps direct file play and a hosted project subpath possible without a build. The cost is shared global state and load-order coupling. See [C1 through C4](CONSTRAINTS.md).

## Boundaries

| Load order | Responsibility and interface | Related journeys |
| --- | --- | --- |
| 1 · [art.js](art.js) | Drawing primitives, pixel letters and cached diver, turtle and shark frames. The actor renderer accepts scale, direction, rotation, phase and colors. | S1, S2, S3, S4. Recheck silhouettes and palette changes in the sea and indoors. |
| 2 · [reef.js](reef.js) | Seeded scenery, starfish, fish, eels, gems, clams and jellyfish. Camera and depth determine the view. | S1 and S2. A drawn gem still needs a ready clam in game state. |
| 3 · [palace.js](palace.js) | Castle art, tunnel, room screens, TV hints, wardrobe, picture grid and purchases. Calls shared scene, button, balance and save functions at play time. | S3, S4, S5. Check links back to sea and retained state. |
| 4 · [game.js](game.js) | Starts the animation loop. Owns navigation, camera, sound, actions, companions, effects, persistence and input. Routes indoor scenes to palace. | S1 through S6. Changes here can affect every journey. |

[Playtest](playtest.cjs) drives the actual interface and reads browser state for assertions. There is no independent simulation API. Sharing one running game avoids a second rules engine. Guided steering uses internal destinations, so free exploration and visual review provide independent checks. [Browser plan](tests/qa-browser/reef/QA_PLAN.md).

## Movement and choices

REEF-01, REEF-02, REEF-07 and REEF-08 depend on coordinate conversion, camera clamping and clearing held input on a scene change. The world is 5110 × 1120. The 22-pixel right margin gives a maximum swimming coordinate of 5088, up from 5058. Camera, companion bounds, fish wrapping and deep sparkles use the same width. The nest is at (385, 236), the ruby at (430, 276) and the gate at (1450, 445). Depth increases downward. Preserve the first ten shell indices and positions. Append new shells. Reordering remaps old discoveries, timers and clues.

In the sea, `objective` offers the nest, then shell zero. After that, a nearby ready clam outranks a suggested shark, clue or building site. `step` and explicit input share `act`. The first ruby needs an action. Later contact within 28 logical pixels triggers a fresh find or a moving revisit. Remaining still over a previously visited shell does not continually earn gems. `lastHint` suppresses repeat flips at the same index. Review REEF-34 on a one-clam loop.

## Economy

For REEF-03, REEF-09, REEF-10, REEF-11, REEF-12 and REEF-49, keep three quantities separate.

* `taken` lists distinct clam indices. `earned` counts every successful pickup. A clam's `readyAt` is a wall-clock deadline in milliseconds, set to pickup time plus 45,000. Waiting across a reload works. Changing the device clock can change the wait.
* `balance` subtracts five if built and three per distinct purchased room. With 11 earned, a palace and one extra room, three gems remain. `openRoom` checks ownership and funds. Returning costs nothing.
* `built` records a win. A new purchase shows the celebration. A saved palace stays available without replaying the win. The TV prefers an undiscovered ready clam and falls back to a ready repeat or a wait message.

## Room activities

REEF-10, REEF-50, REEF-51 and REEF-52 use six stable room names in `extensions`. Keep the first three names as saved. The two-column menu shares the existing ownership and debit path. Owning all six plus the castle costs 23 lifetime gems. The new scenes use the same canvas and HTML controls. Each portrait button aligns to one scaled cinema card. Three 2.4-second shots use the game clock and animate the chosen friend. There is no recording or export.

`freshToys` defines the defaults for the seat, moon, cast, playback, icing, topping and wrapper. Switching rooms keeps those in memory. A confirmed new game resets them. Reloading starts fresh. Only room ownership joins the existing save, so the bedroom picture is unaffected. Older clients may discard unfamiliar room names. Close older tabs before playing the new build.

## Home and saving

REEF-04, REEF-05, REEF-40, REEF-43 and REEF-47 cross scene boundaries. Home and the gate lead through Tunnel to Pool. Dive out restores the sea view. A reload starts at the title and resumes in the water. Room, animation, held input and undo history are transient.

One JSON record under `luna-and-bubbles.v1` in localStorage holds position, friends, progress, room names, appearance, picture and clue. No game backend, analytics or cloud sync. This choice simplifies play on a shared link. It also means one browser profile can expose the picture to the next person or another script on the same origin.

1. `restore` checks the base record, clamps position and validates friendship and discoveries. Earlier saves without lifetime earnings get one per valid discovery. Earnings cannot fall below the discovery count. An existing palace needs at least five earned. Rooms are limited to known unique names covered by the surplus.
2. Restore bounds future deadlines to one refill interval. A clue needs a built palace and a ready target. Colors use six hexadecimal digits. The art grid holds up to 64 × 40 palette indices from 0 through 15.
3. `storeGame` compares the last snapshot and watches storage events. A stale tab stops writing. These checks are separate from the write and cannot guarantee atomic updates. Play in one tab. Unreadable saves resist ordinary writes. Explicit replacement and unavailable storage require separate tests.

For REEF-06 and S7, relative asset URLs, version queries and the public root are one deployment unit. A mixed cache can combine incompatible scripts. Follow [release and recovery](RELEASE.md) before shipping a new asset or changing the save key.
