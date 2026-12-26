const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

test.describe('Accessibility Smoke Tests (axe-core)', () => {
  for (const route of ['/', '/auth/login', '/contact']) {
    test(`TC-NFR-003 [NFR-06] @P2 ${route} has 0 critical accessibility violations`, async ({ page }) => {
      if (route === '/auth/login') {
        test.fail(true, 'Known defect DEF-03: password visibility toggle button on /auth/login lacks discernible text (axe button-name critical)');
      }
      await page.goto(route, { waitUntil: 'networkidle' });
      const results = await new AxeBuilder({ page }).analyze();
      const critical = results.violations.filter((v) => v.impact === 'critical');
      expect(critical).toEqual([]);
    });
  }
});
