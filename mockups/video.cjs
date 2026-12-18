const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const { chromium } = require("playwright");
const { render, fps } = require("./render-acme.cjs");

const journey = { length: 15.4, samples: [1, 4, 7, 10, 12, 15] };
const films = {
  wide: { ...journey, w: 540, h: 366, density: 4 },
  phone: { ...journey, w: 350, h: 362, density: 3 },
  chat: {
    w: 480,
    h: 480,
    density: 2,
    length: 23,
    install: require("./render-chat.cjs"),
    samples: [2.7, 5.4, 7.5, 10, 13, 15, 17, 19, 22],
  },
};
const output = "mockups/.video-review";
const assets = "mockups/acme";
const files = [".mp4", "-opening.png", ".png"];

function check(base, film) {
  const { w, h, density, length } = film;
  for (const suffix of files) {
    const file = base + suffix;
    const { streams } = JSON.parse(
      execFileSync("ffprobe", [
        "-v",
        "error",
        "-show_streams",
        "-of",
        "json",
        file,
      ]),
    );
    assert.equal(streams.length, 1, file + " must have one video stream only");
    const [s] = streams;
    assert.equal(s.width, w * density, file + " width");
    assert.equal(s.height, h * density, file + " height");
    assert.equal(s.codec_name, suffix === ".mp4" ? "h264" : "png", file);
    if (suffix === ".mp4") {
      assert.equal(s.pix_fmt, "yuv420p", file);
      assert.equal(s.avg_frame_rate, fps + "/1", file);
      assert.equal(Number(s.nb_frames), Math.round(length * fps), file);
      assert.ok(
        Math.abs(Number(s.duration) - length) < 1 / fps,
        file + " duration",
      );
    }
    execFileSync("ffmpeg", [
      "-v",
      "error",
      "-xerror",
      "-i",
      file,
      "-f",
      "null",
      "-",
    ]);
  }
  console.log("Verified", base, length + "s", w * density + "×" + h * density);
}

function sheet(base, film) {
  const frames = film.samples
    .map((t) => "eq(n," + Math.round(t * fps) + ")")
    .join("+");
  const filter = `select='${frames}',scale=360:-2,tile=3x${film.samples.length / 3}:padding=4:color=gray`;
  const file = base + "-review.jpg";
  execFileSync("ffmpeg", [
    "-v",
    "error",
    "-y",
    "-i",
    base + ".mp4",
    "-vf",
    filter,
    "-frames:v",
    "1",
    "-q:v",
    "2",
    file,
  ]);
  console.log("Review", file);
}

async function main() {
  const [mode, ...args] = process.argv.slice(2);
  const write = args.includes("--write");
  const target = args.filter((arg) => arg !== "--write");
  if (
    !["render", "check"].includes(mode) ||
    target.length > 1 ||
    (write && mode !== "render")
  )
    throw Error(
      "Usage: npm run video:render -- [all|journey|chat|wide|phone] [--write] or npm run video:check",
    );
  const [name = "all"] = target;
  const names =
    name === "all"
      ? Object.keys(films)
      : name === "journey"
        ? ["wide", "phone"]
        : [name];
  if (!Object.hasOwn(films, names[0])) throw Error("Unknown video: " + name);
  if (mode === "check") {
    for (const key of names) check(assets + "/" + key, films[key]);
    return;
  }
  fs.mkdirSync(output, { recursive: true });
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const key of names) {
      const base = output + "/" + key;
      console.log("Rendering", key);
      await render(browser, base, films[key]);
      check(base, films[key]);
      sheet(base, films[key]);
    }
  } finally {
    await browser.close();
  }
  if (write) {
    for (const key of names)
      for (const suffix of files)
        fs.copyFileSync(
          output + "/" + key + suffix,
          assets + "/" + key + suffix,
        );
    console.log("Updated", assets);
  }
}
main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
