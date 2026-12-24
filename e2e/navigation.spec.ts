import { expect, test, type Page } from '@playwright/test';

const sections = ['about', 'experience', 'education', 'skills', 'interests'];

const toggle = (page: Page) => page.getByRole('button', { name: 'Toggle navigation' });
const link = (page: Page, id: string) => page.locator(`.portfolio-scrollspy a[href="#${id}"]`);

async function openMenu(page: Page) {
  if (!(await toggle(page).isVisible())) return; // desktop: the links always show
  if ((await toggle(page).getAttribute('aria-expanded')) === 'false') await toggle(page).click();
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

// The app renders in the browser, so wait for it after each load.
async function load(page: Page) {
  await page.goto('/');
  await expect(page.getByRole('main')).toBeVisible();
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

test('selecting a link moves to that section and keeps it current', async ({ page, isMobile }) => {
  for (const id of ['experience', 'education', 'skills', 'interests', 'skills', 'about']) {
    await openMenu(page);
    if (isMobile) await link(page, id).tap();
    else await link(page, id).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`section#${id}`)).toBeFocused();
    await settle(page);
    await expect(page.locator(`section#${id}`)).toBeInViewport();
    // On mobile this reopens the menu, which shifts the page.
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
      moved = await page.evaluate((top) => {
        const before = window.scrollY;
        window.scrollBy({ top, behavior: 'instant' });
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
  await link(page, 'experience').click();
  await settle(page);
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await openMenu(page);
  await expectCurrent(page, 'interests');
});

test('mobile menu closes after a choice and with Escape', async ({ page }) => {
  test.skip(!(await toggle(page).isVisible()), 'the menu only collapses on small screens');
  await openMenu(page);
  await link(page, 'education').click();
  await expect(toggle(page)).toHaveAttribute('aria-expanded', 'false');
  await openMenu(page);
  await page.keyboard.press('Escape');
  await expect(toggle(page)).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle(page)).toBeFocused();
});
