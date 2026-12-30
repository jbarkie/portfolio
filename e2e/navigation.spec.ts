import { expect, test, type Locator, type Page } from '@playwright/test';

const sections = ['about', 'experience', 'education', 'skills', 'interests'];

const toggle = (page: Page) => page.getByRole('button', { name: 'Toggle navigation' });
const link = (page: Page, id: string) => page.locator(`.portfolio-scrollspy a[href="#${id}"]`);

// Press the middle of a nav control, as a person would. Playwright's click() and tap()
// can scroll the page first, even though the sticky nav is already on screen, and that
// changes which section is current.
async function press(page: Page, control: Locator) {
  await expect(control).toBeInViewport();
  const box = (await control.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  if (test.info().project.use.hasTouch) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);
}

async function openMenu(page: Page) {
  if (!(await toggle(page).isVisible())) return; // desktop: the links always show
  if ((await toggle(page).getAttribute('aria-expanded')) === 'false') await press(page, toggle(page));
  await expect(link(page, 'about')).toBeVisible();
}

// Wait until the page has stopped moving. Otherwise a check could pass on a section
// that is only highlighted for a moment on the way past.
async function settle(page: Page) {
  await page.evaluate(() => new Promise<void>((resolve) => {
    let last = window.scrollY;
    let still = 0;
    const timer = setInterval(() => {
      still = window.scrollY === last ? still + 1 : 0;
      last = window.scrollY;
      if (still < 5) return;
      clearInterval(timer);
      resolve();
    }, 100);
  }));
}

// What screen readers get (aria-current) and what is drawn (the thick underline).
function readCurrent(page: Page) {
  return page.locator('.portfolio-scrollspy a').evaluateAll((links) => {
    const ids = (matches: (a: Element) => boolean) =>
      links.filter(matches).map((a) => (a as HTMLAnchorElement).hash.slice(1)).join();
    return {
      announced: ids((a) => a.getAttribute('aria-current') === 'true'),
      underlined: ids((a) => !['auto', ''].includes(getComputedStyle(a).textDecorationThickness)),
    };
  });
}

async function expectCurrent(page: Page, id: string) {
  await settle(page);
  await expect.poll(() => readCurrent(page)).toEqual({ announced: id, underlined: id });
}

// The page is pre-rendered, so it is visible before its controls work. Wait for the
// height that Sidebar.js sets once it is running in the browser.
async function load(page: Page) {
  await page.goto('/');
  await expect(page.getByRole('main')).toBeVisible();
  await page.waitForFunction(() =>
    document.documentElement.style.getPropertyValue('--portfolio-sticky-height') !== '');
}

test.beforeEach(({ page }) => load(page));

test('shows every section without errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await load(page);
  for (const id of sections) await expect(page.locator(`section#${id}`)).toBeVisible();
  expect(errors).toEqual([]);
});

test('marks About as current on every load', async ({ page }) => {
  // Repeated because this once failed on only some loads.
  for (let i = 0; i < 5; i++) {
    await load(page);
    await openMenu(page);
    await expectCurrent(page, 'about');
  }
});

test('selecting a link moves to that section and keeps it current', async ({ page }) => {
  for (const id of ['experience', 'education', 'skills', 'interests', 'skills', 'about']) {
    await openMenu(page);
    await press(page, link(page, id));
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`section#${id}`)).toBeFocused();
    await settle(page);
    await expect(page.locator(`section#${id}`)).toBeInViewport();
    // On mobile this reopens the menu.
    await openMenu(page);
    await expectCurrent(page, id);
  }
});

test('scrolling visits every section in order', async ({ page }) => {
  await openMenu(page);
  await expectCurrent(page, 'about');
  const seen = ['about'];
  for (const step of [100, -100]) {
    for (let moved = true; moved;) {
      moved = await page.evaluate(async (top) => {
        const before = window.scrollY;
        window.scrollBy({ top, behavior: 'instant' });
        // Give the scrollspy a few frames to react before reading it.
        for (let i = 0; i < 5; i++) await new Promise(requestAnimationFrame);
        return window.scrollY !== before;
      }, step);
      await expect.poll(async () => {
        const { announced, underlined } = await readCurrent(page);
        return announced !== '' && announced === underlined;
      }, { message: 'aria-current and the underline should match' }).toBe(true);
      const { announced } = await readCurrent(page);
      if (seen.at(-1) !== announced) seen.push(announced);
    }
    await expectCurrent(page, step > 0 ? 'interests' : 'about');
  }
  expect(seen).toEqual([...sections, ...sections.slice(0, -1).reverse()]);
});

test('scrolling after selecting a link updates the current section', async ({ page }) => {
  await openMenu(page);
  await press(page, link(page, 'experience'));
  await settle(page);
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await openMenu(page);
  await expectCurrent(page, 'interests');
});

test('mobile menu closes after a choice and with Escape', async ({ page }) => {
  test.skip(!(await toggle(page).isVisible()), 'the menu only collapses on small screens');
  await openMenu(page);
  await press(page, link(page, 'education'));
  await expect(toggle(page)).toHaveAttribute('aria-expanded', 'false');
  await openMenu(page);
  await page.keyboard.press('Escape');
  await expect(toggle(page)).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle(page)).toBeFocused();
});
