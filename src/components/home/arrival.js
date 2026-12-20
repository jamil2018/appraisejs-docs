(() => {
  const lead = document.querySelector(".arrival .lede");
  const canvas = lead.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const demo = document.querySelector("#acme-demo");
  const prompt = lead.querySelector(".watch");
  const revealObserver = new IntersectionObserver(
    ([entry]) => {
      prompt.classList.toggle(
        "dismissed",
        entry.intersectionRatio >= (innerWidth <= 600 ? 0.7 : 0.12),
      );
    },
    { threshold: [0.12, 0.7] },
  );
  revealObserver.observe(demo);

  // Highlight the untyped range so wrapping and accessible text stay intact.
  if (!reduce.matches && CSS.highlights && window.Highlight) {
    const heading = document.querySelector(".product-intro h2");
    const parts = [...heading.querySelectorAll("span")].map(
      (el) => el.firstChild,
    );
    const pending = document.createRange();
    pending.selectNodeContents(heading);
    CSS.highlights.set("intro-pending", new Highlight(pending));
    const caret = document.createElement("i");
    caret.className = "intro-caret";
    caret.setAttribute("aria-hidden", "true");
    let frame;
    function finishIntro() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      CSS.highlights.delete("intro-pending");
      caret.remove();
      reduce.removeEventListener("change", finishIntro);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.2) return;
        observer.disconnect();
        let start;
        heading.append(caret);
        function typeIntro(now) {
          start ??= now;
          let offset = Math.floor((now - start) / 23);
          for (const part of parts) {
            if (offset < part.length) {
              pending.setStart(part, offset);
              const next = pending.getClientRects()[0];
              const box = heading.getBoundingClientRect();
              if (next) {
                caret.style.left = next.left - box.left + "px";
                caret.style.top = next.top + next.height / 2 - box.top + "px";
              }
              frame = requestAnimationFrame(typeIntro);
              return;
            }
            offset -= part.length;
          }
          finishIntro();
        }
        frame = requestAnimationFrame(typeIntro);
      },
      { threshold: 0.2 },
    );
    reduce.addEventListener("change", finishIntro);
    observer.observe(heading);
  }

  // Preserve the complete, accessible heading and its final line widths.
  canvas.hidden = false;
  let cancel;
  function reveal() {
    if (reduce.matches || lead.matches(":focus-within") || cancel) return;
    lead.classList.remove("revealed");
    canvas.hidden = true;
    cancel = skip;
    const lines = [...lead.querySelectorAll(".hero-title span")];
    let line = 0,
      count = 0,
      timer;
    function finish(animate) {
      cancel = undefined;
      clearTimeout(timer);
      lead.classList.remove("typing");
      lines.forEach((el) => {
        el.classList.remove("current");
        el.removeAttribute("data-typed");
      });
      canvas.hidden = false;
      if (animate) lead.classList.add("revealed");
      update();
      lead.removeEventListener("focusin", skip);
      reduce.removeEventListener("change", skip);
    }
    function skip() {
      finish(false);
    }
    function type() {
      const current = lines[line];
      if (count === current.textContent.length) {
        current.classList.remove("current");
        if (++line === lines.length) return finish(true);
        count = 0;
      }
      const el = lines[line];
      el.classList.add("current");
      el.dataset.typed = el.textContent.slice(0, ++count);
      timer = setTimeout(type, count === el.textContent.length ? 145 : 54);
    }
    lead.classList.add("typing");
    lead.addEventListener("focusin", skip);
    reduce.addEventListener("change", skip);
    timer = setTimeout(type, 110);
  }
  new IntersectionObserver(
    ([entry]) => {
      if (entry.intersectionRatio >= 0.85) reveal();
      else if (!entry.isIntersecting) cancel?.();
    },
    { threshold: [0, 0.85] },
  ).observe(lead.querySelector("h1"));

  let width, height, frame, points, previous;
  let age = 0;
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const shades = [
    "#4298fa",
    "#86c8ff",
    "#8c9dff",
    "#65e2d4",
    "#c593fd",
    "#ff968e",
  ];
  function layout() {
    width = document.documentElement.clientWidth;
    height = lead.offsetHeight;
    const scale = Math.min(2, devicePixelRatio);
    canvas.width = width * scale;
    canvas.height = height * scale;
    canvas.style.width = width + "px";
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    let seed = 1042;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    points = Array.from(
      { length: Math.min(1050, Math.ceil((width * height) / 1700)) },
      () => ({
        angle: rand() * 2 * Math.PI,
        radius: rand(),
        z: rand(),
        phase: rand() * 6.28,
        color: shades[Math.floor(rand() * shades.length)],
      }),
    );
    update();
  }
  function paint(now) {
    frame = 0;
    const scroll = clamp(-lead.getBoundingClientRect().top / height);
    const progress = clamp(
      (1.02 - demo.getBoundingClientRect().top / innerHeight) / 0.55,
    );
    const min = width <= 600 ? 1 : 0.53;
    demo.style.setProperty(
      "--open",
      reduce.matches
        ? 1
        : min + (1 - min) * progress * progress * (3 - 2 * progress),
    );
    ctx.clearRect(0, 0, width, height);
    if (canvas.hidden || scroll === 1 || document.hidden) {
      previous = undefined;
      return;
    }
    const moving = !reduce.matches;
    if (moving && previous !== undefined)
      age += Math.min(80, now - previous) / 1000;
    previous = now;
    for (const dot of points) {
      const speed = dot.z * dot.z;
      const radius = (dot.radius + age * (0.028 + speed * 0.079)) % 1;
      const direction = dot.angle + 0.09 * Math.sin(dot.phase + age * 0.57);
      const reach = radius * (0.77 + scroll * speed * 0.32);
      const x = Math.cos(direction) * width * reach;
      const y = Math.sin(direction) * height * reach;
      const edge = Math.hypot(x / Math.min(width * 0.48, 415), y / 215);
      const alpha = clamp((edge - 0.65) * 2.3) * clamp((1 - radius) * 14);
      if (alpha === 0) continue;
      const angle = Math.atan2(y, x) + 0.45 * Math.sin(dot.phase + age * 0.57);
      const size = 0.45 + speed * (3.8 + scroll * 8);
      ctx.globalAlpha = alpha * (0.27 + 0.58 * dot.z) * (1 - scroll);
      ctx.strokeStyle = dot.color;
      ctx.lineWidth = 0.8 + speed * 0.95;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(width / 2 + x, height / 2 + y);
      ctx.lineTo(
        width / 2 + x + Math.cos(angle) * size,
        height / 2 + y + Math.sin(angle) * size,
      );
      ctx.stroke();
    }
    if (moving) update();
  }
  function update() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  layout();
  window.addEventListener("resize", layout);
  window.addEventListener("scroll", update, { passive: true });
  reduce.addEventListener("change", update);
  document.addEventListener("visibilitychange", update);
})();
