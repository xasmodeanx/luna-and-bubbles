# Development guide

This is a family diving game. Keep the art original and the game playable without a build or a service.

* Open `index.html` for local play. Use a local static server for comparisons with the [hosted game](https://xasmodeanx.github.io/luna-and-bubbles/).
* Read [the play guide](README.md) and [the design and regression route](DESIGN.md). Keep the gold action and the objective in sync. Test changes to the save format against earlier saves.
* Run `node --check` on each script. The optional browser test uses Node.js, Playwright and installed Chrome. With Playwright available to Node, run `node playtest.cjs` or `node playtest.cjs https://xasmodeanx.github.io/luna-and-bubbles/`. It uses isolated browser contexts. It never needs a real player's save.
* For example, after changing swim speed, check the keyboard and touch runs and stop beside a clam by hand. A passing run should still feel easy to steer.
* Keep the repository and published directory free of personal information, credentials, dependency folders and browser captures.
