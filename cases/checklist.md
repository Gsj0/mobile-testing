# Mobile testing checklist

Work top to bottom on a real device. Each line says what to do and what a pass looks like. The column at the end is the status from the mobile web pass in this repository; native-app items are marked "not run here" because no device or emulator is available in this environment.

## 1. Device and OS matrix

| Check | Pass looks like | Status |
| --- | --- | --- |
| One recent device per platform (iOS, Android) | The app installs and launches on each | Not run here |
| One old device per platform (two major OS versions back) | No crash, no missing feature | Not run here |
| Small screen (under 5 inches) and large (over 6.5) | Layouts hold, nothing clipped | Mobile web: pass at 390 and 393 px |
| Tablet or large-screen foldable | Layout does not stretch into unusable shapes | Not run here |

## 2. Install, upgrade, uninstall

| Check | Pass looks like | Status |
| --- | --- | --- |
| Fresh install from the store listing | App opens to a working first screen | Not run here |
| Upgrade over the previous version | Data and session survive; no duplicate permissions prompt | Not run here |
| Downgrade or reinstall | App either restores or starts cleanly, without a crash loop | Not run here |
| Uninstall | No orphaned files left in shared storage | Not run here |

## 3. Network conditions

| Check | Pass looks like | Status |
| --- | --- | --- |
| Offline at launch | A clear offline message, not a blank screen | Not run here |
| Network lost mid-request | A retry path exists; no duplicate submission | Not run here |
| Slow network (3G profile) | Loading states appear within a second | Not run here |
| Network switched mid-session (Wi-Fi to cellular) | The session survives | Not run here |

## 4. Interruptions

| Check | Pass looks like | Status |
| --- | --- | --- |
| Incoming call during checkout | State is preserved on return | Not run here |
| Background and resume after 10 minutes | Same screen, same data, no re-login | Not run here |
| Low battery / battery saver | App still functions; background work is deferred | Not run here |
| Permission revoked while the app is open | App explains and offers a path forward | Not run here |

## 5. Permissions

| Check | Pass looks like | Status |
| --- | --- | --- |
| First prompt explains why | The reason is visible before the OS dialog | Not run here |
| Deny, then use the feature | A clear explanation, and the feature degrades gracefully | Not run here |
| Deny permanently, then change it in settings | The app picks up the change on return | Not run here |

## 6. Gestures and touch

| Check | Pass looks like | Status |
| --- | --- | --- |
| Tap targets at least 44x44 px | Every primary control is comfortably tappable | Fail: menu 20x20, add-to-cart 306x34, cart 40x40 |
| Swipe and scroll do not trigger accidental taps | No unintended navigation | Pass (tap-only flows) |
| No feature depends on hover | Everything is reachable by tap | Pass |
| Pinch zoom is not blocked | `user-scalable=no` and `maximum-scale=1` are absent | Pass |

## 7. Keyboard and input

| Check | Pass looks like | Status |
| --- | --- | --- |
| Correct keyboard type per field | Email gets `@`, phone gets a numeric pad | Fail: no `inputmode` on the login fields |
| Autofill works | `autocomplete` set on identity fields | Fail: no `autocomplete` on username or password |
| Keyboard does not cover the active field | The form scrolls the focused field into view | Not run here |
| Submit from the keyboard | The keyboard action button submits | Not run here |

## 8. Orientation and layout

| Check | Pass looks like | Status |
| --- | --- | --- |
| Portrait and landscape | No horizontal scrolling, no clipped controls | Pass (landscape at 844x390) |
| Reflow at 320 px | No horizontal scrolling | Pass on the mobile web build |

## 9. Performance

| Check | Pass looks like | Status |
| --- | --- | --- |
| Cold start under 3 seconds on a mid-range device | Measured with a stopwatch or profiler, not a feeling | Not run here |
| Screen transition under 300 ms | No visible jank | Not run here |
| Memory after 20 minutes of use | No steady growth | Not run here |
| App size | Within the store's expectations for the category | Not run here |

## 10. Accessibility on mobile

| Check | Pass looks like | Status |
| --- | --- | --- |
| Screen reader (VoiceOver, TalkBack) | Every control is announced with a name and a role | Not run here |
| Text scaling to 200% | No clipping, no overlap | Not run here |
| Dynamic type and bold text | Layout holds | Not run here |

## 11. Data and storage

| Check | Pass looks like | Status |
| --- | --- | --- |
| Low storage on the device | A clear message, no crash | Not run here |
| Cache cleared, then launch | App re-fetches rather than showing stale data | Not run here |
| Logout | Tokens and cached personal data are removed | Not run here |

## 12. Release checks

| Check | Pass looks like | Status |
| --- | --- | --- |
| Deep link opens the right screen | Cold start and warm start both land correctly | Not run here |
| Push notification opens the right screen | Tapping the notification routes correctly | Not run here |
| Version number visible somewhere | Support can ask a user what they run | Not run here |

## Using the checklist

An item is only "pass" when someone did it on a device and wrote down what they saw. Everything else is "not run", and a release decision made on a checklist full of optimistic ticks is a decision made on nothing.
