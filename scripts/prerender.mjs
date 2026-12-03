// Writes a static HTML file for every route so search engines get the page text without running JS.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle). See "build" in package.json.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");

const { render, ROUTES, canonicalFor } = await import(pathToFileURL(ssrEntry).href);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const replaceOrFail = (html, pattern, replacement, what) => {
  if (!pattern.test(html)) throw new Error(`prerender: ${what} not found in index.html`);
  return html.replace(pattern, replacement);
};

for (const route of ROUTES) {
  const appHtml = render(route.path);
  const canonical = canonicalFor(route.path);
  let html = template;
  html = replaceOrFail(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(route.title)}</title>`, "<title>");
  html = replaceOrFail(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(route.description)}" />`, "description");
  html = replaceOrFail(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`, "canonical");
  html = replaceOrFail(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${esc(route.title)}" />`, "og:title");
  html = replaceOrFail(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${esc(route.description)}" />`, "og:description");
  html = replaceOrFail(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`, "og:url");
  html = replaceOrFail(html, /<div id="root"><\/div>/, () => `<div id="root">${appHtml}</div>`, "#root");

  const outFile = route.path === "/" ? path.join(dist, "index.html") : path.join(dist, route.path.slice(1), "index.html");
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html);
  console.log(`prerendered ${route.path} -> ${path.relative(root, outFile)} (${appHtml.length} chars)`);
}

fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
