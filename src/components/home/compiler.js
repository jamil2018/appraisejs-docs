(() => {
  const diagram = document.querySelector(".export-demo object");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");

  function setup() {
    const svg = diagram.contentDocument?.querySelector("svg");
    if (!svg || reduce.matches) return;
    svg.classList.add("ready");

    // Let the card enter first. Wait for the outputs to be visible before compiling.
    function sync() {
      const { top, bottom, height } = diagram.getBoundingClientRect();
      const visible = Math.min(innerHeight, bottom) - Math.max(0, top);
      const fraction = visible / Math.min(height, innerHeight);
      if (visible <= 0) svg.classList.remove("entered", "running");
      if (fraction >= 0.25) svg.classList.add("entered");
      if (fraction >= 0.9) svg.classList.add("running");
    }
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    sync();
  }

  if (diagram.contentDocument?.querySelector("svg")) setup();
  else diagram.addEventListener("load", setup, { once: true });
})();
