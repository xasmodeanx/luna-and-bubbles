# Delivery and recovery

## Baseline

[Play](https://xasmodeanx.github.io/luna-and-bubbles/) · [Repository](https://github.com/xasmodeanx/luna-and-bubbles) · [Build 8c6e70a](https://github.com/xasmodeanx/luna-and-bubbles/commit/8c6e70a2ef1fd72eb82add79134d8e43c6e6c399)

The reference **game** is `8c6e70a2ef1fd72eb82add79134d8e43c6e6c399` from 2026-12-18. A documentation revision can have a different commit while retaining all six game files byte for byte. GitHub Pages serves the root of main with `.nojekyll`. The page loads game.css, art.js, reef.js, palace.js and game.js beside index.html. The last three scripts carry the v=3 query. There is no compilation step.

The [CycloneDX inventory](release/reef.cdx.json) describes those six browser files, including SHA-256 of the Git bytes. It was generated with cyclonedx-python-lib 11.3.0 and checked against CycloneDX JSON 1.6. The game ships no third-party runtime packages. The browser, test tools, documentation and hosting marker are outside that inventory.

**Observed on Windows 11.** Chrome 157.0.8103.79, Node 24.24.0 and Playwright 1.62.1. The local clean game copy passed guided keyboard and emulated touch, free swim, storage and expansion runs. The hosted expanded game passed the browser exercise and the six hosted files matched the tested runtime. See [results and limits](VERIFICATION.md). Physical phones, independent assistive output and other browser engines have no equivalent evidence here.

## Candidate checks

1. Confirm intended repository, branch, authority and public scope. Review every outgoing file and commit including ancillary public files. Exclude credentials, real saves, private material, screenshots and tool directories.
2. Use a clean export of the exact candidate with original Git line endings. Run the [development checks](AGENTS.md) and [browser plan](tests/qa-browser/reef/QA_PLAN.md). Serve the export below a project path. Test a fresh browser, a returning synthetic save and a cached prior page. Inspect the HTML asset references and any version changes together.
3. For runtime changes, regenerate the inventory from the candidate using the library above. Set the root application version to the tested runtime revision. List each local asset as a file component with its SHA-256, connect them to the application, include any new shipped libraries and validate the JSON. Compare the dependency list against actual browser requests. Recheck the final tree against the inventoried runtime.
4. Review the proposed diff, open gaps and expected merge contents independently. Use an authorized branch and pull request. Resolve material findings and obtain the owner's decision for consequential changes. Recheck the exact head and base before merging. A documentation edit alone grants no deployment authority.
5. After an authorized merge, verify the main revision and Pages build revision. Fetch each URL with its actual query and compare the bytes with the tested export. Exercise the public link in a fresh context. Record the result and any mismatch. A successful push alone establishes no deployment.

## Compatibility

Keep the original ten clam indices and the save key. Test [migration and shared state](ARCHITECTURE.md#home-and-saving), artwork, room ownership, balance and cooldown across refresh. Older tabs may lack the newer fields. Close them before continuing. Unversioned files and previously cached pages can still coexist. Concurrent writes and downgrading an expanded save to an older client are unsafe assumptions.

## Recovery

If a file differs, check the Pages revision, project path and cache before acting. Hold further releases. Keep player storage intact. Reproduce with a disposable copy and identify the last compatible set of assets. For a documentation-only error, correct just the records. For a game error, prefer a reviewed forward fix that can read current saves. Restore a prior runtime only after proving compatibility on a copy and obtaining release authority. Repeat all affected checks and the hosted comparison. Record the outcome in [history](CHANGELOG.md).
