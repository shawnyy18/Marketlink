import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
import { products } from "../src/data/products.js";

const baseUrl = process.env.SITE_URL || "http://127.0.0.1:4173";
const canonicalOrigin = "https://www.marketlinkdistributioninc.com";
const failures = [];
const report = [];

function check(condition, message) {
  report.push({ check: message, passed: Boolean(condition) });
  if (!condition) failures.push(message);
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function attributeContent(html, tag, attribute, value, contentAttribute = "content") {
  const tagPattern = new RegExp(`<${tag}[^>]*${attribute}=["']${escapeRegExp(value)}["'][^>]*>`, "i");
  const match = html.match(tagPattern)?.[0];
  return match?.match(new RegExp(`${contentAttribute}=(["'])(.*?)\\1`, "i"))?.[2] || "";
}

function title(html) {
  return html.match(/<title>([^<]+)<\/title>/i)?.[1] || "";
}

function canonical(html) {
  return html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["'][^>]*>/i)?.[1] || "";
}

function structuredData(html) {
  return [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
    .map((match) => JSON.parse(match[1]));
}

const routes = [
  {
    path: "/",
    file: "dist/index.html",
    canonical: `${canonicalOrigin}/`,
    title: "Marketlink Distribution Inc. | Wholesale & Retail Product Distribution",
    description: "Marketlink Distribution Inc. supplies a broad selection of snacks, beverages, breads, chocolates, and pantry favorites for retail and wholesale buyers.",
  },
  {
    path: "/products/",
    file: "dist/products/index.html",
    canonical: `${canonicalOrigin}/products/`,
    title: "Product Catalog | Marketlink Distribution Inc.",
    description: "Browse Marketlink Distribution Inc.'s selection of snacks, beverages, cookies, chocolates, breads, and more for retail and wholesale inquiries.",
  },
];

for (const route of routes) {
  const html = await readFile(route.file, "utf8");
  const schemas = structuredData(html);
  const graphTypes = schemas.flatMap((schema) => schema["@graph"] || []).map((node) => node["@type"]);
  check(Buffer.byteLength(html) > 10_000, `${route.path} raw HTML: meaningful response size`);
  check(html.includes('data-static-rendered="true"'), `${route.path} raw HTML: static-render marker exists`);
  check(html.includes("<main"), `${route.path} raw HTML: main landmark exists`);
  check((html.match(/<h1\b/g) || []).length === 1, `${route.path} raw HTML: exactly one H1 exists`);
  check(html.includes('id="primary-navigation"'), `${route.path} raw HTML: primary navigation exists`);
  check(html.includes('href="/products/"'), `${route.path} raw HTML: crawlable product link exists`);
  check(title(html) === route.title, `${route.path} metadata: expected unique title`);
  check(attributeContent(html, "meta", "name", "description") === route.description, `${route.path} metadata: expected unique description`);
  check(canonical(html) === route.canonical, `${route.path} metadata: absolute canonical is correct`);
  check(attributeContent(html, "meta", "property", "og:url") === route.canonical, `${route.path} metadata: Open Graph URL matches canonical`);
  check(attributeContent(html, "meta", "property", "og:image").startsWith(`${canonicalOrigin}/`), `${route.path} metadata: Open Graph image is absolute`);
  check(attributeContent(html, "meta", "name", "twitter:card") === "summary_large_image", `${route.path} metadata: Twitter card exists`);
  check(schemas.length === 1, `${route.path} structured data: one valid JSON-LD graph`);
  check(graphTypes.includes("Organization") && graphTypes.includes("WebSite"), `${route.path} structured data: Organization and WebSite exist`);

  if (route.path === "/products/") {
    check((html.match(/data-product-card/g) || []).length === 24, "/products/ raw HTML: initial product batch is present");
    check(graphTypes.includes("BreadcrumbList") && graphTypes.includes("ItemList"), "/products/ structured data: breadcrumb and catalog ItemList exist");
    const itemList = schemas[0]["@graph"].find((node) => node["@type"] === "ItemList");
    check(itemList?.numberOfItems === products.length && itemList?.itemListElement?.length === products.length, `/products/ structured data: all ${products.length} catalog entries represented`);
  } else {
    check(html.includes('data-product-story'), "/ raw HTML: product story exists without JavaScript");
  }
}

check(new Set(routes.map((route) => route.title)).size === routes.length, "metadata: route titles are unique");
check(new Set(routes.map((route) => route.description)).size === routes.length, "metadata: route descriptions are unique");

const sitemap = await readFile("dist/sitemap.xml", "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
check(sitemapUrls.length === routes.length, "sitemap: contains only intended indexable routes");
check(routes.every((route) => sitemapUrls.includes(route.canonical)), "sitemap: every canonical route is included");
check(sitemapUrls.every((url) => url.startsWith(`${canonicalOrigin}/`) && !url.includes("?")), "sitemap: URLs use canonical host without query states");

const robots = await readFile("dist/robots.txt", "utf8");
check(/User-agent:\s*\*/i.test(robots) && /Allow:\s*\//i.test(robots), "robots: production crawling is allowed");
check(robots.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`), "robots: canonical sitemap is declared");

const vercel = JSON.parse(await readFile("vercel.json", "utf8"));
check(vercel.trailingSlash === true, "routing config: canonical trailing-slash policy is declared");

const browser = await chromium.launch({ channel: "chrome", headless: true });

for (const route of routes) {
  const noJsContext = await browser.newContext({ viewport: { width: 1280, height: 900 }, javaScriptEnabled: false });
  const noJsPage = await noJsContext.newPage();
  const response = await noJsPage.goto(`${baseUrl}${route.path}`, { waitUntil: "domcontentloaded" });
  check(response?.status() === 200, `${route.path} direct request: returns 200`);
  check(await noJsPage.locator("h1").count() === 1, `${route.path} no-JS: H1 remains available`);
  check(await noJsPage.locator("main").innerText().then((text) => text.length > 500), `${route.path} no-JS: meaningful main content remains available`);
  check(await noJsPage.locator("nav a").count() >= 6, `${route.path} no-JS: crawlable navigation remains available`);
  if (route.path === "/products/") check(await noJsPage.locator("[data-product-card]").count() === 24, "/products/ no-JS: initial product batch remains visible");
  await noJsContext.close();

  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto(`${baseUrl}${route.path}`, { waitUntil: "networkidle" });
  check(await page.locator("header.site-header").count() === 1, `${route.path} enhancement: header is not duplicated`);
  check(await page.locator("main").count() === 1, `${route.path} enhancement: main is not duplicated`);
  check(await page.locator("footer.site-footer").count() === 1, `${route.path} enhancement: footer is not duplicated`);
  check(await page.locator("#app").getAttribute("data-static-rendered") === "true", `${route.path} enhancement: static DOM is progressively enhanced in place`);
  check(await page.locator('link[rel="canonical"]').getAttribute("href") === route.canonical, `${route.path} browser DOM: canonical remains correct`);
  await context.close();
}

const navigationContext = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
const navigationPage = await navigationContext.newPage();
await navigationPage.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
await navigationPage.locator('nav a[href="/products/"]').click();
await navigationPage.waitForURL("**/products/");
check(navigationPage.url().endsWith("/products/"), "navigation: crawlable product link reaches canonical route");
await navigationPage.goBack({ waitUntil: "networkidle" });
check(new URL(navigationPage.url()).pathname === "/", "navigation: browser history returns to home");
await navigationContext.close();

check(!vercel.rewrites, "invalid route: deployment config has no soft-404 catch-all rewrite");

await browser.close();

for (const item of report) console.log(`${item.passed ? "PASS" : "FAIL"}  ${item.check}`);
if (failures.length) {
  console.error(`\n${failures.length} SEO check(s) failed.`);
  process.exit(1);
}
console.log(`\nAll ${report.length} SEO checks passed.`);
