import { test, expect } from '@playwright/test';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { RESUME_PATH } from '../src/lib/nav';

test('touch tablet reveals content and navigation moves keyboard focus', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4173');
  await expect(page.locator('#skills .section-copy')).toHaveCSS('opacity', '1');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
  await context.close();
});

test('drawer is visible with reduced motion, traps focus and unlocks after resize', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await expect(page.getByRole('dialog')).toBeInViewport();
  await expect(page.locator('.mobile-menu__link').first()).toBeFocused();
  await page.locator('.mobile-menu__cta').focus();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Close menu', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeFocused();
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('.menu-button')).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
  await expect.poll(() => page.locator('main').evaluate(e => e.inert)).toBe(false);
});

test('accordion toggles accessible details, and malformed fragments do not crash', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#[%');
  const button = page.locator('.timeline__side').nth(1);
  await expect(page.locator('#experience-details-1')).toHaveAttribute('aria-hidden', 'true');
  await button.click();
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#experience-details-1')).toHaveAttribute('aria-hidden', 'false');
  await expect(page.locator('#experience-details-0')).toHaveAttribute('aria-hidden', 'true');
  expect(errors).toEqual([]);
});

test('email fallback remains usable and every current resume link serves the new PDF', async ({ page, request }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Copy email', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Copy failed');
  await expect(page.locator('.copy-email__address')).toHaveText('abdussamadf2017@gmail.com');
  await expect(page.locator('#connect a[href^="mailto:"]')).toHaveCount(1);
  const links = await page.locator('a[href$=".pdf"]').evaluateAll(es => es.map(e => e.getAttribute('href')));
  expect(links.length).toBeGreaterThan(0);
  expect(new Set(links)).toEqual(new Set([RESUME_PATH]));
  const response = await request.get(RESUME_PATH);
  expect(response.ok()).toBe(true);
  expect(await response.body()).toEqual(await readFile(`public${RESUME_PATH}`));
  expect((await request.get('/RESUME-ABDUSSAMAD-APRIL-2026.pdf')).ok()).toBe(true);
  const legacy = await request.get('/RESUME-ABDUSSAMAD-SEP26.pdf');
  expect(legacy.ok()).toBe(true);
  expect(await legacy.body()).toEqual(await response.body());
});


test('desktop skills and background are visible without scrolling through reveal triggers', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('.tag-row span').first()).toHaveCSS('opacity', '1');
  await expect(page.locator('.meta-card').first()).toHaveCSS('opacity', '1');
  await page.locator('.desktop-nav a[href="#skills"]').click();
  await expect(page.locator('#skills')).toBeFocused();
  await expect(page.locator('.tag-row span').first()).toBeInViewport();
});

test('copy waits for the clipboard, confirms success and restores the label', async ({ page }) => {
  await page.clock.install();
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: (value: string) => {
          document.documentElement.dataset.copyRequest = value;
          return new Promise<void>(resolve => {
            window.addEventListener('test-copy-resolve', () => resolve(), { once: true });
          });
        }
      }
    });
  });
  await page.goto('/');
  const copy = page.getByRole('button', { name: 'Copy email', exact: true });
  await copy.click();
  const pending = page.getByRole('button', { name: 'Copying…', exact: true });
  await expect(pending).toBeEnabled();
  await expect(pending).toBeFocused();
  await expect(pending).toHaveAttribute('aria-busy', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-copy-request', 'abdussamadf2017@gmail.com');
  await expect(page.getByRole('status')).toHaveText('Copying email address.');
  await page.evaluate(() => window.dispatchEvent(new Event('test-copy-resolve')));
  await expect(page.getByRole('button', { name: 'Copied', exact: true })).toBeEnabled();
  await expect(page.getByRole('status')).toHaveText('Email address copied.');
  await page.clock.fastForward(2600);
  await expect(copy).toBeEnabled();
  await expect(page.getByRole('status')).toBeEmpty();
});

test('clipboard denial stays visible and a later retry can succeed', async ({ page }) => {
  await page.clock.install();
  await page.addInitScript(() => {
    let attempts = 0;
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: () => {
          attempts += 1;
          return attempts === 1
            ? Promise.reject(new DOMException('Permission denied', 'NotAllowedError'))
            : Promise.resolve();
        }
      }
    });
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Copy email', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Copy failed. Select the address below');
  await page.clock.fastForward(10000);
  await expect(page.getByRole('status')).toContainText('Copy failed');
  await expect(page.locator('.copy-email__address')).toBeVisible();
  await expect(page.locator('.copy-email__address')).toHaveCSS('user-select', 'text');
  const retry = page.getByRole('button', { name: 'Try copy again', exact: true });
  await expect(retry).toBeEnabled();
  await retry.click();
  await expect(page.getByRole('button', { name: 'Copied', exact: true })).toBeEnabled();
  await expect(page.getByRole('status')).toHaveText('Email address copied.');
});

