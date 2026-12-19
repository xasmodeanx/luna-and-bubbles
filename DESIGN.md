# Reef adventure

## Play and audience

A child or family member opens a link and can begin without reading a manual. The first scene follows Luna from nervous curiosity at the starfish to friendship at the nest. The next goal is to explore together and build a home. Players can keep diving after building. The return trip starts in the water.

Use short, concrete verbs on gold actions and name the immediate goal in the top bar. The camera follows Luna. A marker points at a nearby discovery or toward one beyond the screen. Show clues visually as well as playing short sounds. Fish recover from Sharky's pranks. Nothing chases, hurts or punishes the player.

## Requirements and acceptance

| ID | Requirement | What the player sees | Why |
| --- | --- | --- | --- |
| REEF-01 | The dive shall use scrolling animated pixel scenery. | Swim from starfish to the nest and beyond. | Exploration sets the pace. |
| REEF-02 | Players shall navigate by keyboard or pointer. | Hold the water or steer with keys. | Families share phones and computers. |
| REEF-03 | Five gem pickups shall unlock building regardless of color or source. | Bubbles flips near treasure and the first gem is a ruby. | A refilled clam pays again. |
| REEF-07 | After the first ruby, each unopened clam shall award its gem on contact regardless of the navigation marker. | Swim up to a clam or open it from a little farther away. | Players can explore in their own order. |
| REEF-04 | The built palace shall be accessible by the straight pool tunnel. | Visit the pool, living room, art desk and wardrobe. | Give the treasure a purpose. |
| REEF-05 | The game shall retain progress locally when browser storage is available. | Continue a dive, including the drawing and TV clue. | Let players take breaks. |
| REEF-06 | The game shall load from a static project URL. | Open the shared link without an account. | Keep the same entry point on different devices. |
| REEF-08 | The explorable world shall extend to 5080 by 1120 logical pixels. | Find 30 clams, arches and jellyfish. | Double the original width and depth. |
| REEF-09 | A collected clam shall replenish after 45 seconds. | A countdown shows the wait even after reloading. | Support repeat dives. |
| REEF-10 | Each of three additional rooms shall cost three gems once. | Build in any order and revisit freely. | Give later finds a purpose. |
| REEF-11 | Building the palace shall spend five gems and win the adventure. | Confetti, a win message and continued play. | Clearly mark the goal without ending exploration. |

## Design and boundaries

The page loads four classic scripts in order. This keeps local file play possible alongside static subpath hosting. The canvas uses logical pixels, scaled to the available screen. HTML buttons align to the painted controls. The drawing board needs a pointer. Navigation and artwork rely on sight.

* `art.js` draws the letters, character frames and pixel primitives. `reef.js` creates seeded reef layers and sea creatures for REEF-01.
* `game.js` drives animation, input, objectives, sound, companions and saving for REEF-01 through REEF-07. Shell indices are stable save identifiers. Append new shells without moving existing indices. After the nest ruby, nearby clams take priority over suggestions to meet Sharky, build or follow a TV clue. Contact and manual actions use the same pickup and save logic.
* `palace.js` handles REEF-04 and the creative choices in REEF-05. The picture is a grid of palette indices. The game uses one local save key. Changes in another tab stop automatic writes from the older session. Play in one tab at a time.
* `index.html` and `game.css` provide the viewport and controls for REEF-02 and REEF-06. Keep asset paths relative. The game makes no analytics or cloud save requests.

For REEF-08, the original ten clam locations stay in place. The new landmarks in `reef.js` extend east and down. For REEF-09 through REEF-11, `game.js` keeps unique discoveries in `taken`, lifetime pickups in `earned` and wall-clock refill deadlines in `readyAt`. Earlier saves start with one earned gem per discovery. The balance subtracts the palace and each owned room. `palace.js` only offers rooms that can be bought once. Older palace saves include the original rooms and keep any surplus. The game deliberately allows continued play and repeat pickups after winning.

## Regression route

Run [the browser test](playtest.cjs) using [the development guide](AGENTS.md). Check these outcomes again after changes.

| Check | Expected observation |
| --- | --- |
| REEF-01 and REEF-02 | Keyboard and touch runs reach Bubbles, open the first clam and meet Sharky. Verify the surface scrolls, flippers kick and tornado moves fish. |
| REEF-03 | Reopening before a refill gives nothing. Reload at four, find a fifth and build. Continue to ten. |
| REEF-04 | Enter through the pool, watch TV, change hair, draw, hang the picture and dive out. |
| REEF-05 | Reload and check the artwork, hair and active clue. Test denied storage, damaged data, another tab and reset cancellation. |
| REEF-06 | Run against the hosted address in a fresh browser context. Verify all assets and the first interaction with no login. |
| REEF-07 | Resume with one ruby. Skip Sharky, collect gems in a different order, pass five before building and collect a gem away from a TV clue. Check each pickup counts only once and Sharky can still join. |
| REEF-08 | Swim to the last clam beyond the old right and bottom edges. Use Home to return to the pool. |
| REEF-09 | Check a refill at 44.999 and 45 seconds with a controlled clock. Reload during the wait. Test the TV with all clams empty. |
| REEF-10 | Restore old saves, try an unaffordable purchase, build and revisit, spend down to zero and reload. |
| REEF-11 | Build using five gems from two clams. Check the win message, zero balance and continued play. |

Inspect the title, the moving cue, the palace statue and every room in portrait and landscape. Confirm the control labels remain readable over bright scenery. Interrupt a touch and make sure movement stops. Check sound on and off. Automated tests cannot judge the child's experience.
