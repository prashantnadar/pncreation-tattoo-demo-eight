import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createElement, StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { createServer } from "vite";

const pages = [
  "",
  "about",
  "services",
  "gallery",
];
const vite = await createServer({ server: { middlewareMode: true }, appType: "custom" });

try {
  const [{ App }, { pageSeo }] = await Promise.all([
    vite.ssrLoadModule("/src/App.tsx"),
    vite.ssrLoadModule("/src/data/site.ts"),
  ]);
  const template = await readFile(resolve("dist/index.html"), "utf8");

  for (const route of pages) {
    const output = route ? resolve("dist", route, "index.html") : resolve("dist/index.html");
    const page = route || "home";
    const { title, description, image } = pageSeo[page];
    const location = route ? `/${route}/` : "/";
    const markup = renderToString(
      createElement(
        StrictMode,
        null,
        createElement(StaticRouter, { location }, createElement(App)),
      ),
    );
    const prerendered = template
      .replace("<title>Scarvve | Tattoo Studio</title>", `<title>${title}</title>`)
      .replace(
        /<meta name="description" content="[^"]*" \/>/,
        `<meta name="description" content="${description}" />`,
      )
      .replace(
        /<meta property="og:title" content="[^"]*" \/>/,
        `<meta property="og:title" content="${title}" />`,
      )
      .replace(
        /<meta property="og:description" content="[^"]*" \/>/,
        `<meta property="og:description" content="${description}" />`,
      )
      .replace(
        /<meta property="og:image" content="[^"]*" \/>/,
        `<meta property="og:image" content="${image}" />`,
      )
      .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);

    if (!prerendered.includes(`<title>${title}</title>`) || !prerendered.includes(`id="root">${markup}`)) {
      throw new Error(`Failed to prerender the ${page} page`);
    }

    await mkdir(resolve("dist", route), { recursive: true });
    await writeFile(output, prerendered);
  }
} finally {
  await vite.close();
}
