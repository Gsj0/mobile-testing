# Mobile testing: checklist and test cases

A mobile testing pack in two parts: a checklist a tester works through on a real device, and a set of test cases. Half of the cases were executed against the mobile web build of [Swag Labs](https://www.saucedemo.com), Sauce Labs' practice storefront, in emulated iPhone 12 and Pixel 5 viewports. The native-app cases are written and not executed, and this repository says so rather than implying otherwise.

**Environment:** Swag Labs, Sauce Labs' demo site. Sauce Labs' terms: https://saucelabs.com/doc/terms-of-service

**Last run: 14 tests, 10 passing, 4 expected failures, 15.6s** on 18 December 2026, Playwright 1.66, Chrome with iPhone 12 and Pixel 5 device descriptors (390x664 and 393x727, DPR 3, touch enabled).

## What was actually run

| # | Check | Devices | Result |
| --- | --- | --- | --- |
| 1 | The page does not block pinch zoom (`user-scalable=no`, `maximum-scale=1`) | both | Pass |
| 2 | Login and inventory fit the viewport with no horizontal scrolling | both | Pass |
| 3 | Primary controls meet the 44x44 px touch target guideline | both | Fail: menu button 20x20, add-to-cart 306x34, cart 40x40 |
| 4 | Login fields carry autofill hints (`autocomplete`, `inputmode`) | both | Fail: no `autocomplete` on username or password |
| 5 | The login, add-to-cart and cart flows work with taps, not clicks | both | Pass |
| 6 | Landscape orientation introduces no horizontal scrolling | both | Pass |
| 7 | Nothing depends on hover to become usable | both | Pass |

The four expected failures are the two device runs of checks 3 and 4. They are marked `test.fail()` so the suite stays green while the gap is open and turns red the day it is fixed.

## What was written and not executed

`cases/test-cases.md` contains ten native-app cases (install and first launch, upgrade over an existing install, permission prompts, network loss mid-flow, incoming call interruption, background and resume, rotation, low storage, deep link, push notification). They are written against a native app the tester would have on a device.

They were not executed here. This environment has no Android emulator, no iOS simulator and no physical device, and the standing rule for this portfolio is that a real company's production app is not a test target. The case text is complete, the expected results are specific, and none of it is presented as a result.

## What is in the repository

| File | What it holds |
| --- | --- |
| `cases/checklist.md` | The mobile testing checklist: device matrix, install and upgrade, network, interruptions, permissions, gestures, keyboard, performance, accessibility, security, localization |
| `cases/test-cases.md` | 14 executed mobile web cases with results, and 10 native cases written but not executed |
| `tests/mobile-web.spec.js` | The automated mobile web checks, run on two device profiles |
| `.github/workflows/mobile-web.yml` | Runs the checks on every push |

## How to run it

```bash
npm ci
npx playwright install chromium
npx playwright test
```

## Design notes

- **Device descriptors, not just a narrow window.** The runs set the viewport, device scale factor, touch support and user agent from Playwright's device list, so the page takes its mobile path.
- **Touch targets are measured, not eyeballed.** Every control named in the test is measured and the failing ones are listed with their real pixel size, which is what a bug report needs.
- **The gaps are encoded, not hidden.** A mobile suite that passes on a site with a 20x20 menu button would be measuring nothing.
- **What could not be run is labelled.** Ten native cases with no results attached, because a fabricated pass is worse than a gap.

## Limits

- Emulation is not a device. Real touch latency, real keyboards, real OS versions and real interruptions are not simulated here.
- Two device profiles, one browser engine. No Safari on iOS, no Firefox on Android.
- No performance profiling, no battery, no network-condition testing (throttling to 3G, offline), no push notifications. Those are in the checklist as work for a device.
- The native app cases have no results by design.

## Links

- X post: https://x.com/usifZcs/status/2133852197532106887
- Write-up: https://dev.to/usifz/the-menu-button-is-20-pixels-what-mobile-testing-catches-that-desktop-misses-4mf
- Repository: https://github.com/Gsj0/mobile-testing
- Tags: #QA #MobileTesting #Testing
