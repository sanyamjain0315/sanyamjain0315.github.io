// Audio starts inside the click gesture; a fresh document can't reliably autoplay it.
(() => {
  let launching = false;
  let fallback;
  const leave = (url) => {
    clearTimeout(fallback);
    location.assign(url);
  };
  for (const link of document.querySelectorAll("[data-desktop]")) {
    link.addEventListener("click", (event) => {
      if (
        event.defaultPrevented ||
        event.button ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      event.preventDefault();
      if (launching) return;
      launching = true;
      document.body.classList.add("booting");
      fallback = setTimeout(() => leave(link.href), 950);
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        ctx
          .resume()
          .then(() => {
            // Original four-note chime, with a short, soft bell envelope.
            [392, 493.88, 587.33, 783.99].forEach((hz, i) => {
              const osc = ctx.createOscillator(),
                gain = ctx.createGain();
              const start = ctx.currentTime + i * 0.105,
                end = start + 0.52;
              osc.frequency.value = hz;
              gain.gain.setValueAtTime(0.0001, start);
              gain.gain.exponentialRampToValueAtTime(0.07, start + 0.025);
              gain.gain.exponentialRampToValueAtTime(0.0001, end);
              osc.connect(gain).connect(ctx.destination);
              osc.start(start);
              osc.stop(end);
            });
          })
          .catch(() => leave(link.href));
      } catch {
        leave(link.href);
      }
    });
  }
  window.addEventListener("pageshow", () => {
    launching = false;
    document.body.classList.remove("booting");
  });
})();
