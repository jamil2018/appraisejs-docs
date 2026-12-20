// From the docs root, run npm run build, then node studies/trace/preview.mjs.
// Only the temporary copy gets the study skin. It reuses the built Pagefind index.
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

const snapshot = mkdtempSync(join(tmpdir(), "appraise-trace-"));
cpSync("dist", snapshot, { recursive: true });
cpSync(new URL("./trace.css", import.meta.url), join(snapshot, "trace.css"));
const link = '<link rel="stylesheet" href="/trace.css">';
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
    port: 4368,
    headers: { "X-Robots-Tag": "noindex" },
  },
});
