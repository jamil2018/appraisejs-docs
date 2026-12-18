(() => {
  const demo = document.querySelector(".chat-demo");
  const video = demo.querySelector("video");
  const button = demo.querySelector("button");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  if (!reduce.matches) video.poster = "acme/chat-opening.png";
  let started = false;
  // On short screens, measure against the available viewport height.
  function inView(element, fraction) {
    const rect = element.getBoundingClientRect();
    const shown = Math.min(innerHeight, rect.bottom) - Math.max(0, rect.top);
    return (
      rect.height > 0 && shown >= Math.min(rect.height, innerHeight) * fraction
    );
  }
  let resume = false;

  // Both sections can be typing at once on tall screens.
  const hiddenText = CSS.highlights ? new Highlight() : null;
  function revealSection(intro, media, onComplete) {
    const paragraph = intro.querySelector("p");
    const copy = paragraph.firstChild;
    copy.data = copy.data.trim().replace(/\s+/g, " ");
    const pending = new Range();
    const caret = document.createElement("i");
    caret.className = "intro-caret";
    caret.setAttribute("aria-hidden", "true");
    let frame;
    intro.classList.add("demo-waiting");

    async function finish(event) {
      stopWatching();
      cancelAnimationFrame(frame);
      intro.classList.remove("demo-waiting", "demo-revealing");
      hiddenText?.delete(pending);
      if (!hiddenText?.size) CSS.highlights?.delete("demo-pending");
      intro.removeEventListener("focusin", finish);
      reduce.removeEventListener("change", finish);
      caret.remove();
      if (media && !event && !reduce.matches) {
        media.classList.add("demo-entering");
        await Promise.allSettled(media.getAnimations().map((a) => a.finished));
        media.classList.remove("demo-entering");
      }
      onComplete?.();
    }

    function stopWatching() {
      window.removeEventListener("scroll", checkIntro);
      window.removeEventListener("resize", checkIntro);
      document.removeEventListener("visibilitychange", checkIntro);
    }
    function checkIntro() {
      if (document.hidden || !inView(paragraph.parentElement, 0.85)) return;
      stopWatching();
      intro.classList.replace("demo-waiting", "demo-revealing");
      // Hide only the untyped range, preserving line breaks and accessible text.
      if (CSS.highlights) {
        pending.selectNodeContents(copy);
        hiddenText.add(pending);
        CSS.highlights.set("demo-pending", hiddenText);
      }
      let start;
      function type(now) {
        start ??= now;
        const count = Math.floor((now - start) / 6);
        if (count >= copy.length || (count >= 0 && !CSS.highlights))
          return finish();
        if (count >= 0) {
          if (!caret.isConnected) paragraph.append(caret);
          pending.setStart(copy, count);
          const next = pending.getClientRects()[0];
          const box = paragraph.getBoundingClientRect();
          if (next) {
            caret.style.left = next.left - box.left + "px";
            caret.style.top = next.top + next.height / 2 - box.top + "px";
          }
        }
        frame = requestAnimationFrame(type);
      }
      frame = requestAnimationFrame(type);
    }
    intro.addEventListener("focusin", finish);
    reduce.addEventListener("change", finish);
    window.addEventListener("scroll", checkIntro, { passive: true });
    window.addEventListener("resize", checkIntro);
    document.addEventListener("visibilitychange", checkIntro);
    checkIntro();
  }

  let revealed = reduce.matches;
  if (!revealed) {
    revealSection(demo.closest(".intro"), demo, () => {
      revealed = true;
      requestAnimationFrame(sync);
    });
    revealSection(document.querySelector(".export-demo"));
  }

  function label() {
    button.textContent = video.ended
      ? "Replay"
      : video.paused
        ? "Play"
        : "Pause";
  }
  function play() {
    started = true;
    video.play().catch(label);
  }
  function sync() {
    if (document.hidden || !inView(demo, started ? 0.5 : 0.8)) {
      if (!video.paused) {
        resume = true;
        video.pause();
      }
    } else if (revealed && !reduce.matches && (!started || resume)) {
      resume = false;
      play();
    }
  }
  button.onclick = () => (video.paused ? play() : video.pause());
  for (const event of ["play", "pause", "ended"])
    video.addEventListener(event, label);
  reduce.addEventListener("change", () => {
    if (reduce.matches) {
      video.pause();
      video.poster = "acme/chat.png?v=2";
      video.load();
      resume = false;
    }
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("scroll", sync, { passive: true });
  window.addEventListener("resize", sync);
  video.controls = false;
  button.hidden = false;
})();
