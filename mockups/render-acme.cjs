// Canvas scene and shared encoder for the landing page demos.
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const fs = require("node:fs");
const fps = 30;
async function setup({ w, h, density, chat }) {
  await document.fonts.load("500 18px Geist");
  await document.fonts.load("400 18px Geist");
  const canvas = document.createElement("canvas");
  // Match the expanded film at 2x desktop and 3x phone pixel density.
  canvas.width = w * density;
  canvas.height = h * density;
  const c = canvas.getContext("2d"),
    phone = w < 400;
  c.scale(density, density);
  const white = "#f2f2f2",
    muted = "#bdbdbd",
    line = "#414141",
    blue = "#65b0ff",
    green = "#76deac",
    red = "#ff969e",
    bg = "#141414",
    card = "#252525";
  const clamp = (x) => Math.max(0, Math.min(1, x)),
    ease = (x) => x * x * (3 - 2 * x);
  const font = (size, weight) =>
    (c.font = weight + " " + size + "px Geist, sans-serif");
  function text(
    v,
    x,
    y,
    size = 16,
    color = white,
    weight = 400,
    align = "left",
  ) {
    font(size, weight);
    c.fillStyle = color;
    c.textAlign = align;
    c.fillText(v, x, y);
  }
  function box(x, y, a, b, r, fill, stroke) {
    c.beginPath();
    c.roundRect(x, y, a, b, r);
    c.fillStyle = fill;
    c.fill();
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = 1;
      c.stroke();
    }
  }
  function path(points, color, width = 1.5) {
    c.beginPath();
    points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.stroke();
  }
  function tick(x, y, col = green) {
    path(
      [
        [x - 5, y],
        [x - 1, y + 4],
        [x + 6, y - 4],
      ],
      col,
      2,
    );
  }
  function cross(x, y) {
    path(
      [
        [x - 4, y - 4],
        [x + 4, y + 4],
      ],
      red,
      2,
    );
    path(
      [
        [x - 4, y + 4],
        [x + 4, y - 4],
      ],
      red,
      2,
    );
  }
  window.frame = (seconds) => {
    // Compress idle beats separately from the time spent reading the test.
    // Each pair maps playback seconds to the original animation timeline.
    const cues = [
      [0, 0],
      [1.56, 2.106],
      [1.67, 2.48], // submit as typing finishes
      [3.25, 4.61],
      [3.55, 5.02],
      [3.79, 6.56],
      [3.87, 6.68],
      [5.92, 9.45],
      [6.76, 9.88], // expanded step details
      [8.3, 11.08],
      [8.82, 11.45],
      [9, 11.72],
    ];
    let t = 11.72 + (seconds - 9) * 1.5;
    for (let i = 1; i < cues.length; i++) {
      const [end, to] = cues[i];
      if (seconds > end) continue;
      const [start, from] = cues[i - 1];
      t = from + ((to - from) * (seconds - start)) / (end - start);
      break;
    }
    const inspect =
      ease(clamp((seconds - 5.96) / 0.46)) *
      (1 - ease(clamp((seconds - 9.03) / 0.27)));
    const scroll = inspect * (phone ? 145 : 128);
    const p = (a, b) => ease(clamp((t - a) / (b - a)));
    function layer(alpha, dy, draw) {
      if (alpha <= 0) return;
      c.save();
      c.globalAlpha *= alpha;
      c.translate(0, dy);
      draw();
      c.restore();
    }
    // Ease quickly past the landing point, then settle without a second bounce.
    function spring(at, seconds = 0.37) {
      const v = clamp((t - at) / seconds) - 1;
      return 1 + v * v * (2.72 * v + 1.72);
    }
    function transform(x, y, scale, draw) {
      c.save();
      c.translate(x, y);
      c.scale(scale, scale);
      c.translate(-x, -y);
      draw();
      c.restore();
    }
    function pop(at, x, y, draw, amount = 0.32) {
      const k = spring(at);
      layer(p(at, at + 0.105), 12 * (1 - k), () =>
        transform(x, y, 1 - amount * (1 - k), draw),
      );
    }
    function leave(at, draw) {
      const v = p(at, at + 0.21);
      layer(1 - v, -22 * v, draw);
    }
    function dots(at, until, x, y) {
      leave(until, () =>
        pop(
          at,
          x,
          y,
          () => {
            box(x, y - 15, 60, 31, [15, 15, 15, 4], "#28374b");
            for (let i = 0; i < 3; i++) {
              const up = Math.max(0, Math.sin((t - at) * 12 - i * 1.3));
              box(
                x + 14 + i * 13,
                y - 2 - up * 4,
                6,
                6,
                3,
                up > 0.3 ? "#a8d4ff" : blue,
              );
            }
          },
          0.62,
        ),
      );
    }
    function press(at) {
      return p(at - 0.1, at) * (1 - p(at, at + 0.15));
    }
    if (chat) {
      t = seconds;
      window.drawChat({
        t,
        w,
        h,
        c,
        white,
        muted,
        line,
        blue,
        green,
        red,
        bg,
        card,
        clamp,
        text,
        box,
        path,
        tick,
        cross,
        p,
        layer,
        spring,
        transform,
        pop,
        dots,
        press,
      });
      return canvas.toDataURL("image/png").split(",")[1];
    }
    function gate(label, y, at, until) {
      const width = label === "Run tests" ? 108 : 180;
      const x = w - width - 10;
      leave(until + 0.12, () =>
        pop(
          at,
          x + width / 2,
          y + 18,
          () => {
            text("Your review", 10, y + 24, phone ? 14 : 16, muted, 500);
            const depth = press(until);
            transform(x + width / 2, y + 18, 1 - 0.05 * depth, () => {
              box(x, y, width, 37, 10, depth > 0.45 ? "#78bbff" : "#499ffc");
              text(label, x + width / 2, y + 24, 15, "#071a30", 500, "center");
            });
          },
          0.19,
        ),
      );
    }
    function stage(y, label, at, done) {
      pop(
        at,
        18,
        y,
        () => {
          if (t < done) {
            box(6, y - 12, 24, 24, 12, "#193652");
            c.beginPath();
            c.arc(18, y, 6, t * 6, t * 6 + 4.5);
            c.strokeStyle = blue;
            c.lineWidth = 2;
            c.stroke();
          } else {
            transform(
              18,
              y,
              1 + 0.36 * Math.sin(Math.PI * p(done, done + 0.28)),
              () => {
                box(6, y - 12, 24, 24, 12, "#1c4234");
                tick(18, y);
              },
            );
          }
          text(label, 41, y + 6, phone ? 17 : 19, white, 500);
        },
        0.12,
      );
    }
    function approved(at, y, label) {
      pop(
        at,
        41,
        y,
        () => {
          const width = label === "Accepted by you" ? 148 : 155;
          box(40, y - 13, width, 27, [5, 14, 14, 14], "#19382e");
          tick(56, y);
          text(label, 69, y + 5, 14, green, 500);
        },
        0.48,
      );
    }
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    const send = 2.48,
      accept = 6.68,
      run = 11.5,
      finish = 14.92;
    const prompt = "Evaluate the checkout flow of Acme project";
    // Type in word groups, with a brief breath before the project name.
    const n = Math.min(
      prompt.length,
      Math.floor(
        Math.max(0, t - 0.16 - Math.min(0.15, Math.max(0, t - 1.31))) * 23.5,
      ),
    );
    const move = spring(send + 0.05, 0.53),
      x = 7 + (phone ? 44 : 108) * move,
      y = 104 - 97 * move;
    const top = phone ? 98 : 81;
    leave(finish, () => {
      c.translate(0, -scroll);
      leave(send - 0.015, () =>
        text(
          "What would you like to check?",
          w / 2,
          75,
          phone ? 22 : 27,
          white,
          500,
          "center",
        ),
      );
      const tint = p(send, send + 0.24);
      const bubbleH = 146 - (phone ? 76 : 93) * move;
      box(
        x,
        y,
        w - x - 7,
        bubbleH,
        [18, 18, 18 - 14 * tint, 18],
        "rgb(" +
          [37 - 10 * tint, 37 + 21 * tint, 37 + 57 * tint].join(",") +
          ")",
        tint ? "#315679" : line,
      );
      const lines = phone ? [prompt.slice(0, 30), prompt.slice(30)] : [prompt];
      lines.forEach((line, i) => {
        const s = line.slice(0, Math.max(0, n - i * 30));
        const size = (phone ? 16 : 19) - (phone ? 1 : 2) * move;
        const baseline = y + 34 + i * 22 - (phone ? 6 : 2) * move;
        text(s, x + 15, baseline, size);
        if (n >= 30 * i && (n < 30 * (i + 1) || !phone) && t < 2.24)
          box(
            x + 17 + c.measureText(s).width,
            baseline - size + 1,
            2,
            size,
            1,
            blue,
          );
      });
      layer(1 - p(send, send + 0.085), 0, () => {
        text("Standard", 24, 226, 14, muted);
        path(
          [
            [94, 218],
            [98, 222],
            [102, 218],
          ],
          muted,
        );
        const k = spring(2.075, 0.18);
        transform(
          w - 90,
          220,
          1 + 0.055 * Math.sin(k * Math.PI) - 0.05 * press(send),
          () => {
            box(
              w - 156,
              201,
              135,
              37,
              10,
              n === prompt.length ? blue : "#393939",
            );
            text(
              "Start journey ↑",
              w - 88,
              225,
              15,
              n === prompt.length ? "#081829" : muted,
              500,
              "center",
            );
          },
        );
      });

      path(
        [
          [18, top],
          [18, top + 67 * p(6.97, 7.25) + 67 * p(11.8, 12.1)],
        ],
        line,
      );
      stage(top, "Requirements analysis", 2.94, accept + 0.12);
      dots(3.08, 3.68, 39, top + 40);
      leave(accept + 0.075, () => {
        pop(
          3.77,
          37,
          top + 36,
          () => {
            box(7, top + 27, w - 14, 106, [5, 17, 17, 17], card);
            text("Acceptance criteria", 22, top + 54, 16, white, 500);
            pop(
              3.92,
              22,
              top + 79,
              () =>
                text(
                  "01   Title is “Order confirmed”.",
                  22,
                  top + 84,
                  phone ? 15 : 17,
                  muted,
                ),
              0.13,
            );
            pop(
              4.22,
              22,
              top + 108,
              () =>
                text(
                  "02   Receipt contains “Order #1042”.",
                  22,
                  top + 113,
                  phone ? 15 : 17,
                  blue,
                ),
              0.16,
            );
          },
          0.27,
        );
      });
      gate("Accept requirements", top + 155, 4.61, accept);
      approved(6.99, top + 32, "Accepted by you");
      stage(
        top + 67,
        inspect > 0.55 ? "Review tests" : "Scenario design",
        7.23,
        run + 0.12,
      );
      dots(7.43, 7.98, 40, top + 103);
      leave(8.98, () =>
        pop(
          7.54,
          112,
          top + 103,
          () =>
            text(
              "Designer is writing tests…",
              112,
              top + 108,
              phone ? 14 : 16,
              muted,
            ),
          0.1,
        ),
      );
      const lift = p(9.06, 9.38) * 31;
      function test(at, dy, num, label) {
        const yy = top + dy - lift;
        leave(run + 0.1, () =>
          pop(
            at,
            14,
            yy + 18,
            () => {
              font(phone ? 15 : 17, 400);
              const active = num === "02" ? inspect : 0;
              const base = c.measureText(label).width + 93;
              const width = base + active * (w - 14 - base);
              const radius = 19 - active * 6;
              box(
                7,
                yy,
                width,
                39 + active * 151,
                [5, radius, radius, radius],
                card,
                active > 0.55 ? "#416890" : null,
              );
              box(15, yy + 6, 30, 27, 13, "#223f62");
              text(num, 30, yy + 24, 13, "#bcdcff", 500, "center");
              text(label, 55, yy + 25, phone ? 15 : 17);
              const cx = width - 12;
              c.save();
              c.translate(cx, yy + 20);
              c.rotate((active * Math.PI) / 2);
              path(
                [
                  [-3, -5],
                  [2, 0],
                  [-3, 5],
                ],
                active ? blue : muted,
              );
              c.restore();
              if (active > 0) {
                layer(p(9.61, 9.74), 0, () => {
                  const col = phone ? 173 : 270;
                  path(
                    [
                      [19, yy + 44],
                      [w - 19, yy + 44],
                    ],
                    line,
                  );
                  text("Step", 21, yy + 69, 14, muted, 500);
                  text("Expected outcome", col, yy + 69, 14, muted, 500);
                  text("Open checkout", 21, yy + 96, phone ? 15 : 17);
                  text("confirmation", 21, yy + 116, phone ? 15 : 17);
                  text("Receipt is visible", col, yy + 96, phone ? 15 : 17);
                  path(
                    [
                      [20, yy + 130],
                      [w - 20, yy + 130],
                    ],
                    line,
                  );
                  layer(p(9.76, 9.88), 0, () => {
                    text("Read order ID", 21, yy + 161, phone ? 15 : 17);
                    text(
                      "Order #1042",
                      col,
                      yy + 161,
                      phone ? 16 : 18,
                      blue,
                      500,
                    );
                  });
                });
              }
            },
            0.38,
          ),
        );
      }
      test(8.07, 123, "01", "Check the confirmation title");
      test(8.63, 169, "02", "Verify receipt #1042");
      gate("Run tests", top + 193 + 156 * inspect, 11.08, run);
      approved(11.84, top + 99, "Reviewed by you");
      stage(top + 134, "Run tests", 12.06, 14.68);
      pop(
        12.26,
        39,
        top + 163,
        () => {
          text(
            t < 13.09
              ? "Preparing browser steps…"
              : t < 13.86
                ? "Checking page title…"
                : t < 14.65
                  ? "Checking receipt…"
                  : "2 tests completed",
            39,
            top + 170,
            16,
            muted,
          );
          box(39, top + 188, w - 53, 4, 2, line);
          const progress =
            0.26 * p(12.26, 12.94) +
            0.34 * p(13.05, 13.63) +
            0.4 * p(13.86, 14.66);
          box(39, top + 188, (w - 53) * progress, 4, 2, blue);
        },
        0.11,
      );
    });
    pop(
      15.13,
      12,
      40,
      () => {
        text("Checkout report", 9, 42, phone ? 25 : 29, white, 500);
        text("ACME", w - 10, 41, 14, muted, 500, "right");
        box(6, 101, w - 12, 1, 1, line);
      },
      0.16,
    );
    function badge(at, x, y, pass, label, width) {
      pop(
        at,
        x + width / 2,
        y,
        () => {
          box(x, y - 14, width, 28, 14, pass ? "#19382e" : "#48252b");
          pass ? tick(x + 16, y) : cross(x + 16, y);
          text(label, x + 30, y + 5, 14, pass ? green : red, 500);
        },
        0.68,
      );
    }
    pop(
      15.39,
      10,
      140,
      () => {
        text("Confirmation title", 10, 142, phone ? 16 : 18, white, 500);
        text("Order confirmed", 10, 169, 15, muted);
        box(6, 193, w - 12, 1, 0, line);
      },
      0.11,
    );
    badge(15.57, w - 100, 136, true, "Passed", 90);
    pop(
      15.95,
      10,
      225,
      () => {
        text("Order number", 10, 231, phone ? 16 : 18, white, 500);
        text("Expected", 10, 269, 16, muted);
        text("Order #1042", w - 14, 269, 17, white, 500, "right");
      },
      0.1,
    );
    pop(
      16.18,
      w - 15,
      298,
      () => {
        text("Observed", 10, 304, 16, muted);
        text("Order #1047", w - 14, 304, 17, red, 500, "right");
      },
      0.09,
    );
    badge(16.42, w - 97, 225, false, "Failed", 87);
    pop(
      16.63,
      9,
      70,
      () => text("2 tests   /   1 passed   /   1 failed", 10, 75, 16, muted),
      0.12,
    );
    return canvas.toDataURL("image/png").split(",")[1];
  };
}
async function render(browser, dest, { w, h, density, install, length }) {
  const page = await browser.newPage();
  const fonts = [400, 500].map((weight) => {
    const data = fs.readFileSync(
      `node_modules/@fontsource/geist-sans/files/geist-sans-latin-${weight}-normal.woff2`,
    );
    return `@font-face{font-family:Geist;font-weight:${weight};src:url(data:font/woff2;base64,${data.toString("base64")})}`;
  });
  await page.setContent(`<style>${fonts.join("")}</style>`);
  if (install) await page.evaluate(install);
  await page.evaluate(setup, { w, h, density, chat: Boolean(install) });
  const get = async (t) =>
    Buffer.from(await page.evaluate((t) => window.frame(t), t), "base64");
  fs.writeFileSync(dest + "-opening.png", await get(0));
  fs.writeFileSync(dest + ".png", await get(length));
  const ff = spawn(
    "ffmpeg",
    [
      "-loglevel",
      "error",
      "-y",
      "-framerate",
      String(fps),
      "-f",
      "image2pipe",
      "-i",
      "-",
      "-an",
      "-c:v",
      "libx264",
      "-crf",
      "14",
      "-preset",
      "fast",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      dest + ".mp4",
    ],
    { stdio: ["pipe", "inherit", "inherit"] },
  );
  const exit = once(ff, "close");
  for (let i = 0; i < length * fps; i++) {
    const buf = await get(i / fps);
    if (!ff.stdin.write(buf)) await once(ff.stdin, "drain");
  }
  ff.stdin.end();
  if ((await exit)[0]) throw Error("encode failed");
  await page.close();
}
module.exports = { render, fps };
