import { expect, test, type Locator, type Page } from '@playwright/test';

const button = '/docs/components/button';
const ready = (page: Page) =>
  page
    .locator('div:has(> iframe)')
    .first()
    .getByRole('button', { name: /Use this preview with the keyboard/ });

test('goes from the home page to a component', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('GPUI');
  await expect(page.locator('main')).toHaveCount(1);
  const artwork = page.getByRole('img', { name: /mascot/ }).filter({ visible: true });
  await expect(artwork).toHaveCount(1);
  await artwork.scrollIntoViewIfNeeded();
  await expect
    .poll(() => artwork.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  await page.getByRole('link', { name: 'View components' }).click();
  await expect(page).toHaveURL('/docs/components');
  await page.getByRole('article').getByRole('link', { name: 'Button', exact: true }).click();
  await expect(page).toHaveURL(button);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Button');
});

test('searches with the keyboard', async ({ page }) => {
  await page.goto('/docs');
  await page.waitForLoadState('networkidle');
  await page.keyboard.press('Control+k');
  await page.getByRole('dialog').getByRole('combobox').fill('trailing_icon');
  await page
    .getByRole('dialog')
    .getByRole('option', { name: /trailing_icon/ })
    .first()
    .click();
  await expect(page).toHaveURL(new RegExp(button));
});

test('runs a preview that follows the theme without taking focus', async ({ page }) => {
  await page.goto(button);
  await expect(ready(page)).toBeAttached({ timeout: 30_000 });
  expect(await page.evaluate(() => document.activeElement?.tagName)).toBe('BODY');

  const preview = page.frameLocator('iframe').first();
  await expect(preview.locator('canvas')).toBeVisible();
  await page
    .getByRole('button', { name: 'Switch to dark theme' })
    .filter({ visible: true })
    .click();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await expect(preview.locator('html')).toHaveClass(/dark/);
});

test('follows the theme of the system, also after another choice', async ({ page }) => {
  const html = page.locator('html');
  const pick = (name: string) =>
    page.getByRole('button', { name }).filter({ visible: true }).click();
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(html).toHaveClass(/dark/);
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(html).not.toHaveClass(/dark/);

  await pick('Switch to dark theme');
  await expect(html).toHaveClass(/dark/);
  await page.reload();
  await expect(html).toHaveClass(/dark/);

  await pick('Switch to light theme');
  await expect(html).not.toHaveClass(/dark/);
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(html).toHaveClass(/dark/);
});

test('lets the keyboard into a preview and out again', async ({ page }) => {
  await page.goto(button);
  const enter = ready(page);
  await expect(enter).toBeAttached({ timeout: 30_000 });
  await enter.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('iframe').first()).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Escape');
  await page.keyboard.press('Escape');
  await expect(enter).toBeFocused();
});

test('scrolls the page with the pointer over a preview', async ({ page }) => {
  await page.goto(button);
  await expect(ready(page)).toBeAttached({ timeout: 30_000 });
  await page.locator('iframe').first().hover();
  await page.mouse.wheel(0, 300);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(200);
});

