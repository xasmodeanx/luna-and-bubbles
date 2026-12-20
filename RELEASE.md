# Delivery and recovery

## Baseline

[Play](https://xasmodeanx.github.io/luna-and-bubbles/) · [Repository](https://github.com/xasmodeanx/luna-and-bubbles) · [Prior build 8c6e70a](https://github.com/xasmodeanx/luna-and-bubbles/commit/8c6e70a2ef1fd72eb82add79134d8e43c6e6c399)

On 2026-12-19 main, the Pages build and six served files matched [582ce6bee0703570d46c7725a85ad425b2657d68](https://github.com/xasmodeanx/luna-and-bubbles/commit/582ce6bee0703570d46c7725a85ad425b2657d68). See the [observed entry and comparison procedure](ENGINEERING-BASELINE.md#public-entry). Recheck before relying on a later deployment.

The 2026-12-19 game is `reef-v4-65c253f4562f-f09ea949ee74`. The suffixes identify the Git blobs of game.js and palace.js. Use the complete inventory hashes to compare the exact release without depending on a later documentation commit. GitHub Pages serves the root of main with `.nojekyll`. The page loads game.css, art.js, reef.js, palace.js and game.js beside index.html. reef.js retains v=3. palace.js and game.js use v=4. There is no compilation step.

The [CycloneDX inventory](release/reef.cdx.json) describes those six browser files, including SHA-256 of the Git bytes. It was generated with cyclonedx-python-lib 11.3.0 and checked against CycloneDX JSON 1.6. The game ships no third-party runtime packages. The browser, test tools, documentation and hosting marker are outside that inventory.

**Earlier candidate checks recorded on Windows 11.** Chrome 157.0.8103.79, Node 24.24.0 and Playwright 1.62.1. The clean export passed guided keyboard and emulated touch, free swim, storage, expansion and six-room checks. A separate Tab and Enter run reached all three new activities. Phone-size previews used 320 × 568 and 854 × 412. For the independent repeat and its limits see [the baseline](ENGINEERING-BASELINE.md). Recheck the Pages revision and delivered bytes after each merge. See [results and limits](docs/engineering/VERIFICATION.md). Physical phones, independent assistive output and other browser engines have no equivalent evidence here.

Publishing documentation to main can automatically rebuild the existing Pages site. The runtime still consists of the six files above. Check the hosting marker and test runner separately. A records change must leave the browser bytes intact. Keep the incompatible rollback hold below.

## Candidate checks

1. Confirm intended repository, branch, authority and public scope. Review every outgoing file and commit including ancillary public files. Exclude credentials, real saves, private material, screenshots and tool directories.
2. Use a clean export of the exact candidate with original Git line endings. Run the [development checks](AGENTS.md) and [browser plan](tests/qa-browser/reef/QA_PLAN.md). Serve the export below a project path. Test a fresh browser, a returning synthetic save and a cached prior page. Inspect the HTML asset references and any version changes together.
3. For runtime changes, regenerate the inventory from the candidate using the library above. Set the root application version to the tested runtime revision. List each local asset as a file component with its SHA-256, connect them to the application, include any new shipped libraries and validate the JSON. Compare the dependency list against actual browser requests. Recheck the final tree against the inventoried runtime.
4. Review the proposed diff, open gaps and expected merge contents independently. Use an authorized branch and pull request. Resolve material findings and obtain the owner's decision for consequential changes. Recheck the exact head and base before merging. A documentation edit alone grants no deployment authority.
5. After an authorized merge, verify the main revision and Pages build revision. Fetch each URL with its actual query and compare the bytes with the tested export. Exercise the public link in a fresh context. Record the result and any mismatch. A successful push alone establishes no deployment.

## Compatibility

Keep all 30 clam indices, the original room identifiers and the save key. Close older tabs. An older client can drop new room names or pull a swimmer back inside the old limit. Verify ownership at 23 lifetime gems and test a save at the previous eastern limit. Test [migration and shared state](docs/engineering/ARCHITECTURE.md#home-and-saving), artwork, room ownership, balance and cooldown across refresh. Older tabs may lack the newer fields. Close them before continuing. Unversioned files and previously cached pages can still coexist. Concurrent writes and downgrading an expanded save to an older client are unsafe assumptions.

## Recovery

If a file differs, check the Pages revision, project path and cache before acting. Hold further releases. Keep player storage intact. Reproduce with a disposable copy and identify the last compatible set of assets. For a documentation-only error, correct just the records. For a game error, prefer a reviewed forward fix that can read current saves. Restore a prior runtime only after proving compatibility on a copy and obtaining release authority. Repeat all affected checks and the hosted comparison. Record the outcome in [history](CHANGELOG.md).
