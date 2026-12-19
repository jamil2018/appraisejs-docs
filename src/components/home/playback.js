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
  .querySelectorAll(".product-intro h2,.spread p,.review-film p,.providers svg")
  .forEach((el) => reveal.observe(el));

// A visitor's pause takes precedence over automatic playback on scroll.
for (const demo of document.querySelectorAll(".intro figure,[data-sequence]")) {
  const button = demo.querySelector("button");
  const video = demo.querySelector("video");
  const poster = video?.poster;
  const frames = [...demo.querySelectorAll("[data-frame],[data-step]")].sort(
    (a, b) => Number(a.dataset.step) - Number(b.dataset.step),
  );
  let index = 0,
    timer,
    automatic = true,
    playing = false;
  const duration = demo.querySelector("[data-frame]") ? 3200 : 2000;
  let remaining = duration,
    deadline;
  function label(text) {
    button.textContent = text;
  }
  function stop() {
    if (playing && !video)
      remaining = Math.max(1, deadline - performance.now());
    demo.classList.remove("running");
    playing = false;
    clearTimeout(timer);
    video?.pause();
    label("Play");
  }
  function finish() {
    stop();
    remaining = duration;
    automatic = false;
    index = 0;
    label("Replay");
  }
  function advance() {
    while (
      index < frames.length &&
      frames[index].hasAttribute("data-step") &&
      !frames[index].getClientRects().length
    )
      index++;
    if (index === frames.length) {
      frames.forEach((el) => el.classList.remove("active"));
      finish();
      return;
    }
    demo.classList.add("enhanced");
    frames.forEach((el, i) => {
      if (el.hasAttribute("data-frame")) el.hidden = i !== index;
      else el.classList.toggle("active", i === index);
    });
    index++;
    schedule(duration);
  }
  function schedule(delay) {
    deadline = performance.now() + delay;
    timer = setTimeout(advance, delay);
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
      demo.classList.add("running");
      if (index) schedule(remaining);
      else advance();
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
    index = 0;
    if (video) {
      video.poster = reduce.matches
        ? poster
        : poster.replace(".png", "-opening.png");
      video.load();
    }
    demo.classList.toggle("enhanced", !reduce.matches);
    frames.forEach((el, i) => {
      el.hidden = !reduce.matches && el.hasAttribute("data-frame") && i !== 0;
      el.classList.remove("active");
    });
    sync();
  }
  if (video) {
    video.controls = false;
    video.onended = finish;
  }
  button.hidden = false;
  button.onclick = () => {
    automatic = !playing;
    playing ? stop() : play();
  };
  reduce.addEventListener("change", reset);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("scroll", sync, { passive: true });
  window.addEventListener("resize", sync);
  reset();
}
