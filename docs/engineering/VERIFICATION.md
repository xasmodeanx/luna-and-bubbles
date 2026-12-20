# Luna and Bubbles — Verification

- **Scope** Checks against the [52 rules](REQUIREMENTS.md) and seven player and maintenance journeys.
- **Status** current
- **Basis** [Game baseline](../../ENGINEERING-BASELINE.md), [browser plan](../../tests/qa-browser/reef/QA_PLAN.md) and [prior exercises and results](../../CHANGELOG.md#record-sources).
- **Format** 1

## Verification matrix

| ID | Scenario and origin | Verification cases | Responsible component | Evidence |
| --- | --- | --- | --- | --- |
| REEF-01 | [S1](CONOPS.md#s1) · [D1](../../DESIGN.md#d1) | T01 | [water](../../reef.js) | [R01](#results-and-evidence) |
| REEF-02 | [S1](CONOPS.md#s1) · [D1](../../DESIGN.md#d1) | T02, T02B | [step](../../game.js) | [R02, R02B](#results-and-evidence) |
| REEF-03 | [S3](CONOPS.md#s3) · [D4](../../DESIGN.md#d4) | T03 | [objective](../../game.js) | [R03](#results-and-evidence) |
| REEF-04 | [S4](CONOPS.md#s4) · [D5](../../DESIGN.md#d5) | T04 | [palace](../../palace.js) | [R04](#results-and-evidence) |
| REEF-05 | [S6](CONOPS.md#s6) · [D7](../../DESIGN.md#d7) · [D8](../../DESIGN.md#d8) | T05, T05C, T05W, T05P, T05R, T05N, T05A, T05Y, T05Q | [restore](../../game.js) | [R05, R05C, R05W, R05P, R05R, R05N, R05A, R05Y, R05Q, R05Q2, R05P2](#results-and-evidence) |
| REEF-06 | [S7](CONOPS.md#s7) · [D1](../../DESIGN.md#d1) | T06, T06J | [canvas](../../index.html) | [R06, R06J](#results-and-evidence) |
| REEF-07 | [S2](CONOPS.md#s2) · [D4](../../DESIGN.md#d4) | T07, T07B, T07E | [step](../../game.js) | [R07, R07B, R07E, R07E2, R07E3](#results-and-evidence) |
| REEF-08 | [S2](CONOPS.md#s2) · [D4](../../DESIGN.md#d4) | T08 | [worldW](../../game.js) | [R08](#results-and-evidence) |
| REEF-09 | [S2](CONOPS.md#s2) · [D4](../../DESIGN.md#d4) | T09 | [waitSeconds](../../game.js) | [R09](#results-and-evidence) |
| REEF-10 | [S5](CONOPS.md#s5) · [D8](../../DESIGN.md#d8) · [D9](../../DESIGN.md#d9) | T10, T10B | [openRoom](../../palace.js) | [R10, R10B, R10B2](#results-and-evidence) |
| REEF-11 | [S3](CONOPS.md#s3) · [D5](../../DESIGN.md#d5) | T11 | [balance](../../game.js) | [R11](#results-and-evidence) |
| REEF-12 | [S3](CONOPS.md#s3) · [D5](../../DESIGN.md#d5) · [D8](../../DESIGN.md#d8) | T12 | [act](../../game.js) | [R12](#results-and-evidence) |
| REEF-13 | [S1](CONOPS.md#s1) · [D1](../../DESIGN.md#d1) | T13 | [title](../../game.js) | [R13](#results-and-evidence) |
| REEF-14 | [S1](CONOPS.md#s1) · [D1](../../DESIGN.md#d1) | T14 | [start](../../game.js) | [R14](#results-and-evidence) |
| REEF-15 | [S1](CONOPS.md#s1) · [D1](../../DESIGN.md#d1) | T15, T15V | [diver](../../art.js) | [R15, R15V](#results-and-evidence) |
| REEF-16<br>Partial | [S1](CONOPS.md#s1) · [D1](../../DESIGN.md#d1) | T16 | [diver](../../art.js) | [R16](#results-and-evidence) |
| REEF-17 | [S1](CONOPS.md#s1) · [D1](../../DESIGN.md#d1) | T17 | [diver](../../art.js) | [R17](#results-and-evidence) |
| REEF-18<br>Partial | [S4](CONOPS.md#s4) · [D1](../../DESIGN.md#d1) | T18, T18V | [gear](../../palace.js) | [R18, R18V](#results-and-evidence) |
| REEF-19<br>Partial | [S1](CONOPS.md#s1) · [D2](../../DESIGN.md#d2) | T19 | [start](../../game.js) | [R19](#results-and-evidence) |
| REEF-20 | [S1](CONOPS.md#s1) · [D2](../../DESIGN.md#d2) | T20 | [starfish](../../reef.js) | [R20](#results-and-evidence) |
| REEF-21 | [S1](CONOPS.md#s1) · [D2](../../DESIGN.md#d2) | T21 | [sea](../../game.js) | [R21](#results-and-evidence) |
| REEF-22<br>Partial | [S1](CONOPS.md#s1) · [D2](../../DESIGN.md#d2) | T22 | [objective](../../game.js) | [R22](#results-and-evidence) |
| REEF-23 | [S1](CONOPS.md#s1) · [D2](../../DESIGN.md#d2) | T23 | [turtle](../../art.js) | [R23](#results-and-evidence) |
| REEF-24 | [S1](CONOPS.md#s1) · [D2](../../DESIGN.md#d2) | T24 | [act](../../game.js) | [R24](#results-and-evidence) |
| REEF-25 | [S1](CONOPS.md#s1) · [D2](../../DESIGN.md#d2) | T25 | [burst](../../game.js) | [R25](#results-and-evidence) |
| REEF-26 | [S2](CONOPS.md#s2) · [D3](../../DESIGN.md#d3) | T26 | [fish](../../reef.js) | [R26](#results-and-evidence) |
| REEF-27 | [S2](CONOPS.md#s2) · [D3](../../DESIGN.md#d3) | T27, T27V | [sea](../../game.js) | [R27, R27V](#results-and-evidence) |
| REEF-28 | [S2](CONOPS.md#s2) · [D3](../../DESIGN.md#d3) | T28 | [act](../../game.js) | [R28](#results-and-evidence) |
| REEF-29<br>Partial | [S2](CONOPS.md#s2) · [D3](../../DESIGN.md#d3) | T29, T29S | [tornado](../../game.js) | [R29, R29S](#results-and-evidence) |
| REEF-30 | [S2](CONOPS.md#s2) · [D3](../../DESIGN.md#d3) | T30, T30S | [currentFish](../../game.js) | [R30, R30S](#results-and-evidence) |
| REEF-31<br>Partial | [S2](CONOPS.md#s2) · [D3](../../DESIGN.md#d3) | T31, T31S | [tornado](../../game.js) | [R31, R31S](#results-and-evidence) |
| REEF-32 | [S2](CONOPS.md#s2) · [D4](../../DESIGN.md#d4) | T32 | [shells](../../game.js) | [R32](#results-and-evidence) |
| REEF-33 | [S2](CONOPS.md#s2) · [D4](../../DESIGN.md#d4) | T33, T33S | [gem](../../reef.js) | [R33, R33S](#results-and-evidence) |
| REEF-34 | [S2](CONOPS.md#s2) · [D4](../../DESIGN.md#d4) | T34, T34S | [step](../../game.js) | [R34, R34S](#results-and-evidence) |
| REEF-35 | [S3](CONOPS.md#s3) · [D5](../../DESIGN.md#d5) | T35 | [gate](../../game.js) | [R35](#results-and-evidence) |
| REEF-36 | [S3](CONOPS.md#s3) · [D5](../../DESIGN.md#d5) | T36 | [castle](../../palace.js) | [R36](#results-and-evidence) |
| REEF-37<br>Partial | [S3](CONOPS.md#s3) · [D5](../../DESIGN.md#d5) | T37 | [palaceArt](../../palace.js) | [R37](#results-and-evidence) |
| REEF-38<br>Partial | [S3](CONOPS.md#s3) · [D5](../../DESIGN.md#d5) | T38 | [palaceArt](../../palace.js) | [R38](#results-and-evidence) |
| REEF-39 | [S4](CONOPS.md#s4) · [D5](../../DESIGN.md#d5) | T39 | [palace](../../palace.js) | [R39](#results-and-evidence) |
| REEF-40<br>Partial | [S4](CONOPS.md#s4) · [D5](../../DESIGN.md#d5) | T40 | [diveOut](../../palace.js) | [R40](#results-and-evidence) |
| REEF-41<br>Partial | [S4](CONOPS.md#s4) · [D6](../../DESIGN.md#d6) | T41 | [palace](../../palace.js) | [R41](#results-and-evidence) |
| REEF-42<br>Partial | [S4](CONOPS.md#s4) · [D6](../../DESIGN.md#d6) | T42 | [furniture](../../palace.js) | [R42](#results-and-evidence) |
| REEF-43 | [S4](CONOPS.md#s4) · [D6](../../DESIGN.md#d6) | T43, T43S | [palace](../../palace.js) | [R43, R43S](#results-and-evidence) |
| REEF-44 | [S4](CONOPS.md#s4) · [D7](../../DESIGN.md#d7) | T44 | [bedroom](../../palace.js) | [R44](#results-and-evidence) |
| REEF-45 | [S4](CONOPS.md#s4) · [D7](../../DESIGN.md#d7) | T45, T45B | [drawAt](../../palace.js) | [R45, R45B](#results-and-evidence) |
| REEF-46 | [S4](CONOPS.md#s4) · [D7](../../DESIGN.md#d7) | T46, T46S | [desk](../../palace.js) | [R46, R46S](#results-and-evidence) |
| REEF-47 | [S4](CONOPS.md#s4) · [D7](../../DESIGN.md#d7) | T47, T47S | [painting](../../palace.js) | [R47, R47S](#results-and-evidence) |
| REEF-48<br>Partial | [S4](CONOPS.md#s4) · [D7](../../DESIGN.md#d7) | T48 | [gear](../../palace.js) | [R48](#results-and-evidence) |
| REEF-49 | [S5](CONOPS.md#s5) · [D8](../../DESIGN.md#d8) | T49 | [act](../../game.js) | [R49](#results-and-evidence) |
| REEF-50 | [S5](CONOPS.md#s5) · [D9](../../DESIGN.md#d9) | T50, T50S | [moonRoom](../../palace.js) | [R50, R50S](#results-and-evidence) |
| REEF-51 | [S5](CONOPS.md#s5) · [D9](../../DESIGN.md#d9) | T51, T51S, T51R | [movieRoom](../../palace.js) | [R51, R51S, R51R](#results-and-evidence) |
| REEF-52 | [S5](CONOPS.md#s5) · [D9](../../DESIGN.md#d9) | T52, T52S | [bakeryRoom](../../palace.js) | [R52, R52S](#results-and-evidence) |

### Reading the matrix

Search for a T number to repeat a check and its R number for the observation. The maintainer runs technical checks. Players judge the experience. Partial tracks the inherited obligation. New diagnostic cases test safe use or describe a limit without changing the creative brief. Original T numbers retain their topic. Where an earlier procedure combined code, perception and replay, the rows and validation tasks separate them. The [pre-conversion record](../../CHANGELOG.md#record-sources) retains each full original procedure and earlier outcome.

## Verification cases

| Case | Requirement | Condition and procedure | Expected result |
| --- | --- | --- | --- |
| T01 | REEF-01 | Swim from the stars past the nest. Look for scroll, fin kicks and colorful moving layers. | Swim through moving pixel art as the view scrolls. |
| T02 | REEF-02 | Reach the nest with keys and again by touch. Release mid-swim and check movement settles. | Swim with keys or hold a spot in the water. |
| T02B | REEF-02 | Hold Right. Blur the window at speed, let go, then press D and S. | Input clears and the swimmer settles before responding again. |
| T03 | REEF-03 | Compare four and five. Repeat with five from two clams, five rubies from the nest clam and a mixture. Expect the offer only from five. | Any five finds count, even repeats from one clam. |
| T04 | REEF-04 | Enter at the gate, then try Home. Watch the tunnel go straight to the pool. | Enter the finished palace through a straight passage to the pool. |
| T05 | REEF-05 | Reload after four finds and after drawing, changing hair and selecting a clue. Check progress. Try blocked, damaged and conflicting storage and cancel reset. | Return to this browser with saving available to continue the dive, picture and clue. |
| T05C | REEF-05 | Let another tab save x 199. Wait for stale, pause in the first tab, reload and continue. | The newer position survives. |
| T05W | REEF-05 | Deny writes after drawing in [replay 4](../../ENGINEERING-BASELINE.md#isolated-replays). Hang and reload. | If the new art cannot be saved, the player can tell before leaving. |
| T05P | REEF-05 | Deny the room write, restore writes, Dive out and reload. | The room warning accurately predicts whether ownership will last. |
| T05R | REEF-05 | Force two purchases between compare and write. Also delay a repaired save event during replacement. See [replay 6](../../ENGINEERING-BASELINE.md#isolated-replays). | A newer purchase or repair survives or a conflict is reported. |
| T05N | REEF-05 | Load the out-of-range fixture in [replay 5](../../ENGINEERING-BASELINE.md#isolated-replays). Let movement settle. | One valid discovery, affordable rooms only, bounded time, art and position. |
| T05A | REEF-05 | Compare the warning in Pause after a lost save with the accessibility tree. | A helper using accessible text can find the same warning. |
| T05Y | REEF-05 | [Bottom edge](../../ENGINEERING-BASELINE.md#additional-replays). Swim down, pause, reload, Continue and pause again. | Compare depth with stored y at each step. Exact position tolerance is undecided. |
| T05Q | REEF-05 | Fill disposable storage before hanging, then repeat with space restored after hanging. See the [quota replay](../../ENGINEERING-BASELINE.md#additional-replays). | Warn of lost progress when full. After freeing space and pausing, compare the visible mark and nonzero cell count. |
| T06 | REEF-06 | Open the published subpath in a clean browser. Expect all assets and the first action without login. | Open the shared game link directly. |
| T06J | REEF-06 | Disable JavaScript on a clean local load. Reopen in a script-enabled context. | Fallback explains the need. Enabled context reaches the title. |
| T07 | REEF-07 | Follow freeSwim from one ruby. Check distinct discoveries before greeting Sharky and during a different TV hint. Then greet him. | The second clam, later clams and a non-hinted clam count as discoveries before greeting. |
| T07B | REEF-07 | Repeat the [four distances](#pickup-boundary) without Sharky. | Only 57 with Space and 28 on contact pay. Balance goes from one to two once. |
| T07E | REEF-07 | Repeat the complete freeSwim route, comparing earned immediately before and after every contact and repeated action. | Each ready prize increments once. Empty contacts pay nothing. |
| T08 | REEF-08 | Check 5110 × 1120. Find the last clam, cross the previous eastern stop at 5058, reach 5088, pause, reload, turn west and return Home. Count 30. | The map spans 5110 × 1120. Luna reaches x 5088 and the camera shows the right edge. |
| T09 | REEF-09 | Reload during the wait. Try at 44.999 seconds and at 45. Expect exactly one new gem at the latter. Try TV with all clams empty. | Wait 45 seconds for a clam to grow another gem. |
| T10 | REEF-10 | Try without funds, buy each room, revisit and reload. Check each purchase deducts three only once. | Each of the six extra rooms takes three gems the first time only. |
| T10B | REEF-10 | From a fresh dive collect 23, spend five on the palace and three on each of six rooms. Revisit in reverse order. | Six visits are free with zero spendable gems. |
| T11 | REEF-11 | Build with five, expect zero. Build with surplus, expect only five deducted. Reload and re-enter for free. | Pay five gems to build Moonlight Palace. |
| T12 | REEF-12 | Build with repeated finds. Expect a win message and confetti without collecting all 30. | Building the castle is the win. |
| T13 | REEF-13 | Compare the tab and title screen with the chosen words. Accept an ampersand. | Look for Luna and Bubbles and the subtitle Treasure of the Deep. |
| T14 | REEF-14 | Resume after befriending Bubbles. Expect the greeting to name Luna. | You play as Luna. |
| T15 | REEF-15 | Check the starting diver and inspect original. | Initial eyes are green. |
| T15V | REEF-15 | Open Dress up before any change. Compare eyes in the sample with the starting diver. | Both green. |
| T16 | REEF-16 | Inspect both directions at normal size. Identify the bangs and clip under the ponytail. | Look for black hair, curtain bangs and a turtle clip below the ponytail at first play. |
| T17 | REEF-17 | Start fresh. Compare pink panels and dark trim with the initial diver. | Her first suit is pink and black. |
| T18 | REEF-18 | Inspect Dress up categories. Change hair and reload. | Color choices include hair, face and clothes. Changed hair persists. |
| T18V | REEF-18 | Choose each category at the mirror. Compare the swimmer on leaving. | Hair, face and suit changes are visible to the player. |
| T19 | REEF-19 | Start fresh. Inspect the first frame and line. | The opening shows entry into the ocean. |
| T20 | REEF-20 | Inspect both opening frames for the shelf, white stars and orange stars. | Both colors appear in the opening scene. |
| T21 | REEF-21 | Compare opening and nest depths. Confirm the encounter happens in the reef nest. | Dive below the stars to his coral reef nest. |
| T22 | REEF-22 | Read the greeting and feeding sequence from entry through friendship. | The encounter explains waiting for Mom to bring food. |
| T23 | REEF-23 | Look for a small turtle with natural shell and skin colors at the nest and alongside Luna. | Meet a little turtle with natural sea turtle colors. |
| T24 | REEF-24 | Go straight to the nest. Give crumbs once and check that Bubbles follows into the reef. | Use the crumbs you have to become best friends. |
| T25 | REEF-25 | Mute sound and feed him. Look for tiny bubbles at the nest. | Spot little bubbles when he gets crumbs. |
| T26 | REEF-26 | Swim near the nest and distinguish several fish appearances. | Look for different kinds of fish around the reef. |
| T27 | REEF-27 | Count the shark actors and inspect the encounter and penalty paths. | Three friendly actors and no attack. |
| T27V | REEF-27 | Swim past all three without greeting and compare the gem count and freedom to move. | Three friendly encounters with no penalty. |
| T28 | REEF-28 | Greet Sharky immediately and on a later visit. Check he joins in both cases. | Say hello to make Sharky your friend. |
| T29 | REEF-29 | After greeting, press T and try the swirl control. Look for a visible kick leading into the vortex. | Watch a big tail kick start a spinning column of bubbles. |
| T29S | REEF-29 | Greet Sharky. At four finds reload and click Bubble tornado. In the funded tour press T after Dive out. | Spin age drops below three game seconds. |
| T30 | REEF-30 | Compare paths before, during and after the swirl. Check fish resume swimming without damage. | Watch the fish wobble away and recover. |
| T30S | REEF-30 | Inspect currentFish at age 1.5 and 3 with a nearby fish. | Nonzero displacement envelope inside range at midpoint. Zero at end. |
| T31 | REEF-31 | Trigger the joke with sound and muted. Identify the squeak and the mouth bubbles separately. | Hear Sharky's squeaky giggle and see Bubbles laugh in happy little mouth bubbles. |
| T31S | REEF-31 | Inspect tornado and its sound and caption callers. | Identify whether the two signals are independent. |
| T32 | REEF-32 | After feeding, try another clam first. Open the nest clam and verify the first prize is a red ruby. | Open the clam by the nest for the first red ruby. |
| T33 | REEF-33 | Open one of each type. Compare colors with the prize names. | Look in clams for red rubies and green emeralds. |
| T33S | REEF-33 | Compare shell kind in act with gem rendering. | Ruby maps to red and emerald to green. |
| T34 | REEF-34 | Approach a new target slowly, then approach a refilled clam. Watch for a backward turn. | Watch for his flip near treasure. |
| T34S | REEF-34 | Trace step for a new nearby target and the same target on refill. | Identify which approach can start a flip. |
| T35 | REEF-35 | Follow Build palace. Compare the gate and finished castle with the reef above. | Look just below the reef for Moonlight Palace. |
| T36 | REEF-36 | Approach from both sides. Identify the silhouette and window glow. | Look for tall black towers with glowing teal windows underwater. |
| T37 | REEF-37 | View the highest tower on a short screen. Identify one statue and name both poses. | On the highest tower look for both buddies doing their tricks in one statue. |
| T38 | REEF-38 | Inspect the statue at play size and identify all four materials. | Find all four materials together on the statue. |
| T39 | REEF-39 | Enter the palace and look for Bubbles swimming in his pool. | Visit Bubbles in his own pool at home. |
| T40 | REEF-40 | Enter with Bubbles, then Dive out. Look for both swimmers in the same straight passage in both directions. | Swim straight out together through the pool tunnel. |
| T41 | REEF-41 | Build from an empty site. Check which room is built first separately from the arrival point. | Start building rooms with the living room. |
| T42 | REEF-42 | Point out each furnishing in the lounge. Confirm the couch reads as leather. | Find the leather couch, kitchen, TV, little coffee table and remote together. |
| T43 | REEF-43 | Watch TV and follow its clue to a ready clam. Try again with an empty reef and expect a wait cue. | Watch a diving show for a hint when a treasure is ready. |
| T43S | REEF-43 | Watch TV, exit and reload with a clue. Repeat with every shell cooling, advance the fixed clock. | A ready target survives. No target while empty. A clue can appear again. |
| T44 | REEF-44 | Inspect bed and pillow colors separately in portrait and landscape. | Look for a black bed and black pillows in the bedroom. |
| T45 | REEF-45 | Open Draw and use a pointer to make a colored mark at the desk. | Make your own picture at the desk. |
| T45B | REEF-45 | Use the outside-to-inside drag in [replay 3](../../ENGINEERING-BASELINE.md#isolated-replays), then Undo. | Ignore the stray drag or preserve the earlier intentional mark on undo. |
| T46 | REEF-46 | Make six colored marks with the six tools. Erase pen and marker and try undo. | Try crayon, marker, colored pencil, paint, colored erasable pen and erasable marker. |
| T46S | REEF-46 | Inspect tools, desk and drawAt. Compare all six choices with D7. | Six tools should permit colored marks and share an eraser. |
| T47 | REEF-47 | Hang a recognizable picture. Leave, reload and compare the wall with the drawing. | Put your own picture up in the bedroom. |
| T47S | REEF-47 | Hang a Color 5 mark in the landscape tour. Leave and reopen Bedroom after reload. | The same mark reappears on the wall. |
| T48 | REEF-48 | Enter from the bedroom, change, return and identify where the kit is stored. | Get dressed and keep all the dive gear in the bedroom dressing room. |
| T49 | REEF-49 | After winning, earn three more gems, return Home and spend them on a new room. | Keep diving for room money after the castle is built. |
| T50 | REEF-50 | Enter Moon Room, identify the cushion under the dome, swap seats and change the moon. Check both choices after another room, then reload and inspect them again. | Sit on a cushion and watch the moon overhead. |
| T50S | REEF-50 | Buy Moon Room and switch seat and moon once. | Both controls advance once. |
| T51 | REEF-51 | Choose each star, play all three scenes, replay and edit. Return from another room, then reload. | Pick a friend for each part and watch the movie. |
| T51S | REEF-51 | Toggle all three cards. Play, wait through 7.2 game seconds, replay and edit. Reload and sample slot one. | Cast alternates starting with Sharky. Replay restarts time. Edit keeps slot one. Reload resets it. |
| T51R | REEF-51 | Toggle each cinema card once in the funded tour. Compare the full cast after revisiting and after reload. | All choices survive room changes and reset on reload. |
| T52 | REEF-52 | Change frosting, topping and wrapper independently. Revisit and reload. | Choose decorations for your shell cupcake. |
| T52S | REEF-52 | Change each layer once and inspect the toy fields. Reload and sample frosting. | Three fields advance. Frosting resets. |

### Pickup boundary

T07B checks contact independently of the marker. In a [fresh local context](../../ENGINEERING-BASELINE.md#isolated-replays) use a new save for each distance with friend true, shark false, taken [0], art [], y 137, x equal to 794 minus the distance and no other fields. Reload, Continue and let the scene settle for 220 ms. At 58 and 57 press Space once with focus off the controls. At 29 and 28 stay still. Only 57 and 28 should change taken from [0] to [0,1] and earned from 1 to 2. The source uses strict manual range and inclusive contact. The player rule is free pickup after the ruby. These distances describe this implementation.

## Validation cases

| Case | Scenario | Participant and setting | Task | Observable success |
| --- | --- | --- | --- | --- |
| VAL1 | S1 | New swimmer, muted phone with optional helper | Enter, swim, stop and befriend Bubbles. Say what you noticed first. Tell the opening in your own words. | Can steer again and explain the meeting and feelings. |
| VAL2 | S2 | Explorer and spectator at the reef | Find a second gem off route and show Sharky's joke. Try the sound both ways. | Find works without greeting. Can distinguish both friends and the fish reaction. |
| VAL3 | S3 | Returning builder with four pickups | Win, explain the spend and choose what to do next. | Recognizes the win at building and can keep diving. |
| VAL4 | S4 | Creator with pointer and room access | Find a TV prize, show both tunnel directions, change clothes, draw and find the picture again. | Can follow the hint, explain the passage and show what stayed. |
| VAL5 | S5 | Builder after winning | Find the room menu, earn and spend gems, play each new activity and return after a break. | Can revisit without paying and predict which choices reset. |
| VAL6 | S6 | Helper sharing a test profile, with assistive output | Find the save warning, cancel replacement and return after interruption. | Can explain who sees the picture, what can be lost and when to reload. |
| VAL7 | S7 | New maintainer with only the project files | Follow root guidance, trace a change, find an open concern and repeat a decisive case. | Finds rule, reason, earlier evidence and a result without private instructions. |

## Results and evidence

| Result ID | Case | Method and entry point | Target, revision and environment | Expected | Observed | Result | Evidence, limits and next check |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R01 | T01 | Portrait + landscape | 582ce6b · Win Chrome 157 | Swim through moving pixel art as the view scrolls. | Moving view and pixel reef in the opening and nest frames. Water layers and fin cycles in reef.js and art.js. | pass | Motion feel still needs VAL1. |
| R02 | T02 | Guided + portrait | 582ce6b · Win Chrome 157 | Swim with keys or hold a spot in the water. | Arrows, D and S moved Luna. Both guided routes reached the nest. Release settled after blur and the canceled touch cleared. | pass | Physical touch remains in VAL1. |
| R02B | T02B | Portrait | 582ce6b · Win Chrome 157 | Input clears and the swimmer settles before responding again. | Zero held keys, null touch and x stable near 151.90. D and S reached Give crumbs. | pass | Check real app switching in VAL1. |
| R03 | T03 | Expansion + landscape | 582ce6b · Win Chrome 157 | Any five finds count, even repeats from one clam. | Build button count was 0 at four and 1 at five from shell 0. Two-clam repeats and separate mixed run also unlocked it. | pass | A compulsory ruby rules out a first five of only emeralds. |
| R04 | T04 | Guided + landscape | 582ce6b · Win Chrome 157 | Enter the finished palace through a straight passage to the pool. | Swim inside showed both swimmers in a straight passage. Home also entered through Tunnel and reached Pool. | pass | Reverse trip differs. See F09. |
| R05 | T05 | Guided + storage + portrait | 582ce6b · Win Chrome 157 | Return to this browser with saving available to continue the dive, picture and clue. | Four finds resumed, art index 5, changed hair and target survived. Denied reads left play available. Cancel preserved one ruby. Raw brace survived Pause until confirmed reset. | pass | Write faults and interleaving have separate rows. |
| R05C | T05C | Portrait | 582ce6b · Win Chrome 157 | The newer position survives. | First tab stopped writing. After reload x 199, one gem, stale false. | pass | Sequential events only. See T05R. |
| R05W | T05W | Portrait | 582ce6b · Win Chrome 157 | If the new art cannot be saved, the player can tell before leaving. | “On your bedroom wall!” and mark 5 on screen, absent in storage and after reload. | fail | F02. Feedback check for safe return. |
| R05P | T05P | Portrait | 582ce6b · Win Chrome 157 | The room warning accurately predicts whether ownership will last. | “Built for this visit only” with no stored purchase. After retry Moon Room persisted and balance was zero. | fail | F03. Feedback check. The later save itself succeeded. |
| R05R | T05R | Node VM model | 582ce6b · Node 24 | A newer purchase or repair survives or a conflict is reported. | Two successes, one stored purchase. A delayed notification also allowed overwrite during damaged reset. | fail | Model only. F04. Repeat with browser tabs. |
| R05N | T05N | Portrait | 582ce6b · Win Chrome 157 | One valid discovery, affordable rooms only, bounded time, art and position. | At (5088,54), [0], Guest room only, art [1,0] and 45 seconds remaining. | pass | Observed after movement bounds applied. |
| R05A | T05A | Chrome tree | 582ce6b · Win Chrome 157 | A helper using accessible text can find the same warning. | Pause showed a warning on the canvas. The corresponding warning was absent from the accessible snapshot. | fail | F05. No speech test. |
| R05Y | T05Y | Bottom edge, file twice | 582ce6b · Win Chrome 157 | Characterize drift independently of whether a two-pixel difference is acceptable. | Memory and storage 1058 and 1058, then 1056 and 1058 on return, then 1056 and 1056 on Pause. | pass | Characterization only. F13 remains open. |
| R05Q | T05Q | File, full storage | 582ce6b · Win Chrome 157 | A failed save is clear before leaving. | Hang announced display. Nine colored cells in memory, zero saved. Pause warning visible only on canvas. Reload retained zero. | fail | Real quota reproduced F02 and F05. No real player data. |
| R05Q2 | T05Q | File, space restored before Pause | 582ce6b · Win Chrome 157 | Retry restores the nonzero count and visible mark. | Eight nonzero cells at the desk, in storage after Pause and on return. Mark visible on the wall. | pass | No grid identity comparison. Cannot recover an already lost picture. |
| R05P2 | T05P | File, real quota then space restored | 582ce6b · Win Chrome 157 | Visit-only warning should agree with saved ownership. | No room stored at first. Dive out saved Moon Room. Reload showed Visit at zero. | fail | Confirms F03. Unaffordable buttons read Build in accessible text. See F05. |
| R06 | T06 | Public entry | 582ce6b · Win Chrome 157 | Open the shared game link directly. | Six HTTP 200 responses matched the export. Enter, Give crumbs, first ruby and reload worked. | pass | Time-bound sample. Recheck after hosting changes. |
| R06J | T06J | Portrait + fallback | 582ce6b · Win Chrome 157 | Fallback explains the need. Enabled context reaches the title. | “Turn on JavaScript to play Luna and Bubbles.” Enabled view showed Start dive. | pass | Canvas failure not injected. |
| R07 | T07 | Free swim | 582ce6b · Win Chrome 157 | The second clam, later clams and a non-hinted clam count as discoveries before greeting. | Taken [0,1] before Sharky, then [0,1,8,2]. Built after six. Index 6 counted while target 5 remained. Late greeting worked. | pass | Checks unique discoveries. Separate earnings checks in T07B and T07E. |
| R07B | T07B | Portrait | 582ce6b · Win Chrome 157 | Only 57 with Space and 28 on contact pay. Balance goes from one to two once. | At 58, 57, 29 and 28 the earnings were 1, 2, 1 and 2. Shark false throughout. | pass | Recreate the fixture for every distance. |
| R07E | T07E | Full earnings replay | 582ce6b · planned | Each ready prize increments once. Empty contacts pay nothing. | Unique indices and the isolated second pickup were checked. | not-run | Earlier plan. See R07E2 and R07E3. |
| R07E2 | T07E | Independent free swim, file 390 × 844 | 582ce6b · Win Chrome 157 | Earn one per fresh contact only. | Stored earnings 2, 2, 3, 4, 4, 5, 6, 6, 7. Discovery order 0, 1, 8, 2, 3, 4, 6. Clue 5 remained. Late greeting left two spendable. | pass | [Exact steps](../../ENGINEERING-BASELINE.md#additional-replays). Positions seeded. |
| R07E3 | T07E | Controlled double payment and restore | 582ce6b · local response substitution · Win Chrome 157 | Reject three earned on the second pickup. Restore two on clean code. | Taken [0,1] in all three runs. Earned 2 → 3 → 2. The earnings check alone caught the injected error. | pass | Fault detection only. No extra coverage credit. |
| R08 | T08 | Expansion | 582ce6b · Win Chrome 157 | The map spans 5110 × 1120. Luna reaches x 5088 and the camera shows the right edge. | 30 shells. From (4915,1010) index 29 counted. At 5088 the camera ended at 5110 within one pixel. Reload kept x, height 1120, westward steering and Home worked. | pass | No complete fresh crossing. F06. |
| R09 | T09 | Expansion + portrait | 582ce6b · Win Chrome 157 | Wait 45 seconds for a clam to grow another gem. | At 44999 ms earnings 1, wait 1. At 45000 ms idle earnings 1, wait 0. Space produced earnings 2 and taken [0]. Empty TV target recovered. | pass | Wall time controlled. Real clock jumps remain possible. |
| R10 | T10 | Expansion + palace suite + funded tour | 582ce6b · Win Chrome 157 | Each of the six extra rooms takes three gems the first time only. | Zero refused Aquarium. With 23 earned, purchases left 15, 12, 9, 6, 3 and 0. Reverse visits remained free. Reload kept all six at zero. A separate three-room save upgraded successfully. | pass | The later fresh journey is R10B2. |
| R10B | T10B | Full swim | 582ce6b · planned | Six visits are free with zero spendable gems. | Separate funded scenarios only. | not-run | Earlier plan. R10B2 supplies the keyboard replay. |
| R10B2 | T10B | Independent fresh file, keyboard 320 × 568 | 582ce6b · Win Chrome 157 | Spend 5 of 23, then 3 each. Revisit at zero. | Stored earnings and indices matched all 23 pickups. After the win 18 remained. Six purchases left 15, 12, 9, 6, 3, 0. Every reverse visit was free. Six Visit buttons after reload. | pass | [Known route](../../ENGINEERING-BASELINE.md#additional-replays). F06 still needs unaided discovery. |
| R11 | T11 | Portrait + landscape | 582ce6b · Win Chrome 157 | Pay five gems to build Moonlight Palace. | Five became zero spendable and six became one. After reload and re-entry the surplus remained one. | pass | Lifetime total remained six in the surplus case. |
| R12 | T12 | Expansion + landscape | 582ce6b · Win Chrome 157 | Building the castle is the win. | Repeated finds from one or two clams triggered the win. The six-ruby view showed the message and colored confetti. | pass | Ask the player what counts as winning. |
| R13 | T13 | Portrait + landscape | 582ce6b · Win Chrome 157 | Look for Luna and Bubbles and the subtitle Treasure of the Deep. | Tab read Luna and Bubbles — Treasure of the Deep. Title used the two names and subtitle. | pass | Typography and reading speed are player checks. |
| R14 | T14 | Portrait | 582ce6b · Win Chrome 157 | You play as Luna. | Continue with a friend displayed “Welcome back, Luna!” | pass | No identifying player data needed. |
| R15 | T15 | Source + first frame | 582ce6b · Win Chrome 157 | Initial eyes are green. | The original eye color is #14936d and the diver uses that green. | pass | Compare the wardrobe sample in T15V. |
| R15V | T15V | Funded tour + source | 582ce6b · Win Chrome 157 | Both green. | Green eyes in the sample with a green selected swatch matched original #14936d. | pass | Check recognition at actual play scale. |
| R16 | T16 | Visual replay | 582ce6b · planned | Look for black hair, curtain bangs and a turtle clip below the ponytail at first play. | No two-direction recognition check. | not-run | Black ponytail and tie detail are visible. Confirm the clip position and bangs. F08. |
| R17 | T17 | Landscape + source | 582ce6b · Win Chrome 157 | Her first suit is pink and black. | Initial suit panels appeared pink (#ff3586) beside nearly black trim. | pass | Ask about the visual match in VAL1. |
| R18 | T18 | Guided + source | 582ce6b · Win Chrome 157 | Color choices include hair, face and clothes. Changed hair persists. | Dress up changed hair across reload. Skin, eye and suit color controls exist. | pass | Full styling remains T18V and F10. |
| R18V | T18V | Wardrobe replay | 582ce6b · planned | Hair, face and suit changes are visible to the player. | Hair state only in the guided run. | not-run | F10. Clarify styles with the creator. |
| R19 | T19 | Landscape | 582ce6b · Win Chrome 157 | The opening shows entry into the ocean. | First sea frame was already underwater with “A little nervous... Oh, starfish!” | fail | No entry sequence. F07. Ask about settling in separately. |
| R20 | T20 | Portrait + landscape | 582ce6b · Win Chrome 157 | Both colors appear in the opening scene. | White and orange stars were on the first shelf with other colors. | pass | The nest is also visible on a wide screen. Check what draws attention first. |
| R21 | T21 | Portrait + landscape | 582ce6b · Win Chrome 157 | Dive below the stars to his coral reef nest. | Swimmer began at y 90 with stars on the shelf. Below the shelf Give crumbs was available by the nest. | pass | Opening and feed frames compared. |
| R22 | T22 | Opening + source | 582ce6b · Win Chrome 157 | The encounter explains waiting for Mom to bring food. | The prompt asks for crumbs and the reply announces a buddy. No wait for Mom is conveyed. | fail | Motivation and excitement need VAL1. F07. |
| R23 | T23 | Portrait + landscape | 582ce6b · Win Chrome 157 | Meet a little turtle with natural sea turtle colors. | Small green turtle with a warm brown shell visible at the nest and in the pool. | pass | Confirm resemblance with the creator. |
| R24 | T24 | Public entry + guided | 582ce6b · Win Chrome 157 | Use the crumbs you have to become best friends. | Give crumbs set friend true. The buddy remained on the swim to the ruby and after reload. | pass | No crumb inventory required. |
| R25 | T25 | Muted landscape | 582ce6b · Win Chrome 157 | Spot little bubbles when he gets crumbs. | Small bubble cluster appeared by the swimmers above the nest when feeding. | pass | No audio conclusion. |
| R26 | T26 | Landscape | 582ce6b · Win Chrome 157 | Look for different kinds of fish around the reef. | Near the nest, fish varied in color and size, including orange and blue fish. | pass | Species identification is outside the check. |
| R27 | T27 | Sea source | 582ce6b · code | Three friendly actors and no attack. | One recruitable shark and two other shark actors. No attack or penalty in the encounter path. | pass | Count by swimming is still T27V. |
| R27V | T27V | Full swim | 582ce6b · planned | Three friendly encounters with no penalty. | Actor count inspected in code only. | not-run | Ask the player about friendliness. |
| R28 | T28 | Guided + free swim | 582ce6b · Win Chrome 157 | Say hello to make Sharky your friend. | Immediate greeting started a spin. Later greeting set shark true with a TV clue still active. | pass | Uses both scripted and late approaches. |
| R29 | T29 | Visual replay | 582ce6b · planned | Watch a big tail kick start a spinning column of bubbles. | Kick and two control routes not jointly observed. | not-run | Spin onset checked separately. F08. |
| R29S | T29S | Guided + funded tour | 582ce6b · Win Chrome 157 | Spin age drops below three game seconds. | Recent spin on greeting and on click after reload. T gave age zero and the laugh caption. | pass | Motion quality open. |
| R30 | T30 | Motion replay | 582ce6b · planned | Watch the fish wobble away and recover. | No tracked individual fish trajectory across all three phases. | not-run | See T30S for the inspected displacement. |
| R30S | T30S | Sea source | 582ce6b · code | Nonzero displacement envelope inside range at midpoint. Zero at end. | The factor uses distance below 160 and a half sine, then zero from age 3. | pass | No actual path trace. |
| R31 | T31 | Audio replay | 582ce6b · planned | Hear Sharky's squeaky giggle and see Bubbles laugh in happy little mouth bubbles. | No separate laugh recognition trial with and without sound. | not-run | See T31S and F08. |
| R31S | T31S | Sea source | 582ce6b · code | Identify whether the two signals are independent. | One five-note chime and one combined “Hee hee!  Blub blub blub!” message. | pass | Diagnostic only. F08. |
| R32 | T32 | Landscape + public entry | 582ce6b · Win Chrome 157 | Open the clam by the nest for the first red ruby. | At (794,137) before shell 0, Space left earnings 0 with target 0. The nest clam awarded Ruby, taken [0]. | pass | The first prize needs an explicit action. |
| R33 | T33 | Color replay | 582ce6b · planned | Look in clams for red rubies and green emeralds. | No paired screenshot and label comparison for both finds. | not-run | See T33S. |
| R33S | T33S | Sea + reef source | 582ce6b · code | Ruby maps to red and emerald to green. | Kind selects red or green art and Ruby or Emerald wording. | pass | Check a normal pickup since milestone messages can replace the name. |
| R34 | T34 | Motion replay | 582ce6b · planned | Watch for his flip near treasure. | No complete comparison of both turns at play speed. | not-run | See T34S and F08. |
| R34S | T34S | Sea source | 582ce6b · code | Identify which approach can start a flip. | Distance below 112 and a changed target index set flip. Same index alone cannot retrigger it. | pass | A new hint can change the outcome. F08. |
| R35 | T35 | Landscape | 582ce6b · Win Chrome 157 | Look just below the reef for Moonlight Palace. | Building revealed Moonlight Palace between columns of coral below the shallows. | pass | Ask if the location feels right. |
| R36 | T36 | Two-sided replay | 582ce6b · planned | Look for tall black towers with glowing teal windows underwater. | No two-sided recognition test. | not-run | Dark towers and teal windows appeared from the gate. F09. |
| R37 | T37 | Statue replay | 582ce6b · planned | On the highest tower look for both buddies doing their tricks in one statue. | Both poses could not be established from the win frame. | not-run | Repeat after confetti and at shorter heights. F09. |
| R38 | T38 | Statue replay | 582ce6b · planned | Find all four materials together on the statue. | No identification of all four materials. | not-run | Look for gold, silver, crystal and gemstones. Their distribution remains open. F09. |
| R39 | T39 | Landscape + guided | 582ce6b · Win Chrome 157 | Visit Bubbles in his own pool at home. | Bubbles was in the pool under the palace heading after entry. | pass | Check the separate ordering decision in T41. |
| R40 | T40 | Landscape + source | 582ce6b · Win Chrome 157 | Swim straight out together through the pool tunnel. | Inbound swim showed both friends. Dive out switched directly to sea at x 1496 without a return tunnel. | fail | F09. Retest both directions. |
| R41 | T41 | Guided + source | 582ce6b · Win Chrome 157 | Start building rooms with the living room. | One build opened the pool, living room and bedroom together. Pool came first on entry. | fail | No separate living-room-first construction. F09. |
| R42 | T42 | Room replay | 582ce6b · planned | Find the leather couch, kitchen, TV, little coffee table and remote together. | Leather not established. Lounge showed couch, counter and sink, TV, small table and remote. | not-run | F09. Ask the player to identify the finish. |
| R43 | T43 | Clue replay | 582ce6b · planned | Watch a diving show for a hint when a treasure is ready. | No complete unassisted trip from the show to its exact prize. | not-run | T43S checks the target only. |
| R43S | T43S | Guided + expansion | 582ce6b · Win Chrome 157 | A ready target survives. No target while empty. A clue can appear again. | Objective matched the saved target. Empty target was null and became non-null after refill. | pass | Does not verify that a swimmer followed the hint. |
| R44 | T44 | Landscape + funded tour | 582ce6b · Win Chrome 157 | Look for a black bed and black pillows in the bedroom. | Both views showed a near-black bed with two dark pillows. | pass | Check contrast on a physical device. |
| R45 | T45 | Guided + landscape | 582ce6b · Win Chrome 157 | Make your own picture at the desk. | Color 5 at the desk appeared in the picture data and on the wall. | pass | T45B tests a different gesture. |
| R45B | T45B | Portrait file | 582ce6b · Win Chrome 157 | Ignore the stray drag or preserve the earlier intentional mark on undo. | Painted cells 1 → 10 → 91 → 1. Undo depth 0 → 1 → 1 → 0. | fail | F01. Check expected gesture behavior before a repair. |
| R46 | T46 | Tool replay | 582ce6b · planned | Try crayon, marker, colored pencil, paint, colored erasable pen and erasable marker. | All six marks and erasures were not compared. | not-run | Source lists Crayon, Marker, Pencil, Paint, Erasable pen and Erasable marker with one eraser. F10. |
| R46S | T46S | Desk source | 582ce6b · code | Inspect six choices and color support. | Six named entries use the palette with varying brush sizes, one shared eraser and an undo stack. | pass | Existence only. Verify actual marks and feel in T46. |
| R47 | T47 | Picture replay | 582ce6b · planned | Put your own picture up in the bedroom. | No recognizable multi-stroke picture comparison. | not-run | See T47S for a single mark. |
| R47S | T47S | Landscape | 582ce6b · Win Chrome 157 | The same mark reappears on the wall. | Yellow mark remained above the bed after reload and Home. | pass | One mark, healthy storage. See T05W. |
| R48 | T48 | Wardrobe source + guided | 582ce6b · code | Get dressed and keep all the dive gear in the bedroom dressing room. | Dress up changed colors. No gear storage or kit selection was available. | fail | F10. Recheck bedroom and sea after any change. |
| R49 | T49 | Independent keyboard swim | 582ce6b · Win Chrome 157 | Keep diving for room money after the castle is built. | From fresh play, five became zero at the win. Three more finds raised the balance to 1, 2, 3. Moon Room cost three. After reload it offered Visit at zero. | pass | Timing used coordinates. No save edits. See replay 8 and F12. |
| R50 | T50 | Funded tour | 582ce6b · Win Chrome 157 | Sit on a cushion and watch the moon overhead. | Dome and two cushions visible. Moon and seat both became 1, remained on revisit and reset to 0 after reload. | pass | Screen inspection and state. Player judgment in VAL5. |
| R50S | T50S | Palace suite | 582ce6b · Win Chrome 157 | Both controls advance once. | Cushion and phase each became 1. | pass | No assertion on both after reload. |
| R51 | T51 | Room replay | 582ce6b · planned | Pick a friend for each part and watch the movie. | No whole three-scene recognition, revisit and full reset check. | not-run | See T51S and T51R. Player interpretation remains open. |
| R51S | T51S | Palace suite | 582ce6b · Win Chrome 157 | Cast alternates starting with Sharky. Replay restarts time. Edit keeps slot one. Reload resets it. | Cast Sharky, Bubbles, Sharky. Playback clock advanced and restarted. Edit kept Sharky. First role reset to Bubbles. | pass | Frame contents not asserted. |
| R51R | T51R | Funded tour | 582ce6b · Win Chrome 157 | All choices survive room changes and reset on reload. | Sharky, Bubbles, Sharky reverted to Bubbles, Sharky, Bubbles only on reload. | pass | Separate from playback quality. |
| R52 | T52 | Funded tour | 582ce6b · Win Chrome 157 | Choose decorations for your shell cupcake. | Frosting, topping and wrapper fields progressed 100 → 110 → 111, stayed 111 on revisit and reset to 000 after reload. Shell cupcake visible. | pass | Digits represent three separate choices. Ask if each change reads clearly. |
| R52S | T52S | Palace suite | 582ce6b · Win Chrome 157 | Three fields advance. Frosting resets. | Icing, topping and wrapper all reached 1. Icing returned to 0 on reload. | pass | Remaining layers need explicit post-reload assertions. |
| RV7M | VAL7 | Independent file replay | 582ce6b · Win Chrome 157 | Trace an earlier rule and repeat a decisive check. | New reader traced REEF-08 through e93cadc, repeated T07B, T08 and T45B and found F01. | pass | [Independent replay](../../ENGINEERING-BASELINE.md#isolated-replays). Assigned model reader with public guidance. Human task remains open. |
| RV1 | VAL1 | [Journey](CONOPS.md#s1) | 582ce6b · planned | Can steer again and explain the meeting and feelings. | No participant session recorded. | not-run | Use [the plan](../../tests/qa-browser/reef/QA_PLAN.md#human-replay) with consent. |
| RV2 | VAL2 | [Journey](CONOPS.md#s2) | 582ce6b · planned | Find works without greeting. Can distinguish both friends and the fish reaction. | No participant session recorded. | not-run | Use [the plan](../../tests/qa-browser/reef/QA_PLAN.md#human-replay) with consent. |
| RV3 | VAL3 | [Journey](CONOPS.md#s3) | 582ce6b · planned | Recognizes the win at building and can keep diving. | No participant session recorded. | not-run | Use [the plan](../../tests/qa-browser/reef/QA_PLAN.md#human-replay) with consent. |
| RV4 | VAL4 | [Journey](CONOPS.md#s4) | 582ce6b · planned | Can follow the hint, explain the passage and show what stayed. | No participant session recorded. | not-run | Use [the plan](../../tests/qa-browser/reef/QA_PLAN.md#human-replay) with consent. |
| RV5 | VAL5 | [Journey](CONOPS.md#s5) | 582ce6b · planned | Can revisit without paying and predict which choices reset. | No participant session recorded. | not-run | Use [the plan](../../tests/qa-browser/reef/QA_PLAN.md#human-replay) with consent. |
| RV6 | VAL6 | [Journey](CONOPS.md#s6) | 582ce6b · planned | Can explain who sees the picture, what can be lost and when to reload. | No participant session recorded. | not-run | Use [the plan](../../tests/qa-browser/reef/QA_PLAN.md#human-replay) with consent. |
| RV7 | VAL7 | [Journey](CONOPS.md#s7) | 582ce6b · planned | Finds rule, reason, earlier evidence and a result without private instructions. | No participant session recorded. | not-run | Use [the plan](../../tests/qa-browser/reef/QA_PLAN.md#human-replay) with consent. |

### Assurance by obligation

Evidence cut on 19 December 2026 for the browser files at [582ce6b](../../ENGINEERING-BASELINE.md). All **52** current obligations count once, including 12 labeled Partial. No retired, proposed, study or deferred rows were excluded. Numbers below use the REEF prefix. Read the matching matrix row and its individual results for every entry.

* **Failed · 7** — 05, 19, 22, 40, 41, 45, 48. Unresolved failures take precedence. Save failures and purchase conflicts affect 05. Undo corrupts the intended drawing under 45. It also includes missing story, reverse swim, room order and kit storage. Normal purchases and a successful save retry do not clear these findings.
* **Fully verified · 28** — 01, 02, 03, 04, 06, 07, 08, 09, 10, 11, 12, 13, 14, 15, 17, 21, 23, 24, 25, 26, 28, 32, 35, 39, 44, 49, 50, 52. Current checks support the stated technical behavior on the tested build. For 08 this covers the map dimensions and margins. The separate depth question concerns restoration under 05. For 10 each three-gem charge was verified once despite the separate retry warning in F03. For 49 the singular label remains open independently of earning and spending.
* **Partially verified · 14** — 16, 18, 20, 27, 29, 30, 33, 34, 36, 42, 43, 46, 47, 51. The tool list and one visible mark cannot establish tool behavior or a recognizable picture. Evidence covers only part of the required appearance, sequence, cue or interaction. Code for three shark actors or a timed film cannot demonstrate the whole experience.
* **Unverified · 3** — 31, 37, 38. No decisive positive evidence establishes the two distinct laughs, joint statue poses or all four materials. A combined caption and an obscured tower do not resolve these questions.

**Validation.** S1–S6 have technical replays only. S7 has a separate model reader reproduction. All seven human tasks remain pending, including physical touch, spoken output, unaided discovery and the creator’s judgment. No established blocker prevents the local checks. No human session was assumed.

**Evidence limits.** Keep [earlier editions](../../CHANGELOG.md#record-sources), the unrun entries at the initial cut and later results separate. R07E2 and R10B2 supply later runs. R07E3 tests fault detection. R05Q2 tests recovery. R05Y describes a discrepancy. None adds another obligation. Follow [the findings](#findings-and-gaps) through the affected journeys and decisions in the matrix before accepting changes.

### Evidence key

This 19 December 2026 procedure uses [582ce6b and its test environment](../../ENGINEERING-BASELINE.md). Guided, storage, expansion, free swim and palace suite mean the [file runner groups](../../tests/qa-browser/reef/QA_PLAN.md#automated-replay). Portrait means the isolated 320 × 568 loopback probes, portrait file uses a file URL, landscape means the muted 854 × 412 file tour. Public entry uses the [served link](../../ENGINEERING-BASELINE.md#public-entry). Funded tour means replay 7 in the baseline. Source means inspection of the matrix component and its callers. See [fixtures and observations](../../ENGINEERING-BASELINE.md#isolated-replays) for boundary and model inputs. No human approval follows from a technical result. A change to inputs, intent or environment requires a new scoped result. Keep the original alongside it.

## Findings and gaps

| Finding | Affected IDs | Severity and impact | Counterexample | Cause | Disposition and owner | Retest | Status and next action |
| --- | --- | --- | --- | --- | --- | --- | --- |
| F01 | REEF-45, REEF-46, T45B | High. An earlier mark can vanish. | Second gesture starts outside and crosses onto paper. Each intentional stroke should undo separately. | drawAt saves history only for a valid start. Later moves still paint. | Maintainer to review drag rules. No repair approved. | R45B, repeat opposite direction and touch. | Open. Decide whether to ignore or group the drag. |
| F02 | REEF-05, REEF-47, T05W | High. A picture may be lost. | Hang shows success after denied writes. Reload loses the mark. The player should know if the picture cannot be kept. | Hang changes view and announces display regardless of storage success. | Maintainer to distinguish display and saving. Use the [one-tab guide](../../README.md#coming-back). | R05W, R05Q and R05Q2. Compare the entire grid on retry. | Open. Check failed and successful saves before changing feedback. |
| F03 | REEF-05, REEF-10, T05P | Medium. A player may spend gems unexpectedly. | A visit-only room survives reload. State whether the room may persist after a retry. | A later successful store includes the earlier purchase. | Maintainer to review retry wording and charging with owner. | R05P and R05P2. Compare reload with and without retry. | Open. Retain warning in the guide. |
| F04 | REEF-05, T05C, T05R | High. Progress may be overwritten. | Two modeled buyers both succeed or a repair is lost. Neither writer should silently discard a newer save. | Comparison and storage write are separate. Damaged replacement can bypass comparison. | Maintainer advises one tab. Do not assume atomicity. | R05C and R05R, overlap writes and delay notification on test profiles. | Open. Confirm in browsers before selecting a fix. |
| F05 | REEF-02, REEF-05, T05A | High. Warning or input can be missed. | Pause warning missing from accessible text. Accessible names said Build while the screen said Need 3 more. Nest can hide behind the diver. Warnings, affordability and actions should agree across visible and accessible output. | Canvas messages and transient status differ. Controls can take focus. | Designer and maintainer to review the direct link as well as the guide. | R05A, VAL1, VAL6, actual speech and narrow touch. | Open. Inspect reset consequences, interruption and muted cues. |
| F06 | REEF-03, REEF-08, REEF-10, REEF-43, REEF-49 | Medium. A player might miss a clue or room. | Scripted steering and funded saves bypass discovery. A new player should find the next action without advance coordinates. | Test setup knows the target and can skip travel. | Helper to observe a willing player. No forced completion. | T10B, T43, T49, VAL1–VAL5. | Open. Try a physical device, a different engine and a full swim. |
| F07 | REEF-19, REEF-22 | Creative. The opening can lose its meaning. | Already submerged. No clear wait for Mom. Show entry, settling in and why Bubbles expects food. | Short nervous line and feeding cue compress the story. | Designer retains both choices. | R19, R22, VAL1. | Open. Ask what Luna and Bubbles were feeling. |
| F08 | REEF-16, REEF-29, REEF-31, REEF-34 | Creative. Friend cues can be unclear. | Tiny clip, shared joke caption and no new flip for an unchanged target. Check the clip, kick, individual laughs and flip cue in play. | Art scale, combined cues and lastHint condition. | Designer to assess the kick, each laugh and repeated flips. | T16, T29, T31, T34, VAL2. | Open. Compare sound on and off. |
| F09 | REEF-36, REEF-37, REEF-38, REEF-40, REEF-41, REEF-42 | Creative. Home can differ from the plan. | Immediate exit and bundled rooms. Tiny statue and furniture finishes uncertain. Both swimmers should return through the tunnel and the living room should be built first. | Dive out changes scene directly. One purchase grants the base rooms. | Designer keeps the straight return swim and living-room-first decision visible. | R40, R41, T36–T38, T42, VAL4. | Open. Check poses, materials, couch, order and both directions. |
| F10 | REEF-18, REEF-46, REEF-47, REEF-48 | Creative. Tools and wardrobe have limits. | One frame, shared eraser, color changes and no full kit storage. Check the six tools, visible styling, wall capacity and storage of the whole kit. | One art grid and color palette controls. | Designer to judge tool feel, gallery size and wardrobe. | R48, T18V, T46, T47, VAL4. | Open. Confirm the intended capacity and styling. |
| F11 | REEF-05, REEF-06, REEF-08, REEF-10 | High. Older code can drop new rooms or clamp a swimmer. | An old room list cannot retain all six names. A compatible return must preserve ownership and position within the supported map. | Storage key persists across releases. Asset caches and clients may differ. | Release owner holds incompatible rollback. See [recovery](../../RELEASE.md#recovery). | Test a 23-gem save, x 5088, art and cooldown across proposed versions. | Open. No downgrade or mixed-cache proof. |
| F12 | REEF-49, T49 | Low. The first gem after building has a plural label. | The sixth pickup reported “Emerald found!  1 gems”. One gem should use the singular. | gemCount uses the same plural suffix after building. | Maintainer to review count wording with the next text change. | R49, compare zero, one and two after spending. | Open. No game text changed. |
| F13 | REEF-05, REEF-08, T05Y | Low. A returning swimmer shifts two pixels near the bottom. | Save at y 1058. Resume at 1056 and pause to persist the shift. Check that every valid save returns to a usable location. | Restore and movement apply different depth margins. | Designer to decide whether exact depth must be preserved. | R05Y. Compare 1056, 1057 and 1058 through two reloads against the chosen rule. | Open. Keep progress intact while reviewing tolerance. |

### Ownership

On the next author-initiated game change, [recover F01 through F13](ROADMAP.md#next-development-review). The F numbers are the local issue records. To reproduce each, use its T case or the T case matching the cited R number and the [browser conditions](../../tests/qa-browser/reef/QA_PLAN.md). For F11, compare an older client's allowed names and bounds with the six-room fixture in isolation. Keep rollback on hold until compatibility is proved. [Priorities and next checks](ROADMAP.md#open-work) link back here. No product change or risk acceptance is implied. Preserve prior results with the failing condition, then add the revision and recovery observation on retest.
