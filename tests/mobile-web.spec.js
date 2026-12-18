// Mobile web checks against Swag Labs, run in emulated iPhone 12 and Pixel 5
// viewports with touch enabled.
//
// These are the checks a mobile tester can run without a device farm: viewport
// behaviour, touch target sizes, form hints, orientation and whether the flows
// work with taps rather than clicks. Real gaps are marked test.fail() and
// written up in cases/test-cases.md.
const { test, expect, devices } = require('@playwright/test');

const PASSWORD = 'secret_sauce';

// The device descriptor carries defaultBrowserType, which Playwright refuses
// inside a describe block, so it is dropped here.
const withoutBrowserType = (descriptor) => {
  const { defaultBrowserType, ...rest } = descriptor;
  return rest;
};

for (const deviceName of ['iPhone 12', 'Pixel 5']) {
  test.describe(`mobile web: ${deviceName}`, () => {
    test.use(withoutBrowserType(devices[deviceName]));

    test('the page does not block zoom', async ({ page }) => {
      await page.goto('/');
      const content = await page.locator('meta[name="viewport"]').getAttribute('content');
      expect(content).toBeTruthy();
      expect(content).not.toMatch(/user-scalable\s*=\s*no/);
      expect(content).not.toMatch(/maximum-scale\s*=\s*1(\.0)?\b/);
    });

    test('login and inventory fit the viewport without horizontal scrolling', async ({ page }) => {
      await page.goto('/');
      let widths = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
      expect(widths[0]).toBeLessThanOrEqual(widths[1]);

      await page.locator('[data-test="username"]').fill('standard_user');
      await page.locator('[data-test="password"]').fill(PASSWORD);
      await page.locator('[data-test="login-button"]').tap();
      await expect(page).toHaveURL(/\/inventory\.html$/);

      widths = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
      expect(widths[0]).toBeLessThanOrEqual(widths[1]);
    });

    test('the main controls meet the 44 px touch target guideline', async ({ page }) => {
      test.fail();
      await page.goto('/');
      await page.locator('[data-test="username"]').fill('standard_user');
      await page.locator('[data-test="password"]').fill(PASSWORD);
      await page.locator('[data-test="login-button"]').tap();
      await expect(page).toHaveURL(/\/inventory\.html$/);

      const targets = {
        'menu button': '#react-burger-menu-btn',
        'cart link': '[data-test="shopping-cart-link"]',
        'add to cart': '[data-test="add-to-cart-sauce-labs-backpack"]',
      };
      const small = [];
      for (const [name, selector] of Object.entries(targets)) {
        const box = await page.locator(selector).boundingBox();
        expect(box, `${name} has no box`).not.toBeNull();
        if (box.width < 44 || box.height < 44) {
          small.push(`${name} ${Math.round(box.width)}x${Math.round(box.height)}`);
        }
      }
      expect(small, `targets under 44x44: ${small.join(', ')}`).toEqual([]);
    });

    test('the login fields offer autofill hints', async ({ page }) => {
      test.fail();
      await page.goto('/');
      const fields = await page.evaluate(() =>
        Array.from(document.querySelectorAll('input')).map((input) => ({
          name: input.getAttribute('data-test'),
          type: input.type,
          autocomplete: input.getAttribute('autocomplete') || '',
          inputmode: input.getAttribute('inputmode') || '',
        }))
      );
      const missing = fields.filter((field) => !field.autocomplete);
      expect(missing, `fields without autocomplete: ${JSON.stringify(missing)}`).toEqual([]);
    });

    test('the login flow works with taps, not clicks', async ({ page }) => {
      await page.goto('/');
      await page.locator('[data-test="username"]').tap();
      await page.locator('[data-test="username"]').fill('standard_user');
      await page.locator('[data-test="password"]').tap();
      await page.locator('[data-test="password"]').fill(PASSWORD);
      await page.locator('[data-test="login-button"]').tap();
      await expect(page).toHaveURL(/\/inventory\.html$/);

      await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').tap();
      await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
      await page.locator('[data-test="shopping-cart-link"]').tap();
      await expect(page).toHaveURL(/\/cart\.html$/);
      await expect(page.locator('.cart_item')).toHaveCount(1);
    });

    test('landscape orientation does not introduce horizontal scrolling', async ({ page }) => {
      await page.goto('/');
      await page.locator('[data-test="username"]').fill('standard_user');
      await page.locator('[data-test="password"]').fill(PASSWORD);
      await page.locator('[data-test="login-button"]').tap();
      await expect(page).toHaveURL(/\/inventory\.html$/);

      await page.setViewportSize({ width: 844, height: 390 });
      const widths = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
      expect(widths[0]).toBeLessThanOrEqual(widths[1]);
    });

    test('nothing depends on hover to become usable', async ({ page }) => {
      await page.goto('/');
      await page.locator('[data-test="username"]').fill('standard_user');
      await page.locator('[data-test="password"]').fill(PASSWORD);
      await page.locator('[data-test="login-button"]').tap();
      await expect(page).toHaveURL(/\/inventory\.html$/);

      // With no pointer over the page at all, the primary action is still visible
      // and tappable.
      const add = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
      await expect(add).toBeVisible();
      const box = await add.boundingBox();
      expect(box.height).toBeGreaterThan(0);
    });
  });
}
