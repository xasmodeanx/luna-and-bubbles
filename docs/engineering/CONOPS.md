# Luna and Bubbles — Player journeys

- **Scope** S1–S7 on the six-room browser game at 582ce6b, including desired scenes still open.
- **Status** current
- **Basis** [Design choices](../../DESIGN.md), [limits](CONSTRAINTS.md) and [runnable checks](VERIFICATION.md).
- **Format** 1

## Purpose and limits

| Goal | Scope | Exclusions |
| --- | --- | --- |
| Enjoy a gentle dive and build a home with friends | Open a shared link, swim, collect gems, build, return and create. [People](AUDIENCE.md) and [communication](VOICE.md) share the scenario IDs below. | No account, multiplayer or cross-device recovery. A family can choose to stop at any time. |
| Verify what works | Independent browser exercises and [validation tasks](VERIFICATION.md#validation-cases) cover different questions. | A scripted arrival at the nest cannot establish that a child can find it alone. |

## Scenarios

| Scenario ID | Actor | Conditions | Action | Observable result | Failure and recovery |
| --- | --- | --- | --- | --- | --- |
| S1 | New swimmer with an optional helper | Fresh game in a browser | Start dive, head right over the stars, then down to the nest. Give crumbs. | Bubbles follows. The next prompt leads to the ruby. | Allow scripts, wait for the title, then follow the arrow. If interrupted, resume and look for the gold action. |
| S2 | Explorer and spectator | Bubbles has joined | Open the first clam, swim into another, then greet Sharky if desired. Try the swirl. | A second gem counts before the greeting. The fish recover after the prank. | Leave an empty clam or return after its countdown. On lost focus release and steer again. |
| S3 | Player with four pickups | One more find needed | Collect a fifth gem and choose Build palace at the gate. | Five are spent. The win appears and swimming remains possible. | If interrupted, continue and check the count. Move away from other actions to see the building cue. |
| S4 | Creator and helper | Palace built | Enter through the tunnel, watch TV, change colors, draw with a pointer and hang the picture. | The pool, lounge and bedroom are available. A clue can lead out to sea and the wall shows the drawing. | If the reef is empty, wait or revisit the TV. If saving is uncertain check Pause before leaving. |
| S5 | Builder | Palace built, possible prior purchases | Open More rooms, spend three on one room and revisit. Try each friend's scene or decorate a cupcake. | The balance drops once per purchase. Owned rooms show Visit. | With too few gems dive out and earn more. If a save changed, avoid another purchase and check for unsaved edits before reloading. |
| S6 | Returning player or next user of a shared browser | Same storage origin and profile | Ask who was playing. Continue, pause and return, or cancel Start over. | Retained progress resumes at sea. Keep diving returns to the title without replacing the save. | Use one tab. If data is unreadable, protect it from replacement. Reload after a conflict only after considering unsaved edits. |
| S7 | Maintainer | A player report or proposed change | Identify the decision and inputs. Repeat the case in isolation and compare the hosted files when applicable. | Another reader can locate the expected result, actual evidence and an unresolved limit. | Stop release decisions on mismatches. Preserve the case and follow [recovery](../../RELEASE.md#recovery). |

### Reading these journeys

The following short narratives keep the creative intent, even where the current game falls short. Check [findings](VERIFICATION.md#findings-and-gaps) before treating a scene as complete. Use one short question at a time. Let the player lead, pause or stop. Never require photos, names or actual saved games.

### S1

**First swim.** A new player opens the shared page on a phone or computer. A helper can read along. Begin the dive, notice the starfish, then swim deeper and give the waiting turtle crumbs. If interrupted, pause or start the encounter again from the water. Success means Bubbles swims beside Luna and the player can tell how the two became friends. Ask “What made Bubbles so excited?” to check the story.

### S2

**Explore the reef.** With Bubbles beside her, Luna opens the nest clam, then swims wherever she likes. Follow a flip, swim past Sharky or stop to say hello. A spectator can enjoy the joke with the sound off. At the eastern edge swim past the last clam, pause, return and turn west. If a clam is empty, try a different one or return after the countdown. Success means a ruby first, then a second gem even while the arrow suggests Sharky. Ask “What happened to those fish?” after the tornado.

### S3

**Build and win.** A returning swimmer may have four pickups from only two clams. Collect one more of either color, go to the palace site and build. If interrupted before purchase, resume and check the count first. Success means Moonlight Palace appears, five gems are spent, the player sees a win and can carry on. Ask “What could you do now?” The thirty-clam challenge is optional.

### S4

**Come home and create.** With the palace built, enter through the straight tunnel to the pool. Visit the living room, watch a diving show and take a clue back to sea. In the bedroom change colors and draw with a pointer. Hang the picture and revisit it. If interrupted, return from the sea via Home. Success means the player can show someone the picture and find the hinted treasure. Ask “Where does Bubbles swim to get outside?”

### S5

**Add a room.** After winning, check the remaining gems and open More rooms. With too few, dive out for another gem. Buy a room once, play there, leave and revisit. If another tab saves, stop. Reloading can lose unsaved work. Check before spending again. Success means the balance falls once and the room stays open to visit.

**Play with the new rooms.** Sit with Bubbles and change the moon. Cast the three movie scenes, watch and edit the result. Decorate a cupcake and come back from another room. The moon, seats, cast and cupcake choices stay during this visit. Playback time can advance while another room is open. Reload in the same browser with saving enabled. Expect the rooms to remain open and the creative controls to start fresh.

### S6

**Return or share.** A player or helper opens the same address in the same browser. Ask who was playing before continuing. The title does not identify the player. Resume in the ocean and visit the bedroom. Near the bottom compare the saved depth with the first frame after returning. See [F13](VERIFICATION.md#findings-and-gaps). Cancel a reset to preserve the dive. If storage is unavailable, treat progress as temporary. If another tab is newer, stop. Reloading can lose unsaved work. If a save is damaged, avoid replacing it while investigating. Success means a valid saved dive survives a break and the next person understands what a reset would replace.

### S7

**Maintain the shared link.** A maintainer starts from the public repository after a change or report. Read the affected design and rule, reproduce with synthetic progress and compare the published address with the tested files. If a check fails, hold delivery and follow [recovery](../../RELEASE.md#recovery). Success means another maintainer can find the decision, repeat its check and distinguish observed results from open questions without private materials.
