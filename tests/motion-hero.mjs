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

await browser.close();

for (const item of report) console.log(`${item.passed ? "PASS" : "FAIL"}  ${item.check}`);
if (failures.length) {
  console.error(`\n${failures.length} motion check(s) failed.`);
  process.exit(1);
}
console.log(`\nAll ${report.length} motion checks passed.`);
