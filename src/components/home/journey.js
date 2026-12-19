(() => {
  const film = document.querySelector(".journey .acme");
  const review = film.previousElementSibling;
  const video = film.querySelector("video");
  if (!video.canPlayType("video/mp4")) return;
  const play = film.querySelector(".playback");
  const replay = film.querySelector(".restart");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const compact = matchMedia("(max-width: 510px)");
  let variant,
    started = false;
  function label() {
    play.textContent = video.paused ? "Play" : "Pause";
    play.disabled = video.ended;
  }
  function start() {
    started = true;
    video.muted = true;
    video.play().catch(label);
  }
  function load() {
    const key = compact.matches ? "phone" : "wide";
    const elapsed = video.currentTime;
    const running = variant && !video.paused;
    const ended = video.ended;
    variant = key;
    video.poster =
      "/home/" + key + (reduce.matches || ended ? ".png" : "-opening.png");
    video.src = "/home/" + key + ".mp4";
    if (elapsed && !ended) {
      video.currentTime = elapsed;
      video.preload = "auto";
    }
    if (running) start();
    else label();
  }
  play.onclick = () => (video.paused ? start() : video.pause());
  replay.onclick = () => {
    video.currentTime = 0;
    start();
  };
  for (const event of ["pause", "play", "ended", "loadedmetadata"])
    video.addEventListener(event, label);
  video.addEventListener("error", () => {
    film.hidden = true;
    review.removeAttribute("aria-hidden");
    review.style.visibility = "";
  });
  reduce.addEventListener("change", () => {
    if (reduce.matches) {
      video.pause();
      video.poster = "/home/" + variant + ".png";
      video.load();
      label();
    }
  });
  compact.addEventListener("change", load);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) video.pause();
  });
  function checkVisibility() {
    const rect = film.getBoundingClientRect();
    const visible = Math.min(rect.bottom, innerHeight) - Math.max(0, rect.top);
    if (visible <= 0 && !video.paused) video.pause();
    if (
      !started &&
      !reduce.matches &&
      !document.hidden &&
      visible >= Math.min(innerHeight, rect.height) * 0.72
    )
      start();
  }
  const observer = new IntersectionObserver(checkVisibility, {
    threshold: [0, 0.25, 0.5, 0.72, 1],
  });
  document.addEventListener("visibilitychange", checkVisibility);
  review.setAttribute("aria-hidden", "true");
  review.style.visibility = "hidden";
  film.hidden = false;
  load();
  observer.observe(film);
})();