for (const path of [
  '/',
  '/examples',
  '/customize',
  '/docs/installation',
  '/docs/faq',
  '/docs/components',
  '/docs/components/icon',
  button,
]) {
  test(`fits a small screen: ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(await overflow()).toBeLessThanOrEqual(0);
  });
}

test('runs the components of the home page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('heading', { name: 'See it, then copy it' }).scrollIntoViewIfNeeded();
  await expect(ready(page)).toBeAttached({ timeout: 30_000 });
  await expect(page.locator('iframe').first()).toHaveAttribute('title', 'Button preview');
});

test('loads no module on a phone until someone asks', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('heading', { name: 'See it, then copy it' }).scrollIntoViewIfNeeded();
  const run = page.getByRole('button', { name: 'Run live preview of Button preview' });
  await expect(run).toBeVisible();
  await expect(page.locator('iframe')).toHaveCount(0);
  await run.click();
  await expect(ready(page)).toBeAttached({ timeout: 30_000 });
});

test('keeps the run button readable over a demo of the other theme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const run = page.getByRole('button', { name: 'Run live preview of Form preview' });
  await page.getByText('Theme of this component').scrollIntoViewIfNeeded();
  await expect(run).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(run).toHaveCSS('color', 'rgb(10, 10, 10)');
});

test('switches the example beside its code', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('group', { name: 'Component', exact: true })
    .getByRole('button', { name: 'Dialog' })
    .click();
  await page
    .getByRole('group', { name: 'Example: preview or code' })
    .getByRole('button', { name: 'Code' })
    .click();
  await expect(page.getByText('Dialog::new').filter({ visible: true }).first()).toBeVisible();
});

test('switches an example to its code without restarting the preview', async ({ page }) => {
  await page.goto(button);
  await expect(ready(page)).toBeAttached({ timeout: 30_000 });
  const views = page.getByRole('group', { name: 'Button variants: preview or code' });
  const code = page.getByText('ButtonVariant::Secondary').first();
  await expect(code).toBeHidden();
  await views.getByRole('button', { name: 'Code' }).click();
  await expect(code).toBeVisible();
  await expect(page.locator('iframe').first()).toBeHidden();
  await views.getByRole('button', { name: 'Preview' }).click();
  await expect(page.locator('iframe').first()).toBeVisible();
  await expect(ready(page)).toBeAttached({ timeout: 100 });
});

test('animates the logo only while it is on screen', async ({ page }) => {
  await page.goto('/');
  const wave = () =>
    page.evaluate(() => document.querySelector('[data-paused]')!.getAnimations()[0]?.playState);
  await expect.poll(wave).toBe('running');
  // Any other property makes the browser paint on every frame, which is slow on phones.
  const animated = await page.evaluate(() => {
    const { effect } = document.querySelector('[data-paused]')!.getAnimations()[0];
    const timing = ['offset', 'computedOffset', 'easing', 'composite'];
    return (effect as KeyframeEffect)
      .getKeyframes()
      .flatMap((frame) => Object.keys(frame).filter((key) => !timing.includes(key)));
  });
  expect(new Set(animated)).toEqual(new Set(['transform']));
  await page.evaluate(() => scrollTo(0, 4000));
  await expect.poll(wave).toBe('paused');
  await page.evaluate(() => scrollTo(0, 0));
  await expect.poll(wave).toBe('running');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(wave).toBeUndefined();
});

test('scrolls the sidebar to the open page', async ({ page }) => {
  await page.goto('/docs/components/tooltip');
  const active = page.locator('#nd-sidebar a[data-active="true"]');
  await expect(active).toHaveText('Tooltip');
  await expect(active).toBeInViewport();
});

test('keeps the header over the sidebar at the end of a page', async ({ page }) => {
  await page.goto('/docs/components/button');
  await page.locator('footer').getByRole('link', { name: 'llms.txt' }).scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const logo = page.locator('#nd-subnav').getByRole('link', { name: 'RuxtUI' });
  // A click scrolls the page, so ask what is under the pointer instead.
  const onTop = await logo.evaluate((link) => {
    const { x, y, width, height } = link.getBoundingClientRect();
    return link.contains(document.elementFromPoint(x + width / 2, y + height / 2));
  });
  expect(onTop).toBe(true);
  await expect(page.locator('footer')).toBeInViewport();
});

test('centers the footer on a phone, with the badge between the links and the signature', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const footer = page.locator('footer');
  const box = async (locator: Locator) => (await locator.boundingBox())!;
  const learn = await box(footer.getByRole('navigation', { name: 'Learn' }));
  const resources = await box(footer.getByRole('navigation', { name: 'Resources' }));
  const project = await box(footer.getByRole('navigation', { name: 'Project' }));
  const badge = await box(footer.getByText('Made in'));
  const signatureAndLinks = await box(
    footer.getByRole('img', { name: /^Signature/ }).locator('..'),
  );
  expect(resources.y).toBe(learn.y);
  expect(project.y).toBe(learn.y);
  expect(badge.y).toBeGreaterThan(resources.y + resources.height);
  expect(signatureAndLinks.y).toBeGreaterThan(badge.y + badge.height);
  const center = ({ x, width }: { x: number; width: number }) => x + width / 2;
  const middle = center(await box(footer));
  expect(Math.abs(center(badge) - middle)).toBeLessThanOrEqual(1);
  expect(Math.abs(center(signatureAndLinks) - middle)).toBeLessThanOrEqual(1);
});

for (const path of ['/', '/customize', '/docs/faq', '/docs/components/button']) {
  test(`opens other sites in a new tab: ${path}`, async ({ page }) => {
    await page.goto(path);
    const external = page.locator('a[href^="http"]');
    await expect(external).not.toHaveCount(0);
    for (const link of await external.all()) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
    }
  });
}

test('answers unknown pages with a way back', async ({ page }) => {
  const response = await page.goto('/docs/missing');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('link', { name: 'Go to the documentation' })).toBeVisible();
});

test('finds an icon and copies its name', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/docs/components/icon');
  await expect(page.getByRole('button', { name: 'Show more' })).toBeVisible();
  await page.getByRole('searchbox', { name: 'Search icons' }).fill('git branch plus');
  await page.getByRole('button', { name: 'Copy IconName::GitBranchPlus' }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('IconName::GitBranchPlus');
});

test('runs a complete application and shows its code', async ({ page }) => {
  await page.goto('/examples#monitor');
  const monitor = page.getByRole('region', { name: 'Server monitor' });
  await expect(monitor.getByRole('button', { name: /Use this preview/ })).toBeAttached({
    timeout: 30_000,
  });
  await monitor.getByRole('button', { name: 'Code' }).click();
  await expect(monitor.getByText('pub struct Monitor')).toBeVisible();
});

test('creates a theme and copies its Rust code', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/customize');
  await page.getByRole('button', { name: 'Teal' }).click();
  await page.getByRole('button', { name: 'Rivet' }).click();
  await page.getByRole('button', { name: 'Get code' }).click();
  const dialog = page.getByRole('dialog', { name: 'Your theme in Rust' });
  await expect(dialog.getByRole('button', { name: 'Copy code' })).toBeFocused();
  await dialog.getByRole('button', { name: 'Copy code' }).click();
  await expect(page.getByRole('button', { name: 'Copied' })).toBeVisible();
  const code = await page.evaluate(() => navigator.clipboard.readText());
  expect(code).toContain('theme.radius = px(4.);');
  expect(code).toContain('theme.colors.primary = ');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page.getByRole('button', { name: 'Get code' })).toBeFocused();
});
