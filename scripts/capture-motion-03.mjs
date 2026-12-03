import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";

const baseUrl = process.env.SITE_URL || "http://127.0.0.1:5173";
const output = process.env.CAPTURE_DIR || "docs/motion-03/screenshots";
await mkdir(output, { recursive: true });

const browser = await chromium.launch({ channel: "chrome", headless: true });

async function captureStory(page, key, name) {
  await page.evaluate((storyKey) => {
    document.documentElement.style.scrollBehavior = "auto";
    const step = document.querySelector(`[data-story-step="${storyKey}"]`);
    const top = step.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top + step.offsetHeight / 2 - window.innerHeight / 2);
  }, key);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: join(output, name), fullPage: false });
}

const desktop = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
let page = await desktop.newPage();
await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
await page.locator('[data-product-story][data-story-enhanced="true"]').waitFor();
await captureStory(page, "snapea", "story-desktop-01-snapea.png");
await captureStory(page, "goody", "story-desktop-03-goody.png");
await captureStory(page, "harry", "story-desktop-05-harry.png");
await page.goto(`${baseUrl}/products/`, { waitUntil: "networkidle" });
await page.locator('[data-filter="Chocolates"]').click();
await page.locator('[data-catalog-grid][data-catalog-motion="complete"]').waitFor();
await page.locator(".catalog-grid .product-image-wrap").first().focus();
await page.screenshot({ path: join(output, "catalog-desktop-filtered.png"), fullPage: false });
await desktop.close();

const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true });
page = await mobile.newPage();
await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
await page.locator('[data-story-step="snapea"]').scrollIntoViewIfNeeded();
await page.locator('[data-story-step="snapea"] img').evaluate((image) => image.complete || new Promise((resolve) => image.addEventListener("load", resolve, { once: true })));
await page.waitForTimeout(200);
await page.screenshot({ path: join(output, "story-mobile-01-snapea.png"), fullPage: false });
await page.locator('[data-story-step="harry"]').scrollIntoViewIfNeeded();
await page.locator('[data-story-step="harry"] img').evaluate((image) => image.complete || new Promise((resolve) => image.addEventListener("load", resolve, { once: true })));
await page.waitForTimeout(200);
await page.screenshot({ path: join(output, "story-mobile-05-harry.png"), fullPage: false });
await mobile.close();

const reduced = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
page = await reduced.newPage();
await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
await page.locator('[data-story-step="snapea"]').scrollIntoViewIfNeeded();
await page.screenshot({ path: join(output, "story-reduced-motion.png"), fullPage: false });
await reduced.close();

await browser.close();
