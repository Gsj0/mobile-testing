# Test cases

Two sets. The first was executed against the mobile web build of Swag Labs on 18 December 2026, on emulated iPhone 12 and Pixel 5 profiles. The second is written for a native app and has no results, because no device or emulator was available here and a real company's production app is not a test target.

## Part 1: mobile web, executed

Every case below ran on both device profiles. Results are identical unless noted.

| ID | Title | Steps | Expected | Result |
| --- | --- | --- | --- | --- |
| MW-01 | Zoom is not blocked | Open the login page, read the viewport meta | No `user-scalable=no`, no `maximum-scale=1` | Pass |
| MW-02 | Login fits the screen | Open login, measure document width against viewport width | No horizontal scrolling | Pass (390/390, 393/393) |
| MW-03 | Inventory fits the screen | Sign in, measure the same way | No horizontal scrolling | Pass |
| MW-04 | Landscape holds | Sign in, rotate to 844x390, measure | No horizontal scrolling | Pass |
| MW-05 | Menu button is tappable | Measure the menu button on inventory | At least 44x44 px | Fail: 20x20 |
| MW-06 | Add to cart is tappable | Measure the first add-to-cart button | At least 44x44 px | Fail: 306x34 |
| MW-07 | Cart link is tappable | Measure the cart control | At least 44x44 px | Fail: 40x40 |
| MW-08 | Login fields carry autofill hints | Read `autocomplete` and `inputmode` on the inputs | Both fields set | Fail: neither field sets `autocomplete` |
| MW-09 | Login with taps | Tap the username field, type, tap password, type, tap login | Inventory page opens | Pass |
| MW-10 | Add to cart with a tap | Tap add-to-cart on the first product | Badge reads 1 | Pass |
| MW-11 | Open the cart with a tap | Tap the cart control | Cart page opens with one item | Pass |
| MW-12 | Nothing depends on hover | With no pointer over the page, check the primary action | Visible and tappable | Pass |
| MW-13 | Tap target list is complete | Repeat MW-05 to MW-07 on the second device | Same measurements | Fail on both devices |
| MW-14 | Password field masks input | Type into the password field, read the input type | `type=password` | Pass |

The three touch-target failures and the autofill failure are the same finding on both devices. They are encoded as `test.fail()` in `tests/mobile-web.spec.js`.

## Part 2: native app, written and not executed

These cases assume a native app installed on a device. They have no results here. The environment has no Android emulator, no iOS simulator and no physical device, and the portfolio rule is that a real company's production app is not a target.

| ID | Title | Steps | Expected |
| --- | --- | --- | --- |
| NA-01 | Fresh install and first launch | Install from the store listing, open the app | App reaches its first usable screen within 3 seconds; no crash |
| NA-02 | Upgrade over the previous version | Install the previous version, sign in, upgrade | Session and data survive; no duplicate permission prompts |
| NA-03 | Permission prompt explains itself | Trigger the first permission request | A reason is shown before the OS dialog appears |
| NA-04 | Permission denied, feature used | Deny the permission, then use the feature that needs it | A clear explanation and a path to settings; no crash |
| NA-05 | Network lost mid-request | Put the device in airplane mode during a save | A retry path is offered; the save is not silently lost or duplicated |
| NA-06 | Incoming call during checkout | Start checkout, receive a call, return to the app | Same step, same data, no re-login |
| NA-07 | Background and resume | Send the app to the background for 10 minutes, resume | Same screen and data; no unexpected refresh |
| NA-08 | Rotation during form entry | Type into a form, rotate the device | Entered text is preserved; layout holds |
| NA-09 | Low storage | Fill the device storage, then open the app | Clear message; no crash or corrupt cache |
| NA-10 | Deep link, cold and warm start | Open a deep link with the app closed, then with it running | Both land on the intended screen with a working back path |

Each of these needs a device, a build and a way back to a clean state between runs. That is the work a device farm or a small local device lab exists to do.
