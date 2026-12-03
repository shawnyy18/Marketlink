import { chromium } from "playwright";

const baseUrl = process.env.SITE_URL || "http://127.0.0.1:4173";
const browser = await chromium.launch({ channel: "chrome", headless: true });

async function measure(path, viewport) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  await page.addInitScript(() => {
    window.__marketlinkMetrics = { cls: 0, lcp: 0, longTasks: 0 };
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) window.__marketlinkMetrics.cls += entry.value;
      }
    }).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      window.__marketlinkMetrics.lcp = entries.at(-1)?.startTime || 0;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      window.__marketlinkMetrics.longTasks += list.getEntries().length;
    }).observe({ type: "longtask", buffered: true });
  });

  await page.goto(`${baseUrl}${path}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  const result = await page.evaluate(() => {
    const navigation = performance.getEntriesByType("navigation")[0];
    const resources = performance.getEntriesByType("resource");
    return {
      ...window.__marketlinkMetrics,
      domContentLoaded: navigation.domContentLoadedEventEnd,
      load: navigation.loadEventEnd,
      transferBytes: resources.reduce((sum, resource) => sum + (resource.transferSize || 0), 0),
      scriptTransferBytes: resources.filter((resource) => resource.initiatorType === "script").reduce((sum, resource) => sum + (resource.transferSize || 0), 0),
      resourceCount: resources.length,
    };
  });
  await context.close();
  return result;
}

const report = {
  environment: "Local Vite production preview, unthrottled headless Chrome",
  desktopHome: await measure("/", { width: 1440, height: 1000 }),
  mobileHome: await measure("/", { width: 390, height: 844 }),
  desktopCatalog: await measure("/products/", { width: 1440, height: 1000 }),
};

console.log(JSON.stringify(report, null, 2));
await browser.close();
