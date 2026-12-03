import { defineConfig } from "vite";
import { resolve } from "node:path";
import { products } from "./src/data/products.js";
import { renderPage } from "./src/main.js";

const canonicalOrigin = "https://www.marketlinkdistributioninc.com";

function structuredData(page) {
  const graph = [
    {
      "@type": "Organization",
      "@id": `${canonicalOrigin}/#organization`,
      name: "Marketlink Distribution Inc.",
      url: `${canonicalOrigin}/`,
      logo: `${canonicalOrigin}/assets/brand/mklinkname.png`,
    },
    {
      "@type": "WebSite",
      "@id": `${canonicalOrigin}/#website`,
      name: "Marketlink Distribution Inc.",
      url: `${canonicalOrigin}/`,
      publisher: { "@id": `${canonicalOrigin}/#organization` },
    },
  ];

  if (page === "products") {
    graph.push(
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalOrigin}/products/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${canonicalOrigin}/` },
          { "@type": "ListItem", position: 2, name: "Products", item: `${canonicalOrigin}/products/` },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${canonicalOrigin}/products/#catalog`,
        name: "Marketlink product catalog",
        numberOfItems: products.length,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        itemListElement: products.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${product.brand} ${product.name}`,
        })),
      },
    );
  }

  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}

export default defineConfig({
  plugins: [
    {
      name: "marketlink-static-html",
      transformIndexHtml: {
        order: "pre",
        handler(html, context) {
          const page = context.filename.includes(`${resolve(import.meta.dirname, "products")}/`) ? "products" : "home";
          return {
            html: html.replace('<div id="app"></div>', `<div id="app" data-static-rendered="true">${renderPage(page)}</div>`),
            tags: [
              {
                tag: "script",
                attrs: { type: "application/ld+json" },
                children: structuredData(page),
                injectTo: "head",
              },
            ],
          };
        },
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, "index.html"),
        products: resolve(import.meta.dirname, "products/index.html"),
      },
    },
  },
});
