// From the docs root, run npm run build, then node studies/trace/preview.mjs.
// Only the temporary copy gets the study skin. It reuses the built Pagefind index.
// Add --manual to preview the second study on port 4372.
import { preview } from "astro";
import {
  cpSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const manual = process.argv.includes("--manual");
const snapshot = mkdtempSync(join(tmpdir(), "appraise-trace-"));
cpSync("dist", snapshot, { recursive: true });
cpSync(new URL("./trace.css", import.meta.url), join(snapshot, "trace.css"));
const sheets = ["trace"];
if (manual) {
  // Reuse the actual chapter glyphs in the cover, keeping the checkmark for Get started.
  const overview = readFileSync(
    join(snapshot, "getting-started/overview/index.html"),
    "utf8",
  );
  const plate = readFileSync(new URL("layers.svg", import.meta.url), "utf8");
  let css = readFileSync(new URL("manual.css", import.meta.url), "utf8");
  writeFileSync(join(snapshot, "layers.svg"), plate);
  const icons =
    /<details class="doc-chapter"[^>]*><summary><svg [^>]+class="lucide lucide-([a-z-]+)[^"]*"[^>]*>(.*?)<\/svg>/gs;
  for (const [index, [, name, glyph]] of [
    ...overview.matchAll(icons),
  ].entries()) {
    if (name === "compass") continue;
    const face = `<g transform="translate(0 -71) scale(4.45 2.5) translate(-12 -12)"
      stroke="#0a55bf" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${glyph}</g>`;
    const variant = plate.replace(/<g id="face".*?<\/g>/s, face);
    writeFileSync(join(snapshot, "chapter-" + name + ".svg"), variant);
    css += `
:root:has(.top-level > li:nth-child(${index + 1}) [aria-current="page"]) { --plate: url(/chapter-${name}.svg); }`;
  }
  writeFileSync(join(snapshot, "manual.css"), css);
  sheets.push("manual");
}
const link = sheets
  .map((name) => `<link rel="stylesheet" href="/${name}.css">`)
  .join("");
for (const path of readdirSync(snapshot, { recursive: true })) {
  if (!path.endsWith("/index.html")) continue;
  const file = join(snapshot, path);
  const html = readFileSync(file, "utf8");
  if (html.includes("<main data-pagefind-body")) {
    writeFileSync(file, html.replace("</head>", link + "</head>"));
  }
}
console.log("Study snapshot", snapshot);
await preview({
  configFile: false,
  outDir: snapshot,
  server: {
    host: "127.0.0.1",
    port: manual ? 4372 : 4368,
    headers: { "X-Robots-Tag": "noindex" },
  },
});
