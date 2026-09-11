import { test, expect, type Page } from '@playwright/test';

async function openPortfolio(page: Page, width: number, height: number) {
  await page.setViewportSize({ width, height });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('#hero h1')).toBeVisible();
}

async function headerGeometry(page: Page) {
  return page.locator('.topbar').evaluate(header => {
    const items = Array.from(header.querySelectorAll<HTMLElement>(
      '.brand-mark, .desktop-nav a, .topbar__resume, .menu-button'
    )).filter(element => element.getClientRects().length && getComputedStyle(element).visibility !== 'hidden');
    const boxes = items.map(element => {
      // The brand's no-wrap text can overflow its allocated grid/flex box.
      // Measuring the text catches collisions that element boxes alone miss.
      const range = document.createRange();
      range.selectNodeContents(element);
      const rect = element.matches('.brand-mark') ? range.getBoundingClientRect() : element.getBoundingClientRect();
      return { name: element.getAttribute('aria-label') || element.textContent?.trim(),
        left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
    });
    const collisions: string[] = [];
    for (let a = 0; a < boxes.length; a++) {
      for (let b = a + 1; b < boxes.length; b++) {
        const first = boxes[a], second = boxes[b];
        if (Math.min(first.right, second.right) - Math.max(first.left, second.left) > 1 &&
          Math.min(first.bottom, second.bottom) - Math.max(first.top, second.top) > 1) {
          collisions.push(`${first.name} overlaps ${second.name}`);
        }
      }
    }
    return { collisions, outside: boxes.filter(box => box.left < -1 || box.right > innerWidth + 1),
      horizontalOverflow: document.documentElement.scrollWidth > innerWidth + 1 };
  });
}

test('header content fits at narrow and desktop navigation boundaries', async ({ page }) => {
  for (const width of [320, 414, 1180, 1181, 1194, 1280]) {
    await openPortfolio(page, width, 800);
    const geometry = await headerGeometry(page);
    expect(geometry.collisions, `header collisions at ${width}px`).toEqual([]);
    expect(geometry.outside, `header content outside ${width}px viewport`).toEqual([]);
    expect(geometry.horizontalOverflow, `horizontal scrolling at ${width}px`).toBe(false);
  }
});

test('text resized to 200% keeps header and keyboard skip navigation usable', async ({ page }) => {
  for (const viewport of [{ width: 375, height: 812 }, { width: 1280, height: 800 }]) {
    await openPortfolio(page, viewport.width, viewport.height);
    await page.evaluate(() => { document.documentElement.style.fontSize = '32px'; });
    const geometry = await headerGeometry(page);
    expect(geometry.collisions, `200% text at ${viewport.width}px`).toEqual([]);
    expect(geometry.outside, `200% header containment at ${viewport.width}px`).toEqual([]);
    expect(geometry.horizontalOverflow).toBe(false);

    const skip = page.locator('.skip-link');
    const hiddenOutsideViewport = await skip.evaluate(element => {
      const box = element.getBoundingClientRect();
      return box.bottom <= 0 || box.right <= 0 || box.top >= innerHeight || box.left >= innerWidth;
    });
    expect(hiddenOutsideViewport, 'unfocused skip link must not leak into the header').toBe(true);
    await page.keyboard.press('Tab');
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport({ ratio: 1 });
    await page.keyboard.press('Enter');
    await expect(page.locator('#main')).toBeFocused();
  }
});

test('short landscape screens show the identity and primary action without scrolling', async ({ page }) => {
  for (const viewport of [
    { width: 568, height: 320 }, { width: 844, height: 390 }, { width: 932, height: 430 }
  ]) {
    await openPortfolio(page, viewport.width, viewport.height);
    await expect(page.locator('#hero h1'), `identity at ${viewport.width}×${viewport.height}`)
      .toBeInViewport({ ratio: 1 });
    await expect(page.locator('#hero .button--primary'), `primary action at ${viewport.width}×${viewport.height}`)
      .toBeInViewport({ ratio: 1 });
  }
});

test('medium widths retain readable project and experience columns across the old breakpoint', async ({ page }) => {
  for (const width of [768, 900, 901, 1024]) {
    await openPortfolio(page, width, 900);
    const reading = await page.evaluate(() => {
      const measure = (selector: string) => Array.from(document.querySelectorAll<HTMLElement>(selector)).map(element => {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d')!;
        const style = getComputedStyle(element);
        context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        const sample = 'A readable line of project description';
        const averageCharacterWidth = context.measureText(sample).width / sample.length;
        return element.getBoundingClientRect().width / averageCharacterWidth;
      });
      const cards = Array.from(document.querySelectorAll<HTMLElement>('.project-card'));
      const distinctRows = new Set(cards.map(card => Math.round(card.getBoundingClientRect().top)));
      return {
        projectLineCapacity: measure('.project-card__summary'),
        experienceLineCapacity: measure('.timeline__details--open p'),
        projectCount: cards.length, projectRows: distinctRows.size,
        overflow: document.documentElement.scrollWidth > innerWidth + 1
      };
    });
    expect(reading.projectLineCapacity.length).toBeGreaterThan(0);
    expect(reading.experienceLineCapacity.length).toBeGreaterThan(0);
    // Short card copy needs at least a normal phrase per line; long experience
    // descriptions need more room than the old crowded date/sidebar layout.
    expect(Math.min(...reading.projectLineCapacity), `project measure at ${width}px`).toBeGreaterThanOrEqual(30);
    expect(Math.min(...reading.experienceLineCapacity), `experience measure at ${width}px`).toBeGreaterThanOrEqual(45);
    expect(reading.projectRows, `medium viewport should not inflate every preview to a full-width row at ${width}px`)
      .toBeLessThan(reading.projectCount);
    expect(reading.overflow).toBe(false);
  }
});

test('standalone navigation and action targets remain usable by touch', async ({ page }) => {
  for (const width of [375, 900, 1194]) {
    await openPortfolio(page, width, 900);
    const smallTargets = await page.evaluate(() => {
      const selectors = [
        '.menu-button', '.desktop-nav a', '.topbar__resume', '#hero .button',
        '.timeline__side', '.section-copy a', '.contact-bar__email', '.footer__links a'
      ].join(',');
      return Array.from(document.querySelectorAll<HTMLElement>(selectors))
        .filter(element => element.getClientRects().length && getComputedStyle(element).visibility !== 'hidden')
        .map(element => ({ name: element.getAttribute('aria-label') || element.textContent?.trim(),
          width: element.getBoundingClientRect().width, height: element.getBoundingClientRect().height }))
        .filter(box => box.width < 43.9 || box.height < 43.9);
    });
    expect(smallTargets, `standalone touch targets at ${width}px`).toEqual([]);
  }
});

test('contact email remains fully readable at narrow widths and 200% text', async ({ page }) => {
  for (const [width, fontSize] of [[320, 16], [375, 32], [1280, 32]]) {
    await openPortfolio(page, width, 900);
    await page.evaluate(size => { document.documentElement.style.fontSize = `${size}px`; }, fontSize);
    const email = page.locator('.contact-bar__email');
    const bounds = await email.evaluate(element => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return [...range.getClientRects()].map(rect => ({ left: rect.left, right: rect.right }));
    });
    expect(bounds.length).toBeGreaterThan(0);
    for (const rect of bounds) {
      expect(rect.left).toBeGreaterThanOrEqual(0);
      expect(rect.right).toBeLessThanOrEqual(width);
    }
  }
});
