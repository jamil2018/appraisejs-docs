const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const particles = document.querySelector(".close button");
particles.hidden = false;
particles.onclick = () => {
  const paused = particles.parentElement.classList.toggle("paused");
  particles.textContent = paused ? "▶" : "Ⅱ";
  particles.setAttribute(
    "aria-label",
    paused ? "Resume particles" : "Pause particles",
  );
};

const reveal = new IntersectionObserver(
  (entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        entry.target.classList.add("demo-entering");
        reveal.unobserve(entry.target);
      }
  },
  { rootMargin: "0px 0px -18%" },
);
document
  .querySelectorAll(
    ".product-intro h2,.spread p,.review-film p,.providers svg,.close,.signature",
  )
  .forEach((el) => reveal.observe(el));

// A visitor's pause takes precedence over automatic playback on scroll.
for (const demo of document.querySelectorAll(".intro figure,[data-sequence]")) {
  const button = demo.querySelector("button");
  const video = demo.querySelector("video");
  const poster = video?.poster;
  const frames = [...demo.querySelectorAll("[data-frame]")];
  let automatic = true,
    playing = false;
  const tracks = [];
  let elapsed = 0,
    startedAt = 0;
  function label(text) {
    button.textContent = text;
  }
  function stop() {
    if (playing && !video) {
      elapsed = document.timeline.currentTime - startedAt;
      for (const track of tracks) {
        track.pause();
        track.currentTime = elapsed;
      }
    }
    playing = false;
    video?.pause();
    label("Play");
  }
  function finish() {
    playing = false;
    automatic = false;
    label("Replay");
  }
  // Each SVG scene declares its duration and local reveal times in milliseconds.
  // Use a shared document timeline so pause and resume preserve every cue.
  function prepare() {
    let start = 0;
    for (const [i, frame] of frames.entries()) {
      const duration = Number(frame.dataset.frame);

      const scene = frame.animate(
        [
          { opacity: i === 0 ? 1 : 0 },
          { opacity: 1, offset: Math.min(0.08, 160 / duration) },
          { opacity: 1 },
        ],
        {
          delay: start,
          duration,
          fill: i === frames.length - 1 ? "both" : "backwards",
        },
      );
      tracks.push(scene);
      if (i === frames.length - 1) scene.onfinish = finish;
      for (const part of frame.querySelectorAll(
        "[data-at],[data-until],[data-slide]",
      )) {
        const at = Number(part.dataset.at || 0);
        const length = Number(part.dataset.until || duration) - at;
        const effect = part.hasAttribute("data-slide")
          ? { transform: ["translateX(90%)", "translateX(0)"] }
          : part.dataset.type
            ? { clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"] }
            : { opacity: [0, 1] };
        const time = Number(
          part.dataset.type || (part.hasAttribute("data-slide") ? 220 : 110),
        );
        tracks.push(
          part.animate(effect, {
            delay: start + at,
            duration: time,
            endDelay: Math.max(0, length - time),
            easing: part.dataset.type ? "steps(37)" : "ease-out",
            fill: "both",
          }),
        );
        if (part.dataset.until)
          tracks.push(
            part.animate(
              { visibility: ["hidden", "hidden"] },
              { delay: start + at + length, duration: 1, fill: "forwards" },
            ),
          );
      }
      start += duration;
    }
    for (const track of tracks) {
      track.pause();
      track.currentTime = 0;
    }
    demo.classList.add("enhanced");
  }
  function play() {
    playing = true;
    label("Pause");
    if (video)
      video.play().catch(() => {
        automatic = false;
        stop();
      });
    else {
      if (!tracks.length) prepare();
      // Anchor every cue to the same instant, including after a long pause
      // off screen. WebKit can otherwise count the time since preparation.
      startedAt = document.timeline.currentTime - elapsed;
      for (const track of tracks) track.startTime = startedAt;
    }
  }
  function sync() {
    const { top, bottom, height } = demo.getBoundingClientRect();
    const fraction =
      (Math.min(innerHeight, bottom) - Math.max(0, top)) /
      Math.min(height, innerHeight);
    if (document.hidden || fraction < 0.5) {
      if (playing) stop();
    } else if (!playing && automatic && !reduce.matches && fraction >= 0.8)
      play();
  }
  function reset() {
    stop();
    elapsed = 0;
    tracks.splice(0).forEach((track) => track.cancel());
    demo.classList.remove("enhanced");
    if (video) {
      video.poster = reduce.matches
        ? poster
        : poster.replace(".png", "-opening.png");
      video.load();
    }
    if (!video && !reduce.matches) prepare();
    sync();
  }
  if (video) {
    video.controls = false;
    video.onended = finish;
  }
  button.hidden = false;
  button.onclick = () => {
    if (!video && tracks.at(-1)?.playState === "finished") elapsed = 0;
    automatic = !playing;
    playing ? stop() : play();
  };
  reduce.addEventListener("change", reset);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("scroll", sync, { passive: true });
  window.addEventListener("resize", sync);
  reset();
}
