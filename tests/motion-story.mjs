import { chromium } from "playwright";

const baseUrl = process.env.SITE_URL || "http://127.0.0.1:5173";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const failures = [];
const report = [];

function check(condition, message) {
  report.push({ check: message, passed: Boolean(condition) });
  if (!condition) failures.push(message);
}

function watchErrors(page) {
  const errors = [];
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

const desktop = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
let page = await desktop.newPage();
let errors = watchErrors(page);
await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
await page.locator('[data-product-story][data-story-enhanced="true"]').waitFor();
check(await page.locator("[data-story-step]").count() === 5, "desktop story: five semantic product steps render");
check(await page.locator("[data-story-product]").count() === 5, "desktop story: five stage products render");
check(await page.locator("[data-story-stage]").evaluate((stage) => getComputedStyle(stage).position === "sticky"), "desktop story: native sticky stage is active");

await page.locator('[data-story-step="goody"]').scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
check(await page.locator("[data-story-number]").innerText() === "03", "desktop story: scroll progress reaches the third product");
check(Number(await page.locator('[data-story-product="goody"]').evaluate((element) => getComputedStyle(element).opacity)) > 0.7, "desktop story: third product becomes the visual focus");

await page.locator('[data-story-step="harry"]').scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
check(await page.locator("[data-story-number]").innerText() === "05", "desktop story: scroll progress reaches the final product");
check(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), "desktop story: no horizontal overflow");
check(errors.length === 0, `desktop story: no console errors${errors.length ? ` (${errors.join(" | ")})` : ""}`);

await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent("pagehide")));
check(await page.locator("[data-product-story]").getAttribute("data-story-motion") === null, "desktop story: page lifecycle cleanup runs");
await desktop.close();

const catalog = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
page = await catalog.newPage();
errors = watchErrors(page);
await page.goto(`${baseUrl}/products/`, { waitUntil: "networkidle" });
await page.locator('[data-catalog-grid][data-catalog-motion="complete"]').waitFor();
const chocolateFilter = page.locator('[data-filter="Chocolates"]');
await chocolateFilter.focus();
await chocolateFilter.press("Enter");
await page.locator('[data-catalog-grid][data-catalog-motion="complete"]').waitFor();
check(await chocolateFilter.evaluate((element) => element === document.activeElement), "catalog transition: filter retains keyboard focus");
check(await page.locator("[data-results-count]").innerText() === "13 products", "catalog transition: filtering accuracy is preserved");
check(await page.locator(".catalog-grid [data-product-card]").count() === 13, "catalog transition: all filtered cards remain available");
await page.locator(".catalog-grid .product-image-wrap").first().focus();
await page.waitForTimeout(220);
check((await page.locator(".catalog-grid .product-card").first().evaluate((card) => getComputedStyle(card).transform)) !== "none", "catalog cards: keyboard focus receives depth feedback");
check(errors.length === 0, `catalog transition: no console errors${errors.length ? ` (${errors.join(" | ")})` : ""}`);
await catalog.close();

const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
page = await mobile.newPage();
errors = watchErrors(page);
const mobileStoryRequests = [];
page.on("request", (request) => { if (request.url().includes("/src/motion/story.js") || /story-[^/]+\.js/.test(request.url())) mobileStoryRequests.push(request.url()); });
await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
check(await page.locator("[data-product-story]").getAttribute("data-story-enhanced") === null, "mobile story: desktop enhancement is not initialized");
check(mobileStoryRequests.length === 0, "mobile story: ScrollTrigger story chunk is not requested");
check(await page.locator(".story-step-image img").count() === 5, "mobile story: all five product images remain in normal flow");
check(await page.locator(".story-step-image img").evaluateAll((images) => images.every((image) => getComputedStyle(image).display !== "none")), "mobile story: all product images are visible without hover");
check(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), "mobile story: no horizontal overflow");

await page.goto(`${baseUrl}/products/`, { waitUntil: "networkidle" });
await page.locator('[data-filter="Chocolates"]').tap();
check(await page.locator("[data-results-count]").innerText() === "13 products", "mobile catalog: touch filtering remains functional");
await page.locator(".catalog-grid [data-open-product]").first().tap();
check(await page.locator("[data-product-dialog]").evaluate((dialog) => dialog.open), "mobile catalog: touch opens product details");
check(errors.length === 0, `mobile interactions: no console errors${errors.length ? ` (${errors.join(" | ")})` : ""}`);
await mobile.close();

const reduced = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
page = await reduced.newPage();
const reducedMotionRequests = [];
page.on("request", (request) => { if (request.url().includes("/src/motion/") || /(?:motion|story|catalog)-[^/]+\.js/.test(request.url())) reducedMotionRequests.push(request.url()); });
await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
check(reducedMotionRequests.length === 0, "reduced motion: no motion modules are requested");
check(await page.locator(".story-step-image img").count() === 5, "reduced motion: every story product remains available");
check(await page.locator("[data-product-story]").getAttribute("data-story-enhanced") === null, "reduced motion: no scrubbed story enhancement is active");
await reduced.close();

const fallback = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
page = await fallback.newPage();
await page.route("**/src/motion/story.js", (route) => route.abort());
await page.route("**/assets/story-*.js", (route) => route.abort());
await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
check(await page.locator("[data-story-step]").count() === 5, "story failure: all product copy remains present");
check(await page.locator(".story-step-image img").evaluateAll((images) => images.every((image) => getComputedStyle(image).display !== "none")), "story failure: static product images remain visible");
await fallback.close();

for (const width of [320, 768, 1024]) {
  const responsive = await browser.newContext({ viewport: { width, height: width === 320 ? 720 : 900 } });
  page = await responsive.newPage();
  errors = watchErrors(page);
  await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  check(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), `${width}px layout: no horizontal overflow`);
  check(await page.locator("[data-story-step]").count() === 5, `${width}px layout: all story products remain available`);
  const enhanced = await page.locator("[data-product-story]").getAttribute("data-story-enhanced");
  check(width >= 861 ? enhanced === "true" : enhanced === null, `${width}px layout: correct desktop or normal-flow story mode`);
  check(errors.length === 0, `${width}px layout: no console errors${errors.length ? ` (${errors.join(" | ")})` : ""}`);
  await responsive.close();
}

await browser.close();

for (const item of report) console.log(`${item.passed ? "PASS" : "FAIL"}  ${item.check}`);
if (failures.length) {
  console.error(`\n${failures.length} product-story check(s) failed.`);
  process.exit(1);
}
console.log(`\nAll ${report.length} product-story checks passed.`);
