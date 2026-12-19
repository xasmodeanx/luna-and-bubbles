# Reef adventure

## Play and audience

A child or family member opens a link and can begin without reading a manual. The first scene follows Luna from nervous curiosity at the starfish to friendship at the nest. The next goal is to explore together and build a home. Players can keep diving after building. The return trip starts in the water.

Use short, concrete verbs on gold actions and name the immediate goal in the top bar. The camera follows Luna. A marker points at a nearby discovery or toward one beyond the screen. Show clues visually as well as playing short sounds. Fish recover from Sharky's pranks. Nothing chases, hurts or punishes the player.

## Requirements and acceptance

| ID | Requirement | What the player sees | Why |
| --- | --- | --- | --- |
| REEF-01 | The dive shall use scrolling animated pixel scenery. | Swim from starfish to the nest and beyond. | Exploration sets the pace. |
| REEF-02 | Players shall navigate by keyboard or pointer. | Hold the water or steer with keys. | Families share phones and computers. |
| REEF-03 | Five different clam pickups shall unlock building regardless of gem color. | Bubbles flips near treasure and the first gem is a ruby. | Every new find counts. |
| REEF-07 | After the first ruby, each unopened clam shall award its gem on contact regardless of the navigation marker. | Swim up to a clam or open it from a little farther away. | Players can explore in their own order. |
| REEF-04 | The built palace shall be accessible by the straight pool tunnel. | Visit the pool, living room, art desk and wardrobe. | Give the treasure a purpose. |
| REEF-05 | The game shall retain progress locally when browser storage is available. | Continue a dive, including the drawing and TV clue. | Let players take breaks. |
| REEF-06 | The game shall load from a static project URL. | Open the shared link without an account. | Keep the same entry point on different devices. |

## Design and boundaries

The page loads four classic scripts in order. This keeps local file play possible alongside static subpath hosting. The canvas uses logical pixels, scaled to the available screen. HTML buttons align to the painted controls. The drawing board needs a pointer. Navigation and artwork rely on sight.

* `art.js` draws the letters, character frames and pixel primitives. `reef.js` creates seeded reef layers and sea creatures for REEF-01.
* `game.js` drives animation, input, objectives, sound, companions and saving for REEF-01 through REEF-07. Shell indices are stable save identifiers. Append new shells without moving existing indices. After the nest ruby, nearby clams take priority over suggestions to meet Sharky, build or follow a TV clue. Contact and manual actions use the same pickup and save logic.
* `palace.js` handles REEF-04 and the creative choices in REEF-05. The picture is a grid of palette indices. The game uses one local save key. Changes in another tab stop automatic writes from the older session. Play in one tab at a time.
* `index.html` and `game.css` provide the viewport and controls for REEF-02 and REEF-06. Keep asset paths relative. The game makes no analytics or cloud save requests.

## Regression route

Run [the browser test](playtest.cjs) using [the development guide](AGENTS.md). Check these outcomes again after changes.

| Check | Expected observation |
| --- | --- |
| REEF-01 and REEF-02 | Keyboard and touch runs reach Bubbles, open the first clam and meet Sharky. Verify the surface scrolls, flippers kick and tornado moves fish. |
| REEF-03 | Reopening a collected clam gives nothing. Reload at four, find a fifth and build. Continue to ten. |
| REEF-04 | Enter through the pool, watch TV, change hair, draw, hang the picture and dive out. |
| REEF-05 | Reload and check the artwork, hair and active clue. Test denied storage, damaged data, another tab and reset cancellation. |
| REEF-06 | Run against the hosted address in a fresh browser context. Verify all assets and the first interaction with no login. |
| REEF-07 | Resume with one ruby. Skip Sharky, collect gems in a different order, pass five before building and collect a gem away from a TV clue. Check each pickup counts only once and Sharky can still join. |

Inspect the title, the moving cue, the palace statue and every room in portrait and landscape. Confirm the control labels remain readable over bright scenery. Interrupt a touch and make sure movement stops. Check sound on and off. Automated tests cannot judge the child's experience.
