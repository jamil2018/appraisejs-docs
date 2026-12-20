import { readFile, readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import assert from "node:assert/strict";
import sharp from "sharp";

const directory = "public/docs/media/getting-started/northstar";
const catalog = JSON.parse(
  await readFile(join(directory, "index.json"), "utf8"),
);
const routes = new Map();
const evidence = await readFile("src/components/RunEvidence.astro", "utf8");
const docs = "src/content/docs";
for (const path of await readdir(docs, { recursive: true })) {
  if (!path.endsWith(".mdx")) continue;
  const route = "/" + path.replace(/(\/index)?\.mdx$/, "/");
  const source = (await readFile(join(docs, path), "utf8")).replace(
    "<RunEvidence />",
    () => evidence,
  );
  for (const [, name] of source.matchAll(/<AppScreen\s+name="([^"]+)"/g)) {
    assert(
      Object.hasOwn(catalog.media, name),
      "Unknown media on " + route + ": " + name,
    );
    if (!routes.has(name)) routes.set(name, new Set());
    routes.get(name).add(route);
  }
}
const files = new Set(["index.json"]);
for (const [name, asset] of Object.entries(catalog.media)) {
  for (const key of ["screen", "route", "alt", "caption", "task", "kind"]) {
    assert(asset[key]?.trim(), name + " needs " + key);
  }
  assert(
    asset.tags.includes(asset.task) && asset.tags.includes(asset.kind),
    name + " needs tags",
  );
  assert.deepEqual(
    routes.get(name),
    new Set(asset.usedOn),
    name + " has outdated page tags",
  );
  const video = asset.kind === "video";
  assert.equal(asset.file, name + (video ? ".mp4" : ".webp"));
  files.add(asset.file);
  if (video) {
    assert.equal(asset.poster, name + ".webp");
    assert((await stat(join(directory, asset.file))).size > 0);
    files.add(asset.poster);
  }
  const { width, height, format } = await sharp(
    join(directory, asset.poster ?? asset.file),
  ).metadata();
  assert.deepEqual(
    [width, height, format],
    [asset.width, asset.height, "webp"],
    name,
  );
}
assert.deepEqual(files, new Set(await readdir(directory)));
console.log(
  "Checked " + routes.size + " tagged captures and their page references.",
);
