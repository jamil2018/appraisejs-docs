const figure = document.querySelector("#insight figure");
if (figure?.animate && window.ResizeObserver && window.IntersectionObserver)
  setup(figure);

function setup(figure) {
  const board = figure.querySelector(".circuit");
  const button = figure.querySelector("button");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const cards = [...board.querySelectorAll(".event")];
  const rows = [...board.querySelectorAll(".memory div")];
  const packets = board.querySelectorAll(".packet");
  const routes = board.querySelectorAll(".mind .pulse");
  const reads = board.querySelectorAll(".reads path");
  const agent = board.querySelector(".agent");
  let animations = [],
    state = "Play",
    inView = false,
    auto = true;

  function label(next) {
    state = next;
    button.textContent = next;
    button.setAttribute("aria-label", next + " Project Knowledge animation");
  }

  // Keep the return paths outside the text, even when a record wraps.
  function layout() {
    const rect = board.getBoundingClientRect();
    const icon = agent.querySelector("circle").getBoundingClientRect();
    const x = icon.right - rect.left,
      y = icon.top - rect.top + icon.height / 2;
    const bend =
      board.querySelector(".memory").getBoundingClientRect().top - rect.top;
    rows.forEach((row, i) => {
      const box = row.getBoundingClientRect();
      const edge = box.right - rect.left;
      reads[i].setAttribute(
        "d",
        `M${edge} ${box.top - rect.top + box.height / 2} h7 V${bend} H${x + 4} V${y} H${x - 5}`,
      );
      // A responsive SVG and the HTML callout share a coordinate system here.
      const path = routes[i];
      const matrix = path.getScreenCTM();
      const points = Array.from({ length: 21 }, (_, n) => {
        const pt = path
          .getPointAtLength((path.getTotalLength() * n) / 20)
          .matrixTransform(matrix);
        return [pt.x - rect.left, pt.y - rect.top].join(" ");
      });
      const packet = packets[i];
      packet.style.offsetPath = 'path("M' + points.join(" L") + '")';
      packet.style.offsetAnchor = i ? "0% 0%" : "0% 100%";
      packet.style.offsetRotate = "0deg";
    });
  }
  const resize = new ResizeObserver(layout);
  [board, ...rows].forEach((el) => resize.observe(el));

  function reset() {
    animations.forEach((animation) => animation.cancel());
    animations = [];
    figure.classList.toggle("waiting", auto && !motion.matches);
    button.hidden = motion.matches;
    label("Play");
  }
  function start() {
    reset();
    figure.classList.remove("waiting");
    layout();
    function cue(element, delay, duration, frames, fill = "none") {
      const animation = element.animate(frames, {
        delay,
        duration,
        fill,
        easing: "ease-in-out",
      });
      animations.push(animation);
      return animation;
    }
    function reveal(el, at) {
      return cue(
        el,
        at,
        360,
        [
          { opacity: 0, translate: "0 8px" },
          { opacity: 1, translate: "0 0" },
        ],
        "backwards",
      );
    }
    function card(i, at) {
      // On phones the card uses display:contents, so animate its children too.
      const el = cards[i];
      reveal(el, at);
      reveal(el.querySelector("b"), at);
      return reveal(el.querySelector("div"), at + 120);
    }
    function pulse(path, at, duration) {
      cue(path, at, duration, [
        { opacity: 0, strokeDashoffset: "15" },
        { opacity: 1, offset: 0.1 },
        { opacity: 1, offset: 0.9 },
        { opacity: 0, strokeDashoffset: "-100" },
      ]);
    }
    function flash(el, at) {
      cue(el, at, 480, [
        { filter: "none" },
        { filter: "brightness(1.7) drop-shadow(0 0 6px #409bff)" },
        { filter: "none" },
      ]);
    }

    rows.forEach((row, i) => {
      const at = i * 2580;
      card(i, at);
      pulse(routes[i], at + 760, 1370);
      cue(packets[i], at + 760, 1370, [
        { opacity: 0, offsetDistance: "0%", scale: 0.8 },
        { opacity: 1, scale: 1, offset: 0.12 },
        { opacity: 1, scale: 1, offset: 0.64 },
        { opacity: 0, offsetDistance: "100%", scale: 0.1 },
      ]);
      flash(board.querySelector(".mind"), at + 1940);
      reveal(row, at + 2160);
    });
    reveal(agent, 5220);
    pulse(routes[2], 5510, 430);
    rows.forEach((row, i) => {
      const at = 5960 + i * 1200;
      const highlight = {
        backgroundColor: "#163d34",
        borderLeftColor: "#78f1ca",
      };
      cue(row, at, 1110, [
        {},
        { ...highlight, offset: 0.15 },
        { ...highlight, offset: 0.8 },
        {},
      ]);
      pulse(reads[i], at + 160, 750);
      flash(agent, at + 740);
    });
    pulse(routes[3], 8370, 450);
    card(2, 8745);
    pulse(routes[4], 9810, 450);
    const last = card(3, 10185);
    last.onfinish = () => {
      if (animations.includes(last)) {
        auto = false;
        label("Replay");
      }
    };
    label("Pause");
  }
  function pause() {
    for (const animation of animations)
      if (animation.playState === "running") animation.pause();
    label("Resume");
  }
  function play() {
    if (state !== "Resume") return start();
    for (const animation of animations)
      if (animation.playState === "paused") animation.play();
    label("Pause");
  }
  button.onclick = () => {
    auto = state !== "Pause";
    if (auto) play();
    else pause();
  };
  function sync() {
    if (!inView || document.hidden) {
      if (state === "Pause") pause();
    } else if (auto && !motion.matches && state !== "Pause") play();
  }
  motion.addEventListener("change", () => {
    reset();
    sync();
  });
  reset();
  new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      sync();
    },
    { rootMargin: "0px 0px -25%" },
  ).observe(figure);
  document.addEventListener("visibilitychange", sync);
}
