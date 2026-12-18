// Use the same drawing, motion and encoding helpers as the Journey film.
function install() {
  const question = "How did the checkout tests go in the latest run?";
  const tests = [
    ["Receipt number", 3.4],
    ["Expired card", 5.8],
    ["Discount code", 2.9],
    ["Tax calculation", 1.7],
    ["Guest checkout", 4.2],
    ["Saved address", 1.3],
    ["Card payment", 3.7],
    ["Order email", 6.1],
    ["Cart totals", 1.1],
    ["Gift card", 2.6],
    ["Express shipping", 3.2],
    ["Billing address", 1.9],
    ["Free delivery", 2.3],
    ["Store pickup", 3.8],
    ["Stock check", 1.6],
    ["Refund policy", 1.2],
    ["Payment retry", 5.3],
    ["Order history", 2.1],
    ["Loyalty points", 1.8],
    ["Invoice download", 4.6],
  ];
  window.drawChat = ({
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
    text: drawText,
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
  }) => {
    const text = (x, y, value, ...style) => drawText(value, x, y, ...style);
    box(0, 0, w, h, 0, bg);
    const send = 2.88;
    const n = Math.min(
      question.length,
      Math.floor(22 * (Math.max(0, t - 0.26) - 0.14 * p(1.37, 1.51))),
    );
    const move = p(send, send + 0.57);
    const reportIn = p(7.45, 8.06);
    const y = 166 + 242 * move;
    const composerH = 140 - 80 * move;
    box(8, y, w - 16, composerH, 18, card, move ? line : "#525252");
    layer(1 - p(send, send + 0.12), 0, () => {
      const typed = question.slice(0, n);
      text(25, y + 36, typed, 18);
      box(27 + c.measureText(typed).width, y + 19, 2, 19, 1, blue);
      text(25, y + 115, "Standard", 14, muted);
      path(
        [
          [96, y + 108],
          [100, y + 112],
          [104, y + 108],
        ],
        muted,
      );
      const ready = n === question.length;
      transform(
        w - 68,
        y + 108,
        1 - 0.08 * press(send) + 0.06 * Math.sin(Math.PI * p(2.55, 2.82)),
        () => {
          box(w - 114, y + 89, 92, 37, 10, ready ? blue : "#393939");
          text(
            w - 68,
            y + 113,
            "Send ↑",
            16,
            ready ? "#081829" : muted,
            500,
            "center",
          );
        },
      );
    });
    layer(p(send + 0.28, send + 0.57), 0, () => {
      text(26, y + 36, "Ask a follow-up…", 17, muted);
      box(w - 56, y + 12, 36, 36, 11, "#393939");
      path(
        [
          [w - 38, y + 38],
          [w - 38, y + 22],
          [w - 45, y + 29],
          [w - 38, y + 22],
          [w - 31, y + 29],
        ],
        muted,
        2,
      );
    });
    // The sent message rises out of the composer while the input docks below.
    const lift = p(send, send + 0.52);
    layer(p(send, send + 0.1) * (1 - reportIn), -110 * reportIn, () => {
      const top = 166 - 133 * lift;
      box(
        8 + 44 * lift,
        top,
        w - 16 - 44 * lift,
        54,
        [18, 18, 4, 18],
        "#1b3a5e",
        "#315679",
      );
      text(24 + 44 * lift, top + 34, question, 18 - lift);
    });
    const stream = (message, at, rate) =>
      message.slice(0, Math.floor(Math.max(0, t - at) * rate));
    layer(1 - reportIn, -110 * reportIn, () => {
      dots(3.32, 3.83, 9, 121);
      pop(
        3.97,
        15,
        120,
        () =>
          text(
            12,
            128,
            stream("Let me check the latest test runs.", 3.97, 32),
            19,
            white,
            500,
          ),
        0.06,
      );
      dots(5.12, 5.69, 10, 167);
    });
    layer(p(5.8, 5.97), -143 * reportIn, () => {
      text(12, 182, stream("20 checkout tests ran.", 5.8, 27), 20, white, 500);
      const pass = stream("16 passed", 6.65, 25);
      text(12, 209, pass, 20, green, 500);
      const x = 12 + c.measureText("16 passed").width;
      text(x, 209, stream(" and ", 7.01, 38), 20, white, 500);
      text(
        x + c.measureText(" and ").width,
        209,
        stream("4 failed.", 7.15, 28),
        20,
        red,
        500,
      );
    });
    if (t < 7.71) return;
    pop(
      7.71,
      w / 2,
      243,
      () => {
        box(8, 85, w - 16, 309, [5, 18, 18, 18], card, line);
        text(24, 116, "Checkout", 21, white, 500);
        text(w - 24, 116, "Latest run", 15, muted, 400, "right");
        const total = p(7.94, 8.92);
        text(24, 154, Math.round(80 * total) + "%", 28, white, 500);
        text(101, 153, "pass rate", 16, muted);
        text(w - 24, 153, "16 passed   /   4 failed", 16, white, 500, "right");
        for (let i = 0; i < 20; i++) {
          const x = 24 + i * 21.8;
          box(x, 170, 18, 12, 3, "#383838");
          const start = 8.01 + i * 0.043;
          if (t > start)
            transform(x + 9, 176, spring(start, 0.27), () =>
              box(x, 170, 18, 12, 3, i < 16 ? green : red),
            );
        }
        // Keep the summary fixed as groups of four timing rows pass through.
        const pages = [0, 1, 2, 3, 4, 0];
        const starts = [8.68, 11.45, 13.55, 15.65, 17.75, 19.85];
        pages.forEach((page, k) => {
          const enter = starts[k],
            leave = starts[k + 1] ?? 99;
          if (t < enter || t > leave + 0.2) return;
          layer(
            p(enter, enter + 0.24) * (1 - p(leave - 0.16, leave + 0.04)),
            0,
            () => {
              text(
                24,
                213,
                page ? "Passed tests" : "Failed tests",
                16,
                page ? green : red,
                500,
              );
              text(
                w - 24,
                213,
                `${page * 4 + 1}–${page * 4 + 4} of 20`,
                15,
                muted,
                400,
                "right",
              );
              tests
                .slice(4 * page, 4 * page + 4)
                .forEach(([name, seconds], i) => {
                  const at = enter + 0.055 * i;
                  const baseline = 247 + i * 36;
                  const color = page ? green : red;
                  layer(p(at, at + 0.21), 10 * (1 - spring(at, 0.4)), () => {
                    if (page) tick(31, baseline - 6);
                    else cross(31, baseline - 6);
                    text(49, baseline, name, 17);
                    box(225, baseline - 10, 157, 7, 4, "#3c3c3c");
                    const width = 157 * (seconds / 6.1) * p(at, at + 0.56);
                    if (width > 0) box(225, baseline - 10, width, 7, 4, color);
                    text(
                      w - 24,
                      baseline,
                      seconds.toFixed(1) + " s",
                      17,
                      white,
                      500,
                      "right",
                    );
                  });
                });
            },
          );
        });
        for (let i = 0; i < 5; i++) {
          const active = pages[starts.filter((s) => s <= t).length - 1] === i;
          box(
            w / 2 - 34 + i * 15,
            374,
            active ? 11 : 6,
            5,
            3,
            active ? blue : "#626262",
          );
        }
      },
      0.055,
    );
  };
}
module.exports = install;