test('styles compile from Sass without Tailwind and keep roman headings plus focus rings', async ({ page }) => {
  const [pkg, vite, main, tokensScss] = await Promise.all([
    readFile('package.json', 'utf8'),
    readFile('vite.config.ts', 'utf8'),
    readFile('src/main.tsx', 'utf8'),
    readFile('src/styles/abstracts/_tokens.scss', 'utf8')
  ]);
  expect(pkg).toMatch(/"sass"/);
  expect(pkg).not.toMatch(/tailwindcss/);
  expect(vite).not.toMatch(/tailwindcss/);
  expect(main).toMatch(/styles\/main\.scss/);
  expect(main).not.toMatch(/index\.css/);
  expect(existsSync('src/index.css')).toBe(false);
  expect(existsSync('src/fonts.css')).toBe(false);
  expect(tokensScss).not.toMatch(/@use ['"][^'"]*tokens\.css['"]/);

  await page.goto('/');
  const headingStyles = await page.locator('h1, h2, h3').evaluateAll(elements =>
    elements.map(element => getComputedStyle(element).fontStyle)
  );
  expect(headingStyles.length).toBeGreaterThan(0);
  expect(headingStyles.every(style => style === 'normal')).toBe(true);

  const missingImageDims = await page.locator('img').evaluateAll(images =>
    images
      .filter(image => !image.getAttribute('width') || !image.getAttribute('height'))
      .map(image => image.getAttribute('src'))
  );
  expect(missingImageDims).toEqual([]);

  const skip = page.locator('.skip-link');
  await skip.focus();
  await expect(skip).toBeFocused();
  const outline = await skip.evaluate(element => {
    const style = getComputedStyle(element);
    return { width: style.outlineWidth, style: style.outlineStyle };
  });
  expect(parseFloat(outline.width)).toBeGreaterThanOrEqual(2);
  expect(outline.style).not.toBe('none');
});

test('document metadata, structured data, and crawler files are present', async ({ page, request }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Abdussamad Farooq Saeed | Senior AI Engineer');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    /Abdussamad Farooq Saeed is a Senior AI Engineer and Forward Deployed Engineer in Al-Khobar/
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://code5717.github.io/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'https://code5717.github.io/imgs/pfp-1040.webp'
  );
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
    'content',
    /Abdussamad Farooq Saeed is a Senior AI Engineer and Forward Deployed Engineer in Al-Khobar/
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    'content',
    'https://code5717.github.io/imgs/pfp-1040.webp'
  );

  const jsonLd = await page.locator('script[type="application/ld+json"]').evaluate((element) => {
    return JSON.parse(element.textContent || '');
  });
  expect(jsonLd['@type']).toBe('Person');
  expect(jsonLd.email).toBe('mailto:abdussamadf2017@gmail.com');
  expect(jsonLd.image).toBe('https://code5717.github.io/imgs/pfp-1040.webp');
  expect(jsonLd.alumniOf).toMatchObject({
    '@type': 'CollegeOrUniversity',
    name: 'King Fahd University of Petroleum and Minerals'
  });
  expect(jsonLd.sameAs).toEqual(['https://github.com/code5717', 'https://linkedin.com/in/code5717']);

  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  const sitemapBody = await sitemap.text();
  expect(sitemapBody).toMatch(/<lastmod>2026-09-10<\/lastmod>/);
  expect(sitemapBody).toContain('https://code5717.github.io/');
  expect(sitemapBody).toContain(`https://code5717.github.io${RESUME_PATH}`);
  expect(sitemapBody).not.toContain('RESUME-ABDUSSAMAD-APRIL-2026.pdf');
  const sitemapFiles = [...sitemapBody.matchAll(/<loc>(.*?)<\/loc>/g)]
    .map(match => new URL(match[1]).pathname)
    .filter(pathname => /\.[a-z0-9]+$/i.test(pathname));
  expect(sitemapFiles).toEqual([RESUME_PATH]);
  for (const pathname of sitemapFiles) {
    expect(existsSync(`public${pathname}`), pathname).toBe(true);
    expect((await request.get(pathname)).ok(), pathname).toBe(true);
  }

  const robots = await request.get('/robots.txt');
  expect(robots.ok()).toBe(true);
  const robotsBody = await robots.text();
  expect(robotsBody).toMatch(/Sitemap:\s*https:\/\/code5717\.github\.io\/sitemap\.xml/);
  expect(robotsBody).toMatch(/User-agent: GPTBot\s*Disallow: \//);
});

test('skip link focuses main without adding a history hash', async ({ page }) => {
  await page.goto('/');
  const skip = page.locator('.skip-link');
  await skip.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
  expect(new URL(page.url()).hash).toBe('');
});

test('copy writes the actual address with browser clipboard permission', async ({ context, page }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await page.getByRole('button', { name: 'Copy email', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Copied', exact: true })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('abdussamadf2017@gmail.com');
});
