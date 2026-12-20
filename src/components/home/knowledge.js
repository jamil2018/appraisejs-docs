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
  const mind = board.querySelector(".mind");
  const tracks = board.querySelectorAll(".tracks polyline");
  const routes = board.querySelectorAll(".mind .pulse");
  const reads = board.querySelectorAll(".reads path");
  const agent = board.querySelector(".agent");
  const flights = [];
  const stopsByRoute = [];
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
    // Keep square SVG units and land the four wires on the card centers.
    const { width, height } = mind.getBoundingClientRect();
    if (!width || !height) return;
    const units = (400 * height) / width;
    mind.setAttribute("viewBox", `0 ${110 - units / 2} 400 ${units}`);
    const compact = matchMedia("(max-width:760px)").matches;
    for (const i of [0, 1]) {
      const level = 110 + ((i ? 1 : -1) * units) / 4;
      const input = `0,${level} ${compact ? 26 : 40},${level} 90,110`;
      const output = `${compact ? 349 : 344},110 364,${level} 400,${level}`;
      tracks[i].setAttribute("points", input + " 140,110");
      routes[i].setAttribute("points", input + " 200,110");
      for (const line of [tracks[i + 3], routes[i + 3]])
        line.setAttribute("points", output);
    }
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
      // Project the actual bends into board pixels. The SVG scales uniformly,
      // so equal percentages on both paths stay aligned through each turn.
      const route = routes[i];
      const matrix = route.getScreenCTM();
      const points = Array.from(route.points, (point) => {
        const { x, y } = point.matrixTransform(matrix);
        return [x - rect.left, y - rect.top].join(" ");
      });
      // Stop in the gap between the desktop cards and the brain. Phones
      // have room directly above and below the center of the diagram.
      const stop = compact ? 184 : 67;
      const [a, b, c] = Array.from(route.points);
      const length = Math.hypot(c.x - b.x, c.y - b.y);
      const distance =
        b.x +
        length * Math.min(1, (stop - b.x) / (c.x - b.x)) +
        Math.max(0, stop - c.x);
      stopsByRoute[i] = (100 * distance) / route.getTotalLength();
      flights[i]?.();
      packets[i].style.offsetPath = 'path("M' + points.join(" L") + '")';
    });
  }
  const resize = new ResizeObserver(layout);
  [board, mind, ...rows].forEach((el) => resize.observe(el));

  function reset() {
    animations.forEach((animation) => animation.cancel());
    animations = [];
    flights.length = 0;
    figure.classList.toggle("waiting", auto && !motion.matches);
    button.hidden = motion.matches;
    label("Play");
  }
  function start() {
    reset();
    figure.classList.remove("waiting");
    layout();
    const playbackRate = 1.5;
    function cue(
      element,
      delay,
      duration,
      frames,
      fill = "none",
      easing = "ease-in-out",
    ) {
      const animation = element.animate(frames, {
        delay: delay / playbackRate,
        duration: duration / playbackRate,
        fill,
        easing,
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
    // One set of distances drives both the 15-unit dash and its pointer.
    // Hold the text still at full size before the second leg of each trip.
    function deliver(i, at, hold) {
      const duration = hold + 2400;
      const signal = cue(routes[i], at, duration, [], "none", "linear");
      const message = cue(packets[i], at, duration, [], "none", "linear");
      flights[i] = () => {
        const stop = stopsByRoute[i];
        // Fade at rest so neither message crosses another piece of text.
        const stops = [
          [0, 0, 0, 0],
          [900, stop, 1, 0],
          [1100, stop, 1, 1],
          [1100 + hold, stop, 1, 1],
          [1300 + hold, stop, 1, 0],
          [duration, 100, 0, 0],
        ];
        signal.effect.setKeyframes(
          stops.map(([ms, d, opacity]) => ({
            offset: ms / duration,
            opacity,
            strokeDashoffset: String(7.5 - d),
            easing: "ease-in-out",
          })),
        );
        message.effect.setKeyframes(
          stops.map(([ms, d, , opacity]) => ({
            offset: ms / duration,
            opacity,
            offsetDistance: d + "%",
            easing: "ease-in-out",
          })),
        );
      };
      flights[i]();
      return at + duration;
    }
    function flash(el, at) {
      cue(el, at, 480, [
        { filter: "none" },
        { filter: "brightness(1.7) drop-shadow(0 0 6px #409bff)" },
        { filter: "none" },
      ]);
    }
    let next = 0;
    rows.forEach((row, i) => {
      card(i, next);
      reveal(tracks[i], next + 380);
      const arrival = deliver(i, next + 760, i === 0 ? 2600 : 3400);
      flash(mind, arrival - 190);
      reveal(row, arrival);
      next = arrival + 600;
    });
    reveal(tracks[2], next);
    reveal(agent, next);
    pulse(routes[2], next + 350, 850);
    const readStart = next + 1250;
    const readTime = 1850;
    rows.forEach((row, i) => {
      const at = readStart + i * readTime;
      const highlight = {
        backgroundColor: "#163d34",
        borderLeftColor: "#78f1ca",
      };
      cue(row, at, 1700, [
        {},
        { ...highlight, offset: 0.15 },
        { ...highlight, offset: 0.8 },
        {},
      ]);
      pulse(reads[i], at + 200, 1250);
      flash(agent, at + 1210);
    });
    const reply = readStart + rows.length * readTime;
    function send(index, at) {
      reveal(tracks[index + 1], at);
      pulse(routes[index + 1], at, 900);
      return card(index, at + 800);
    }
    send(2, reply);
    const last = send(3, reply + 3200);
    last.onfinish = () => {
      if (animations.includes(last)) {
        auto = false;
        label("Replay");
      }
    };
    label("Pause");
  }
  let elapsed;
  function pause() {
    elapsed = animations.at(-1).currentTime;
    for (const animation of animations)
      if (animation.playState === "running") animation.pause();
    label("Resume");
  }
  function play() {
    if (state !== "Resume") return start();
    for (const animation of animations)
      if (animation.playState === "paused")
        animation.startTime = document.timeline.currentTime - elapsed;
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
