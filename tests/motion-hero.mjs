import { chromium } from "playwright";

const baseUrl = process.env.SITE_URL || "http://127.0.0.1:5173";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const failures = [];
const report = [];

function check(condition, message) {
  report.push({ check: message, passed: Boolean(condition) });
  if (!condition) failures.push(message);
}

async function renderedState(context, label) {
  const page = await context.newPage();
  const errors = [];
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  return { page, errors, label };
}

const desktop = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
let state = await renderedState(desktop, "desktop");
await state.page.locator('[data-motion-state="complete"]').waitFor({ timeout: 5000 });
check(await state.page.locator("[data-hero-product]").count() === 5, "desktop: five product layers render");
check(await state.page.locator("[data-hero-route]").isVisible(), "desktop: distribution route renders");
check(await state.page.locator(".hero-actions .button").first().isVisible(), "desktop: primary CTA remains visible");
check(await state.page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), "desktop: no horizontal overflow");
check(state.errors.length === 0, `desktop: no console errors${state.errors.length ? ` (${state.errors.join(" | ")})` : ""}`);
await desktop.close();

const mobile = await browser.newContext({ viewport: { width: 390, height: 844 } });
state = await renderedState(mobile, "mobile");
await state.page.locator('[data-motion-state="complete"]').waitFor({ timeout: 5000 });
await state.page.locator(".menu-toggle").click();
await state.page.keyboard.press("Escape");
check(await state.page.locator(".menu-toggle").getAttribute("aria-expanded") === "false", "mobile: Escape closes navigation");
check(await state.page.locator(".menu-toggle").evaluate((element) => element === document.activeElement), "mobile: Escape restores toggle focus");
check(await state.page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), "mobile: no horizontal overflow");
check(state.errors.length === 0, `mobile: no console errors${state.errors.length ? ` (${state.errors.join(" | ")})` : ""}`);
await mobile.close();

const reduced = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
const reducedPage = await reduced.newPage();
const motionScripts = [];
reducedPage.on("request", (request) => {
  if (/motion[^/]*\.js(?:\?|$)/.test(request.url()) || request.url().includes("/src/motion/")) motionScripts.push(request.url());
});
await reducedPage.goto(baseUrl, { waitUntil: "networkidle" });
check(await reducedPage.locator("[data-motion-hero]").getAttribute("data-motion-state") === null, "reduced motion: animation does not initialize");
check(motionScripts.length === 0, "reduced motion: motion JavaScript is not requested");
check(await reducedPage.locator("[data-hero-product]").evaluateAll((items) => items.every((item) => getComputedStyle(item).opacity === "1")), "reduced motion: final product composition stays visible");
await reduced.close();

const fallback = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const fallbackPage = await fallback.newPage();
await fallbackPage.route("**/*motion*.js", (route) => route.abort());
await fallbackPage.route("**/src/motion/**", (route) => route.abort());
await fallbackPage.goto(baseUrl, { waitUntil: "networkidle" });
check(await fallbackPage.locator("h1").isVisible(), "motion failure: hero heading stays visible");
check(await fallbackPage.locator(".hero-actions .button").first().isVisible(), "motion failure: primary CTA stays visible");
check(await fallbackPage.locator("[data-hero-product]").evaluateAll((items) => items.every((item) => getComputedStyle(item).opacity === "1")), "motion failure: final product composition stays visible");
await fallback.close();

for (const width of [320, 390, 768, 1024, 1440]) {
  const responsive = await browser.newContext({ viewport: { width, height: width <= 390 ? 844 : 1000 }, reducedMotion: "reduce" });
  const page = await responsive.newPage();
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  const markerLayout = await page.evaluate(() => {
    const rect = (selector) => {
      const bounds = document.querySelector(selector).getBoundingClientRect();
      return { left: bounds.left, right: bounds.right, top: bounds.top, bottom: bounds.bottom, center: (bounds.left + bounds.right) / 2 };
    };
    const markers = {
      snacks: rect('[data-hero-node="snacks"]'),
      beverages: rect('[data-hero-node="beverages"]'),
      chocolates: rect('[data-hero-node="chocolates"]'),
    };
    const products = {
      snacks: rect('[data-hero-product="snacks"]'),
      drink: rect('[data-hero-product="drink"]'),
      bottle: rect('[data-hero-product="bottle"]'),
      chocolate: rect('[data-hero-product="chocolate"]'),
    };
    const overlaps = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
    return {
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      markerOverlap: overlaps(markers.snacks, markers.beverages) || overlaps(markers.snacks, markers.chocolates) || overlaps(markers.beverages, markers.chocolates),
      snacksAligned: markers.snacks.center >= products.snacks.left && markers.snacks.center <= products.snacks.right && markers.snacks.top <= products.snacks.top + 50 && markers.snacks.bottom <= products.snacks.top + 80,
      beveragesAligned: markers.beverages.center >= products.drink.left && markers.beverages.center <= products.bottle.right && markers.beverages.bottom <= Math.min(products.drink.top, products.bottle.top),
      chocolatesAligned: markers.chocolates.center >= products.chocolate.left && markers.chocolates.center <= products.chocolate.right && markers.chocolates.bottom <= products.chocolate.top + 8,
    };
  });
  check(!markerLayout.overflow, `${width}px markers: no horizontal overflow`);
  check(!markerLayout.markerOverlap, `${width}px markers: labels do not overlap`);
  check(markerLayout.snacksAligned, `${width}px markers: Snacks aligns with Snapea`);
  check(markerLayout.beveragesAligned, `${width}px markers: Beverages aligns with Koolers and Goody`);
  check(markerLayout.chocolatesAligned, `${width}px markers: Chocolates aligns with Harry`);
  await responsive.close();
}

await browser.close();

for (const item of report) console.log(`${item.passed ? "PASS" : "FAIL"}  ${item.check}`);
if (failures.length) {
  console.error(`\n${failures.length} motion check(s) failed.`);
  process.exit(1);
}
console.log(`\nAll ${report.length} motion checks passed.`);
